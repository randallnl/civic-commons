export function townCommunityPath(name) {
  return `/communities/towns/${encodeURIComponent(String(name || '').trim())}`;
}

export function localCommunityPath(role) {
  return `${townCommunityPath(role.communityName)}#local-government`;
}

export function communityDecisionsPath(name) {
  return `${townCommunityPath(name)}/decisions`;
}

// Match the existing town identity, not a second public community profile.
// Local records keep their IDs/slugs for roles, submissions, and review history.
export async function getTownLocalCommunity(db, name) {
  return db.prepare("SELECT * FROM local_communities WHERE state = 'NH' AND name = ? COLLATE NOCASE ORDER BY id LIMIT 1")
    .bind(String(name || '').trim()).first();
}

export async function legacyLocalDestination(db, slug, search = '', decisionId = undefined) {
  const community = await db.prepare("SELECT * FROM local_communities WHERE slug = ? AND state = 'NH'").bind(slug).first();
  if (!community) return null;
  const query = new URLSearchParams(search).toString();
  const suffix = query ? `?${query}` : '';
  if (decisionId === undefined) return `${townCommunityPath(community.name)}${suffix}#local-government`;
  if (decisionId !== '' && !/^\d+$/.test(String(decisionId))) return null;
  return `${communityDecisionsPath(community.name)}${decisionId === '' ? '' : `/${decisionId}`}${suffix}`;
}
