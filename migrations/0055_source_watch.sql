CREATE TABLE IF NOT EXISTS source_watch_items (
  id INTEGER PRIMARY KEY,
  source TEXT NOT NULL,
  url TEXT NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  topic TEXT NOT NULL,
  fingerprint TEXT NOT NULL,
  snapshot TEXT,
  published TEXT,
  detected TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(source, url)
);
CREATE INDEX IF NOT EXISTS source_watch_chronology ON source_watch_items(detected DESC, id DESC);
CREATE TABLE IF NOT EXISTS source_watch_checks (
  source TEXT PRIMARY KEY,
  checked TEXT NOT NULL,
  status TEXT NOT NULL
);
