import { getPersonGovernmentRoles } from "./localGovernment.js";

export function localToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
}
export function localDateLabel(value) {
  if (!value) return "Not recorded";
  const monthOnly = /^\d{4}-\d{2}$/.test(value);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC", year: "numeric", month: "long", ...(monthOnly ? {} : { day: "numeric" }),
  }).format(new Date(`${value}${monthOnly ? "-01" : ""}T12:00:00Z`));
}
export function localCandidateGroup(role, today = localToday()) {
  return role.electionDate >= today && ["announced", "filed"].includes(role.status) ? "candidates" : "history";
}
export function localRoleStatus(role, today = localToday()) {
  if (role.electionDate) {
    const labels = { elected: "Elected", not_elected: "Not elected", withdrawn: "Withdrawn", disqualified: "Disqualified", announced: "Announced", filed: "Filed" };
    if (role.electionDate < today && ["announced", "filed"].includes(role.status)) return "Past candidate · Result not recorded";
    return labels[role.status] || "Candidacy";
  }
  return { current: "Current official", upcoming: "Incoming official", former: "Former official" }[role.status] || "Officeholder";
}
export function safePublicUrl(value) {
  try { const url = new URL(value); return ["https:", "http:"].includes(url.protocol) ? url.href : ""; }
  catch { return ""; }
}

const personColumns = `p.id AS person_id, p.slug, p.display_name AS name, p.name_aliases AS aliases,
  p.photo_url, p.profile_bio, p.profile_bio_source_url, p.profile_verified_on, p.profile_source_url,
  p.email, p.phone, p.website_url`;

export async function getLocalDirectory(db, communitySlug = "londonderry-nh", today = localToday()) {
  const community = await db.prepare("SELECT * FROM local_communities WHERE slug = ?").bind(communitySlug).first();
  if (!community) return null;
  const records = await db.batch([
    db.prepare("SELECT * FROM local_governing_bodies WHERE community_id = ? ORDER BY id").bind(community.id),
    db.prepare(`SELECT r.*, ${personColumns}, o.title AS office_title, b.id AS governing_body_id, b.name AS governing_body_name, b.slug AS governing_body_slug,
        c.slug AS community_slug, c.name AS community_name
      FROM d1_person_local_office_roles r JOIN d1_people p ON p.id = r.person_id
      JOIN local_offices o ON o.id = r.office_id JOIN local_governing_bodies b ON b.id = o.governing_body_id
      JOIN local_communities c ON c.id = b.community_id WHERE c.id = ? ORDER BY p.display_name COLLATE NOCASE, r.id`).bind(community.id),
    db.prepare(`SELECT r.*, ${personColumns}, o.title AS office_title, b.id AS governing_body_id, b.name AS governing_body_name, b.slug AS governing_body_slug,
        c.slug AS community_slug, c.name AS community_name, e.election_date, e.name AS election_name,
        contest.name AS contest_name, contest.seats_available, contest.term_kind
      FROM d1_person_local_candidate_roles r JOIN d1_people p ON p.id = r.person_id
      JOIN local_election_contests contest ON contest.id = r.contest_id JOIN local_elections e ON e.id = contest.election_id
      JOIN local_offices o ON o.id = contest.office_id JOIN local_governing_bodies b ON b.id = o.governing_body_id
      JOIN local_communities c ON c.id = b.community_id WHERE c.id = ? ORDER BY e.election_date DESC, p.display_name COLLATE NOCASE`).bind(community.id),
  ]);
  const officeRoles = records[1].results.map(camelRow);
  const candidateRoles = records[2].results.map(camelRow);
  const bodies = records[0].results.map(camelRow).map((body) => {
    const offices = officeRoles.filter((role) => role.governingBodyId === body.id);
    const candidates = candidateRoles.filter((role) => role.governingBodyId === body.id);
    return { ...body, current: offices.filter((role) => role.status === "current" && (!role.serviceStart || role.serviceStart <= today)),
      incoming: offices.filter((role) => role.status === "upcoming" || (role.status === "current" && role.serviceStart > today)),
      former: offices.filter((role) => role.status === "former"),
      candidates: candidates.filter((role) => localCandidateGroup(role, today) === "candidates"),
      history: candidates.filter((role) => localCandidateGroup(role, today) === "history") };
  });
  return { community: camelRow(community), bodies, officeRoles, candidateRoles };
}

export async function getLocalPersonProfile(db, slug) {
  const row = await db.prepare(`SELECT p.* FROM d1_people p WHERE p.slug = ? AND (
    EXISTS (SELECT 1 FROM d1_person_local_office_roles r WHERE r.person_id = p.id) OR
    EXISTS (SELECT 1 FROM d1_person_local_candidate_roles r WHERE r.person_id = p.id))`).bind(slug).first();
  if (!row) return null;
  const roles = await getPersonGovernmentRoles(db, row.id);
  return { ...roles, person: camelRow(row) };
}

export async function searchLocalPeople(db, query, today = localToday()) {
  const { results: communities } = await db.prepare("SELECT slug FROM local_communities ORDER BY id").all();
  const directories = await Promise.all(communities.map((c) => getLocalDirectory(db, c.slug, today)));
  const people = new Map();
  const needle = searchName(query);
  for (const directory of directories) {
    for (const role of [...directory.officeRoles, ...directory.candidateRoles]) {
      const searchable = [role.name, role.aliases, role.officeTitle, role.governingBodyName, role.communityName].join(" ");
      if (!searchName(searchable).includes(needle)) continue;
      const person = people.get(role.personId) || { personId: role.personId, slug: role.slug, name: role.name, aliases: role.aliases,
        photoUrl: role.photoUrl, localRoles: [], isLocalOfficial: false, isLocalCandidate: false };
      person.isLocalOfficial ||= !role.electionDate && role.status === "current" && (!role.serviceStart || role.serviceStart <= today);
      person.isLocalCandidate ||= Boolean(role.electionDate && localCandidateGroup(role, today) === "candidates");
      person.localRoles.push(`${role.officeTitle} · ${role.communityName} · ${localRoleStatus(role, today)}`);
      people.set(role.personId, person);
    }
  }
  return [...people.values()].slice(0, 40);
}

export function searchName(value = "") {
  return String(value).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
export function camelRow(row) {
  return Object.fromEntries(Object.entries(row).map(([key, value]) => [key.replace(/_([a-z])/g, (_, l) => l.toUpperCase()), value]));
}
