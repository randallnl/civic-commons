import {
  LocalGovernmentError,
  parseLocalGovernmentRecord,
  parseLocalPersonId,
} from "./localGovernmentValidation.js";

// Table names are selected exclusively from this allowlist. All user values
// are bound parameters, including the IDs used for updates.
const TABLES = Object.freeze({
  community: "local_communities",
  "governing-body": "local_governing_bodies",
  office: "local_offices",
  election: "local_elections",
  contest: "local_election_contests",
  "office-role": "d1_person_local_office_roles",
  "candidate-role": "d1_person_local_candidate_roles",
  vacancy: "local_office_vacancies",
});

export async function saveLocalGovernmentRecord(db, resource, input) {
  const { id, ...data } = parseLocalGovernmentRecord(resource, input);
  const table = TABLES[resource];
  const entries = Object.entries(data);
  const columns = entries.map(([key]) => snakeCase(key));
  const values = entries.map(([, value]) => value);
  const query = id
    ? `UPDATE ${table} SET ${columns.map((column) => `${column} = ?`).join(", ")}, updated_at = CURRENT_TIMESTAMP WHERE id = ? RETURNING *`
    : `INSERT INTO ${table} (${columns.join(", ")}) VALUES (${columns.map(() => "?").join(", ")}) RETURNING *`;
  if (id) values.push(id);
  try {
    const record = await db.prepare(query).bind(...values).first();
    if (!record) throw new LocalGovernmentError("That local-government record no longer exists.", 404);
    return camelCaseRow(record);
  } catch (error) {
    if (error instanceof LocalGovernmentError) throw error;
    if (/UNIQUE constraint failed/i.test(error.message)) {
      throw new LocalGovernmentError("That record already exists. Update it instead of creating a duplicate.", 409);
    }
    if (/FOREIGN KEY constraint failed/i.test(error.message)) {
      throw new LocalGovernmentError("Use existing person, office, and election records. A contest's office and election must belong to the same governing body.");
    }
    throw error;
  }
}

// This is a role lookup, not a new profile identity or a replacement for the
// state APIs. Local writes never set the legacy is_2026_candidate flags.
export async function getPersonGovernmentRoles(db, personId) {
  const id = parseLocalPersonId(personId);
  const person = await db.prepare(
    "SELECT id, slug, display_name, is_current_legislator FROM d1_people WHERE id = ?",
  ).bind(id).first();
  if (!person) return null;
  const results = await db.batch([
    db.prepare("SELECT * FROM d1_person_legislator_roles WHERE person_id = ? ORDER BY session_year DESC, id").bind(id),
    db.prepare("SELECT * FROM d1_person_candidate_roles WHERE person_id = ? ORDER BY election_year DESC, id").bind(id),
    db.prepare(`SELECT r.*, o.title AS office_title, b.id AS governing_body_id,
        b.name AS governing_body_name, b.jurisdiction_type, c.id AS community_id,
        c.name AS community_name, c.slug AS community_slug
      FROM d1_person_local_office_roles r
      JOIN local_offices o ON o.id = r.office_id
      JOIN local_governing_bodies b ON b.id = o.governing_body_id
      JOIN local_communities c ON c.id = b.community_id
      WHERE r.person_id = ? ORDER BY r.service_start DESC, r.id`).bind(id),
    db.prepare(`SELECT r.*, contest.name AS contest_name, contest.seats_available,
        contest.term_kind, contest.term_start, contest.term_end, o.id AS office_id,
        o.title AS office_title, e.id AS election_id, e.name AS election_name,
        e.election_date, e.election_type, b.id AS governing_body_id,
        b.name AS governing_body_name, b.jurisdiction_type, c.id AS community_id,
        c.name AS community_name, c.slug AS community_slug
      FROM d1_person_local_candidate_roles r
      JOIN local_election_contests contest ON contest.id = r.contest_id
      JOIN local_elections e ON e.id = contest.election_id
      JOIN local_offices o ON o.id = contest.office_id
      JOIN local_governing_bodies b ON b.id = o.governing_body_id
      JOIN local_communities c ON c.id = b.community_id
      WHERE r.person_id = ? ORDER BY e.election_date DESC, r.id`).bind(id),
  ]);
  return {
    person: camelCaseRow(person),
    stateElectedRoles: results[0].results.map(camelCaseRow),
    stateCandidateRoles: results[1].results.map(camelCaseRow),
    localOfficeRoles: results[2].results.map(camelCaseRow),
    localCandidateRoles: results[3].results.map(camelCaseRow),
  };
}

export async function getLocalGovernmentRecords(db, resource, { communitySlug = "londonderry-nh", limit = 100, offset = 0 } = {}) {
  if (!Object.hasOwn(TABLES, resource)) throw new LocalGovernmentError("Choose a valid local-government record type.");
  if (!Number.isInteger(limit) || limit < 1 || limit > 200 || !Number.isInteger(offset) || offset < 0) {
    throw new LocalGovernmentError("Use a limit from 1 to 200 and a nonnegative offset.");
  }
  // Each query stays scoped to a community; the first release has no global
  // unbounded directory export.
  const joins = {
    community: "JOIN local_communities c ON c.id = r.id",
    "governing-body": "JOIN local_communities c ON c.id = r.community_id",
    office: "JOIN local_governing_bodies b ON b.id = r.governing_body_id JOIN local_communities c ON c.id = b.community_id",
    election: "JOIN local_governing_bodies b ON b.id = r.governing_body_id JOIN local_communities c ON c.id = b.community_id",
    contest: "JOIN local_governing_bodies b ON b.id = r.governing_body_id JOIN local_communities c ON c.id = b.community_id",
    "office-role": "JOIN local_offices o ON o.id = r.office_id JOIN local_governing_bodies b ON b.id = o.governing_body_id JOIN local_communities c ON c.id = b.community_id",
    "candidate-role": "JOIN local_election_contests contest ON contest.id = r.contest_id JOIN local_governing_bodies b ON b.id = contest.governing_body_id JOIN local_communities c ON c.id = b.community_id",
    vacancy: "JOIN local_offices o ON o.id = r.office_id JOIN local_governing_bodies b ON b.id = o.governing_body_id JOIN local_communities c ON c.id = b.community_id",
  };
  const { results } = await db.prepare(`SELECT r.* FROM ${TABLES[resource]} r
    ${joins[resource]} WHERE c.slug = ? ORDER BY r.id LIMIT ? OFFSET ?`)
    .bind(communitySlug, limit, offset).all();
  return results.map(camelCaseRow);
}

// Existing state candidate-to-legislator merges must retain local roles. The
// caller batches these statements with its other identity changes so a role
// collision aborts the merge instead of silently discarding a sourced record.
// Table detection keeps state merges working before migration 0048 is applied.
export async function localRoleMergeStatements(db, fromPersonId, toPersonId) {
  const { results } = await db.prepare(`SELECT name FROM sqlite_master WHERE type = 'table'
    AND name IN ('d1_person_local_office_roles', 'd1_person_local_candidate_roles', 'local_change_submissions', 'local_decision_votes', 'local_volunteer_tasks', 'volunteer_person_assignments', 'volunteer_evidence')`).all();
  const present = new Set(results.map((row) => row.name));
  const statements = [TABLES["office-role"], TABLES["candidate-role"]]
    .filter((table) => present.has(table))
    .map((table) => db.prepare(`UPDATE ${table} SET person_id = ?, updated_at = CURRENT_TIMESTAMP WHERE person_id = ?`)
      .bind(toPersonId, fromPersonId));
  if (present.has('local_change_submissions')) statements.push(db.prepare(`UPDATE local_change_submissions
    SET person_id = ?, record_id = CASE WHEN kind = 'profile' THEN ? ELSE record_id END,
      published_record_id = CASE WHEN kind = 'profile' AND published_record_id IS NOT NULL THEN ? ELSE published_record_id END
    WHERE person_id = ?`).bind(toPersonId, toPersonId, toPersonId, fromPersonId));
  if (present.has('local_decision_votes')) {
    // Invalidate open corrections before moving the canonical identity. A
    // duplicate named vote aborts the enclosing merge rather than losing evidence.
    statements.push(db.prepare(`UPDATE local_meeting_decisions SET version=version+1, updated_at=CURRENT_TIMESTAMP
      WHERE id IN (SELECT decision_id FROM local_decision_votes WHERE person_id=?)`).bind(fromPersonId));
    statements.push(db.prepare('UPDATE local_decision_votes SET person_id=? WHERE person_id=?').bind(toPersonId,fromPersonId));
  }
  if (present.has('local_volunteer_tasks')) statements.push(db.prepare(`UPDATE local_volunteer_tasks
    SET person_id=?,record_id=CASE WHEN kind='profile' THEN ? ELSE record_id END,version=version+1,updated_at=CURRENT_TIMESTAMP
    WHERE person_id=?`).bind(toPersonId,toPersonId,fromPersonId));
  if (present.has('volunteer_person_assignments')) statements.push(db.prepare('UPDATE volunteer_person_assignments SET person_id=?,updated_at=CURRENT_TIMESTAMP WHERE person_id=?').bind(toPersonId,fromPersonId));
  if (present.has('volunteer_evidence')) statements.push(db.prepare("UPDATE volunteer_evidence SET person_id=?,version=version+1,changed_by='system:person-merge',updated_at=CURRENT_TIMESTAMP WHERE person_id=?").bind(toPersonId,fromPersonId));
  return statements;
}

function snakeCase(value) {
  return value.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
}

function camelCaseRow(row) {
  return Object.fromEntries(Object.entries(row).map(([key, value]) =>
    [key.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase()), value]));
}
