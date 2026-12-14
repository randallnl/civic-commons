const value = (input) => String(input ?? "").trim();
const canonicalId = (input) => Number.isSafeInteger(Number(input)) && Number(input) > 0 ? Number(input) : null;

export function representativeUpdateIdentity(rep) {
  return { personId: rep.personId || rep.person_id, type: "representative", key: rep.personid || rep.id || rep.slug };
}

export function candidateUpdateIdentity(candidate, slug) {
  return {
    personId: candidate.personId || candidate.person_id,
    type: candidate.legislatorPersonId ? "representative" : "candidate",
    key: candidate.legislatorPersonId || candidate.filerEntityNumber || candidate.filer_entity_number || slug,
  };
}

// Mirrors the two sources on a person profile: updates submitted directly to
// the primary record and approved updates tagging the canonical person.
export async function peopleWithCommunityUpdates(db, people, identityFor) {
  if (!db || !people.length) return new Set();
  const identities = people.map((person) => {
    const identity = identityFor(person);
    return [canonicalId(identity.personId), identity.type, value(identity.key)];
  });
  try {
    const { results } = await db.prepare(`
      WITH identities AS (
        SELECT CAST(key AS INTEGER) AS card_index,
               json_extract(value, '$[0]') AS person_id,
               json_extract(value, '$[1]') AS entity_type,
               json_extract(value, '$[2]') AS entity_key
        FROM json_each(?)
      )
      SELECT card_index FROM identities i
      WHERE (i.entity_key <> '' AND EXISTS (
        SELECT 1 FROM community_updates u
        WHERE u.entity_type = i.entity_type AND u.entity_key = i.entity_key AND u.status = 'approved'
      )) OR (i.person_id IS NOT NULL AND EXISTS (
        SELECT 1 FROM community_update_mentions m
        INNER JOIN community_updates u ON u.id = m.update_id
        WHERE m.person_id = i.person_id AND u.status = 'approved'
      ))
    `).bind(JSON.stringify(identities)).all();
    return new Set((results || []).map(({ card_index }) => people[card_index]));
  } catch (error) {
    // Missing optional update tables should not break the people directory.
    if (!/no such table: (?:community_updates|community_update_mentions)/i.test(error?.message || "")) {
      console.error("Unable to check community-update badges", error);
    }
    return new Set();
  }
}
