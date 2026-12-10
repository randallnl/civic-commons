// Static SQL fragments; callers supply only trusted SQL aliases.
export function currentStateRolePredicate(role) {
  return `${role}.active = 1
    AND ${role}.legislativebody IN ('H', 'S')
    AND ${role}.id = (
      SELECT newer.id FROM d1_person_legislator_roles newer
      WHERE newer.person_id = ${role}.person_id AND newer.legislativebody IN ('H', 'S')
      ORDER BY newer.session_year DESC, newer.active DESC, newer.id DESC
      LIMIT 1
    )`;
}

// A legacy row can supply contact metadata but never membership, district,
// party preference, or the active status of a curated role.
export const currentStateRosterSql = `
  SELECT role.person_id, role.active, role.legislativebody, role.countycode,
         role.district, role.seatno, role.session_year,
         COALESCE(role.gc_personid, person.gc_personid) AS personid,
         COALESCE(role.employeeno, person.employeeno) AS employeeno,
         COALESCE(NULLIF(person.firstname, ''), legacy.firstname, '') AS firstname,
         COALESCE(NULLIF(person.lastname, ''), legacy.lastname, '') AS lastname,
         COALESCE(NULLIF(person.middlename, ''), legacy.middlename, '') AS middlename,
         person.display_name AS name,
         COALESCE(NULLIF(person.party, ''), legacy.party, '') AS party,
         COALESCE(NULLIF(person.email, ''), legacy.emailaddress, '') AS emailaddress,
         COALESCE(NULLIF(role.towns_represented, ''), legacy.city, '') AS city,
         legacy.address, legacy.address2, legacy.zipcode, legacy.database_name,
         legacy.preferred_vote_alignment_pct,
         COALESCE(person.is_free_stater, legacy.is_free_stater) AS is_free_stater
  FROM d1_person_legislator_roles role
  JOIN d1_people person ON person.id = role.person_id
  LEFT JOIN d1_legislators legacy ON legacy.personid = COALESCE(role.gc_personid, person.gc_personid)
  WHERE ${currentStateRolePredicate("role")}
`;
