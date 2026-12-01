#!/usr/bin/env node

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";

const [sourcePath, rolesPath, outputDir] = process.argv.slice(2);
if (!sourcePath || !rolesPath || !outputDir) {
  throw new Error(
    "Usage: node scripts/build_2026_general_election_results.mjs SOURCE.json ROLES.json OUTPUT_DIR",
  );
}

const source = JSON.parse(await readFile(sourcePath, "utf8"));
const rolePayload = JSON.parse(await readFile(rolesPath, "utf8"));
const roles = Array.isArray(rolePayload) && rolePayload[0]?.results
  ? rolePayload[0].results
  : rolePayload.results || rolePayload;

const SOURCE_PAGE = "https://www.multistate.us/elections/results/new-hampshire-2026";
const ELECTION_DATE = "2026-11-03";

function normalizeName(value) {
  return String(value || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\b(jr|sr|ii|iii|iv)\b/g, "")
    .replace(/\b(james|jim|jimmy)\b/g, "james")
    .replace(/\b(william|bill|billy|will)\b/g, "william")
    .replace(/\b(robert|bob|bobby)\b/g, "robert")
    .replace(/\b(richard|rich|rick|dick)\b/g, "richard")
    .replace(/\b(patrick|pat)\b/g, "patrick")
    .replace(/\b(timothy|tim)\b/g, "timothy")
    .replace(/\b(daniel|dan)\b/g, "daniel")
    .replace(/\b(michael|mike)\b/g, "michael")
    .replace(/\b(christopher|chris)\b/g, "christopher")
    .replace(/\b(elizabeth|liz|beth)\b/g, "elizabeth")
    .replace(/\b(jennifer|jenny|jen|jennie)\b/g, "jennifer")
    .replace(/\b(katherine|kathryn|catherine|kathy|kate|katie)\b/g, "katherine")
    .replace(/\b(matthew|matt)\b/g, "matthew")
    .replace(/\b(anthony|tony)\b/g, "anthony")
    .replace(/\b(jonathan|jon)\b/g, "jonathan")
    .replace(/\b(jeffrey|jeff)\b/g, "jeffrey")
    .replace(/\b(steven|stephen|steve)\b/g, "steven")
    .replace(/\b(suzanne|sue)\b/g, "suzanne")
    .replace(/\b(thomas|tom|tommy)\b/g, "thomas")
    .replace(/\b(gerald|gerry)\b/g, "gerald")
    .replace(/\b(louis|lou)\b/g, "louis")
    .replace(/\b(james|jay)\b/g, "james")
    .replace(/\b(deborah|debra|debbie)\b/g, "deborah")
    .replace(/\b(terrence|terry)\b/g, "terry")
    .replace(/\b(charles|charlie|chuck)\b/g, "charles")
    .replace(/[^a-z0-9]/g, "");
}

function normalizedFirstLast(value) {
  const words = String(value || "")
    .replace(/\b(jr|sr|ii|iii|iv)\b/gi, "")
    .replace(/[^A-Za-z0-9'-]+/g, " ")
    .trim()
    .split(/\s+/);
  if (words.length < 2) return normalizeName(value);
  return normalizeName(`${words[0]} ${words.at(-1)}`);
}

function normalizedSurname(value) {
  const words = String(value || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\b(jr|sr|ii|iii|iv)\b/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/);
  return words.at(-1) || "";
}

function roleNames(role) {
  const names = [
    role.display_name,
    [role.firstname, role.lastname].filter(Boolean).join(" "),
    ...String(role.name_aliases || "").split(/[,;|\n]/),
  ];
  return [...new Set(
    names.flatMap((name) => [normalizeName(name), normalizedFirstLast(name)]).filter(Boolean),
  )];
}

function sourceUrl(race) {
  const district = encodeURIComponent(race.district || "");
  return `https://www.multistate.us/elections/district.html?st=NH&chamber=${race.chamber}&d=${district}`;
}

function raceKeyForRole(role) {
  const district = String(Number(role.district));
  if (role.office === "State Senate") return `Senate:${district}`;
  return `House:${normalizeName(role.county)}:${district}`;
}

function raceKeyForSource(race) {
  if (race.chamber === "Senate") return `Senate:${String(Number(race.district))}`;
  const match = String(race.district || "").match(/^(.+)-(\d+)$/);
  if (!match) return "";
  return `House:${normalizeName(match[1])}:${String(Number(match[2]))}`;
}

function sql(value) {
  if (value === null || value === undefined || value === "") return "NULL";
  if (typeof value === "number") return Number.isFinite(value) ? String(value) : "NULL";
  return `'${String(value).replaceAll("'", "''")}'`;
}

function csv(value) {
  const text = String(value ?? "");
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function hasNumericValue(value) {
  return value !== null && value !== undefined && value !== "" && Number.isFinite(Number(value));
}

const activeRoles = roles.filter((role) => role.status === "active");
const rolesByRace = new Map();
for (const role of activeRoles) {
  const key = raceKeyForRole(role);
  const list = rolesByRace.get(key) || [];
  list.push(role);
  rolesByRace.set(key, list);
}

const races = Object.values(source.races_2026 || {})
  .filter((race) => ["House", "Senate"].includes(race.chamber));

const audit = [];
const matched = [];
for (const race of races) {
  const raceKey = raceKeyForSource(race);
  const pool = rolesByRace.get(raceKey) || [];
  const candidates = race.candidates || [];
  const hasVoteTotals = candidates.some((candidate) => hasNumericValue(candidate.votes));
  const totalContestVotes = hasVoteTotals
    ? candidates.reduce((sum, candidate) => sum + (Number(candidate.votes) || 0), 0)
    : null;
  const highestLosingVotes = Math.max(
    0,
    ...candidates.filter((candidate) => candidate.result === "Lost")
      .map((candidate) => Number(candidate.votes) || 0),
  );

  for (const candidate of candidates) {
    const candidateNames = [normalizeName(candidate.name), normalizedFirstLast(candidate.name)];
    const exact = pool.filter((role) => roleNames(role).some((name) => candidateNames.includes(name)));
    const surname = normalizedSurname(candidate.name);
    const lastNameMatches = pool.filter((role) => normalizedSurname(role.lastname || role.display_name) === surname);
    const role = exact.length === 1
      ? exact[0]
      : exact.length === 0 && lastNameMatches.length === 1
        ? lastNameMatches[0]
        : null;
    const matchMethod = exact.length === 1
      ? "name_or_alias"
      : role
        ? "unique_surname"
        : exact.length > 1 || lastNameMatches.length > 1
          ? "ambiguous"
          : "unmatched";
    const calledOutcome = race.result_status === "Called" && ["Won", "Lost"].includes(candidate.result);
    const row = {
      raceKey,
      chamber: race.chamber,
      district: race.district,
      seatLabel: race.seat_label,
      raceStatus: race.result_status || "",
      candidateName: candidate.name,
      party: candidate.party || "",
      outcome: calledOutcome ? candidate.result : "Pending",
      votes: candidate.votes ?? "",
      votePercentage: candidate.vote_pct ?? "",
      totalContestVotes,
      seatsAvailable: Number(race.num_seats || race.seats_up || 1),
      sourceUrl: sourceUrl(race),
      roleId: role?.role_id || "",
      personId: role?.person_id || "",
      filerEntityNumber: role?.filer_entity_number || "",
      profileName: role?.display_name || "",
      profileSlug: role?.slug || "",
      matchMethod,
      action: !calledOutcome
        ? "leave_pending"
        : role
          ? candidate.result === "Won" ? "record_winner" : "archive_defeated"
          : "needs_match",
    };
    audit.push(row);
    if (role && calledOutcome) {
      matched.push({
        ...row,
        winningMarginVotes: candidate.result === "Won"
          ? hasNumericValue(candidate.votes)
            ? Math.max(0, Number(candidate.votes) - highestLosingVotes)
            : null
          : null,
      });
    }
  }
}

const headers = [
  "raceKey", "chamber", "district", "seatLabel", "raceStatus", "candidateName",
  "party", "outcome", "votes", "votePercentage", "totalContestVotes",
  "seatsAvailable", "sourceUrl", "roleId", "personId", "filerEntityNumber",
  "profileName", "profileSlug", "matchMethod", "action",
];

const summary = {
  sourcePage: SOURCE_PAGE,
  sourceGeneratedAt: source.generated_at || "",
  sourceFile: basename(sourcePath),
  electionDate: ELECTION_DATE,
  races: races.length,
  calledRaces: races.filter((race) => race.result_status === "Called").length,
  unresolvedRaces: races.filter((race) => race.result_status !== "Called").length,
  sourceCandidates: audit.length,
  matchedCalledCandidates: matched.length,
  winnersMatched: matched.filter((row) => row.outcome === "Won").length,
  defeatedMatched: matched.filter((row) => row.outcome === "Lost").length,
  unmatchedCalledCandidates: audit.filter((row) => row.raceStatus === "Called" && row.action === "needs_match").length,
  uniqueSurnameMatches: matched.filter((row) => row.matchMethod === "unique_surname").length,
  unresolvedCandidatesLeftUnchanged: audit.filter((row) => row.action === "leave_pending").length,
};

const statements = [
  `-- Generated from ${SOURCE_PAGE}\n-- Source dataset generated at ${source.generated_at || "unknown"}.\n-- Called races are recorded; unresolved contests are intentionally unchanged.`,
  "ALTER TABLE d1_person_candidate_roles ADD COLUMN election_outcome TEXT;",
  ...matched.map((row) => `UPDATE d1_person_candidate_roles\nSET status = ${sql(row.outcome === "Won" ? "active" : "lost_general")},\n    election_outcome = ${sql(row.outcome === "Won" ? "won_general" : "lost_general")},\n    votes_received = ${sql(hasNumericValue(row.votes) ? Number(row.votes) : null)},\n    total_contest_votes = ${sql(row.totalContestVotes)},\n    winning_margin_votes = ${sql(row.winningMarginVotes)},\n    seats_available = ${sql(row.seatsAvailable)},\n    election_result_source = ${sql(row.sourceUrl)},\n    updated_at = CURRENT_TIMESTAMP\nWHERE id = ${sql(Number(row.roleId))}\n  AND person_id = ${sql(Number(row.personId))}\n  AND filer_entity_number = ${sql(row.filerEntityNumber)}\n  AND election_year = 2026\n  AND office = ${sql(row.chamber === "Senate" ? "State Senate" : "State Representative")};`),
  `UPDATE d1_people\nSET is_2026_candidate = CASE WHEN EXISTS (\n      SELECT 1\n      FROM d1_person_candidate_roles active_role\n      WHERE active_role.person_id = d1_people.id\n        AND active_role.election_year = 2026\n        AND active_role.status = 'active'\n    ) THEN 1 ELSE 0 END,\n    updated_at = CURRENT_TIMESTAMP\nWHERE id IN (\n  SELECT DISTINCT person_id\n  FROM d1_person_candidate_roles\n  WHERE election_year = 2026\n    AND status IN ('active', 'lost_general')\n);`,
  "",
];

await mkdir(outputDir, { recursive: true });
await Promise.all([
  writeFile(join(outputDir, "2026-general-election-results-audit.csv"), [
    headers.join(","),
    ...audit.map((row) => headers.map((header) => csv(row[header])).join(",")),
    "",
  ].join("\n")),
  writeFile(join(outputDir, "2026-general-election-results-summary.json"), `${JSON.stringify(summary, null, 2)}\n`),
  writeFile(join(outputDir, "2026-general-election-results.sql"), statements.join("\n\n")),
]);

process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
