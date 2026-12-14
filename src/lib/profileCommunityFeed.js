function dateValue(value) {
  const input = String(value || "");
  // D1 timestamps without an offset are UTC.
  const utc = /^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(input) ? `${input.replace(" ", "T")}Z` : input;
  return Date.parse(utc) || 0;
}

export function profileCommunityFeed(communityUpdates, publishedVolunteerUpdates, limit = 12) {
  const seen = new Set();
  return [
    ...communityUpdates.map(entry => ({ type: "community", entry, time: dateValue(entry.createdAt) })),
    ...publishedVolunteerUpdates.filter(entry => entry.published_at && entry.evidence)
      .map(entry => ({ type: "volunteer", entry, time: dateValue(entry.published_at) })),
  ].filter(({ type, entry }) => {
    const key = `${type}:${entry.id}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).sort((a, b) => b.time - a.time || Number(b.entry.id) - Number(a.entry.id)).slice(0, limit);
}
