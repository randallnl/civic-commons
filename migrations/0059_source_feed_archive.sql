-- Keep item IDs and evidence references intact. Review state is shared across
-- sources that link to the same public page, including previously saved items.
ALTER TABLE source_watch_items ADD COLUMN review_url TEXT GENERATED ALWAYS AS (
  rtrim(CASE WHEN url LIKE 'https://www.%' THEN 'https://' || substr(url,13) ELSE url END,'/')
) VIRTUAL;
CREATE INDEX source_watch_review_url ON source_watch_items(review_url);
CREATE TABLE source_watch_archive (
  review_url TEXT PRIMARY KEY,
  archived_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
