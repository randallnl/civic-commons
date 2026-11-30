import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

// Reviewed against production names, aliases and state candidacies in
// Rockingham district 16. Reuse these identities and their existing URLs.
export const existingPeople = {
  "Ron Dunn": { id: 257, slug: "ron-dunn-10693" },
  "Kristine Perez": { id: 258, slug: "kristine-perez-10694" },
  "Ted Combes": { id: 868, slug: "ted-combes" },
  "Shawn Faber": { id: 1226, slug: "shawn-faber" },
};
const quote = value => value == null ? "NULL" : `'${String(value).replaceAll("'", "''")}'`;
const slug = name => existingPeople[name]?.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const person = name => `(SELECT id FROM d1_people WHERE slug = ${quote(slug(name))})`;
const body = name => `(SELECT b.id FROM local_governing_bodies b JOIN local_communities c ON c.id=b.community_id WHERE c.slug='londonderry-nh' AND b.slug=${quote(name)})`;
const office = role => `(SELECT id FROM local_offices WHERE governing_body_id=${body(role.governingBodySlug)} AND slug=${quote(role.officeSlug)})`;

export function buildLondonderrySeed(data) {
  const people = new Map(data.currentOfficials.map(p => [p.displayName, p]));
  for (const election of data.elections) for (const candidate of election.candidates) {
    if (!people.has(candidate.displayName)) people.set(candidate.displayName, candidate);
  }
  const sql = ["-- Official Londonderry pilot data, verified 2026-11-30. No future candidacies inferred.",
    "-- Preserve existing person records, state roles, slugs, contact details, and biographies.",
    "CREATE TABLE _londonderry_seed_assert (ok INTEGER NOT NULL CHECK (ok = 1));"];
  for (const [name, p] of people) {
    const existing = existingPeople[name];
    if (existing) {
      sql.push(`INSERT INTO _londonderry_seed_assert SELECT CASE WHEN EXISTS (SELECT 1 FROM d1_people WHERE id=${existing.id} AND slug=${quote(existing.slug)} AND display_name=${quote(name)}) THEN 1 ELSE 0 END;`);
      continue;
    }
    sql.push(`INSERT INTO _londonderry_seed_assert SELECT CASE WHEN NOT EXISTS (SELECT 1 FROM d1_people WHERE (lower(display_name)=lower(${quote(name)}) AND slug!=${quote(slug(name))}) OR (slug=${quote(slug(name))} AND display_name!=${quote(name)})) THEN 1 ELSE 0 END;`);
    const biography = p.governingBodySlug ? `Serves on the Londonderry ${p.governingBodySlug === "town-council" ? "Town Council" : "School Board"}${p.leadershipTitle ? ` as ${p.leadershipTitle.toLowerCase()}` : ""}.`
      : "Ran in Londonderry's March 10, 2026 local election.";
    const website = p.contactUrl?.startsWith("https://") ? p.contactUrl : p.sourceUrl;
    const first = name.split(" ")[0], last = name.split(" ").slice(1).join(" ");
    sql.push(`INSERT INTO d1_people (display_name, firstname, lastname, slug, email, website_url, profile_bio, profile_bio_source_url, profile_source_url, profile_verified_on, source)
      VALUES (${[name,first,last,slug(name),p.email || null,website,biography,p.sourceUrl,p.sourceUrl,data.verifiedOn,"londonderry-official-sources"].map(quote).join(", ")}) ON CONFLICT(slug) DO NOTHING;`);
  }
  for (const p of data.currentOfficials) {
    sql.push(`INSERT INTO d1_person_local_office_roles (person_id,office_id,status,entry_method,term_kind,term_end_month,source_url,source_note,verified_on)
      SELECT ${person(p.displayName)},${office(p)},'current','elected','full',${quote(p.termEndMonth)},${quote(p.sourceUrl)},${quote([p.leadershipTitle, "Term expiration is published to the month; exact service start is not established."].filter(Boolean).join(". "))},${quote(data.verifiedOn)}
      WHERE NOT EXISTS (SELECT 1 FROM d1_person_local_office_roles WHERE person_id=${person(p.displayName)} AND office_id=${office(p)} AND status='current');`);
  }
  for (const e of data.elections) {
    const electionSlug = "2026-03-10-regular";
    const electionId = `(SELECT id FROM local_elections WHERE governing_body_id=${body(e.governingBodySlug)} AND slug=${quote(electionSlug)})`;
    const name = e.governingBodySlug === "town-council" ? "Town Council" : "School Board";
    sql.push(`INSERT INTO local_elections (governing_body_id,slug,name,election_date,election_type,source_url)
      VALUES (${body(e.governingBodySlug)},${quote(electionSlug)},${quote(`2026 Londonderry ${name} election`)},'2026-03-10','regular',${quote(e.sourceUrl)}) ON CONFLICT(governing_body_id,slug) DO NOTHING;`);
    sql.push(`INSERT INTO local_election_contests (governing_body_id,election_id,office_id,slug,name,seats_available,term_kind,source_url,source_note)
      VALUES (${body(e.governingBodySlug)},${electionId},${office(e)},'three-year-terms',${quote(`${name} — three-year terms`)},2,'full',${quote(e.sourceUrl)},'Official results, page 1. Two seats, three-year terms.') ON CONFLICT(election_id,slug) DO NOTHING;`);
    const contestId = `(SELECT id FROM local_election_contests WHERE election_id=${electionId} AND slug='three-year-terms')`;
    for (const c of e.candidates) sql.push(`INSERT INTO d1_person_local_candidate_roles (person_id,contest_id,status,votes_received,source_url,source_note,verified_on)
      VALUES (${person(c.displayName)},${contestId},${quote(c.status)},${c.votesReceived},${quote(c.sourceUrl)},'Official election results, page 1.',${quote(data.verifiedOn)}) ON CONFLICT(person_id,contest_id) DO NOTHING;`);
  }
  sql.push("DROP TABLE _londonderry_seed_assert;");
  return sql.join("\n\n") + "\n";
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const data = JSON.parse(readFileSync(new URL("../output/research/londonderry-phase2-sources.json", import.meta.url), "utf8"));
  const path = new URL("../migrations/0050_londonderry_directory_seed.sql", import.meta.url);
  writeFileSync(path, buildLondonderrySeed(data));
  console.log("Generated migration 0050 from verified sources and reviewed identity matches.");
}
