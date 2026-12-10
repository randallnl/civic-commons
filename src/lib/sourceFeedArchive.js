// The collector only updates source_watch_items. Repeat imports and edits cannot
// clear the archive marker. Restoring an item is an explicit reviewer action.
export async function setSourceArchived(db, id, archived) {
  const query = archived
    ? `INSERT INTO source_watch_archive(review_url)
       SELECT review_url FROM source_watch_items WHERE id=?
       ON CONFLICT(review_url) DO NOTHING`
    : `DELETE FROM source_watch_archive WHERE review_url=(
         SELECT review_url FROM source_watch_items WHERE id=?
       )`;
  await db.prepare(query).bind(id).run();
}

export function listFeedItems(db, view, sourceId, page) {
  const where = [view === 'archive' ? 'a.review_url IS NOT NULL' : 'a.review_url IS NULL'];
  if (view === 'flagged') where.push("i.topic <> ''");
  if (sourceId) where.push('i.source = ?');
  const order = view === 'archive' ? 'a.archived_at DESC, i.id DESC' : 'i.detected DESC, i.id DESC';
  return db.prepare(`SELECT i.* FROM source_watch_items i
    LEFT JOIN source_watch_archive a ON a.review_url=i.review_url
    WHERE ${where.join(' AND ')} ORDER BY ${order} LIMIT 41 OFFSET ?`)
    .bind(...(sourceId ? [sourceId] : []), (page - 1) * 40).all().then(r=>r.results);
}
