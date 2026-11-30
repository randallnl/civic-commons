import { localRoleMergeStatements } from "./localGovernment.js";

export async function mergeCandidatePersonIntoLegislatorPerson(personId, filer, representativePersonId, db) {
  const candidatePerson = await db
    .prepare(
      `SELECT id, gc_personid, employeeno
       FROM d1_people
       WHERE filer_entity_number = ?
       LIMIT 1`,
    )
    .bind(filer)
    .first();

  if (!candidatePerson?.id || Number(candidatePerson.id) === Number(personId)) return;

  const linkedGcPersonId = Number(candidatePerson.gc_personid || 0);
  const linkedEmployeeNo = Number(candidatePerson.employeeno || 0);
  const representativeId = Number(representativePersonId);
  const belongsToAnotherLegislator =
    (linkedGcPersonId && linkedGcPersonId !== representativeId) ||
    (linkedEmployeeNo && linkedEmployeeNo !== representativeId);

  if (belongsToAnotherLegislator) {
    throw new Error(
      "That candidate filer number is already linked to a different legislator profile.",
    );
  }

  const localRoleStatements = await localRoleMergeStatements(db, candidatePerson.id, personId);
  await db.batch([
    db.prepare(
      `UPDATE d1_person_candidate_roles
       SET person_id = ?, updated_at = CURRENT_TIMESTAMP
       WHERE person_id = ?`,
    )
    .bind(personId, candidatePerson.id),
    ...localRoleStatements,
    db.prepare(
      `UPDATE OR IGNORE d1_article_people
       SET person_id = ?
       WHERE person_id = ?`,
    )
    .bind(personId, candidatePerson.id),
    db.prepare(
      `DELETE FROM d1_article_people
       WHERE person_id = ?`,
    )
    .bind(candidatePerson.id),
    db.prepare(
      `DELETE FROM d1_people
       WHERE id = ?`,
    )
    .bind(candidatePerson.id),
  ]);
}
