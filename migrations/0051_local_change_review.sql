-- Proposed edits never appear in public queries. Reviews and publishing share a D1 batch.
CREATE TABLE local_change_submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  person_id INTEGER NOT NULL REFERENCES d1_people(id),
  kind TEXT NOT NULL CHECK(kind IN ('profile','office-role','candidate-role')),
  record_id INTEGER,
  base_json TEXT NOT NULL CHECK(json_valid(base_json)),
  proposed_json TEXT NOT NULL CHECK(json_valid(proposed_json)),
  submitted_by TEXT NOT NULL,
  submitter_note TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','needs_changes','rejected','withdrawn')),
  parent_id INTEGER UNIQUE REFERENCES local_change_submissions(id),
  request_key TEXT NOT NULL,
  published_record_id INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(submitted_by,request_key),
  CHECK(kind != 'profile' OR record_id = person_id)
);
CREATE INDEX idx_local_changes_queue ON local_change_submissions(status,id);
CREATE INDEX idx_local_changes_author ON local_change_submissions(submitted_by,id);
CREATE TABLE local_change_reviews (
  submission_id INTEGER PRIMARY KEY REFERENCES local_change_submissions(id),
  action TEXT NOT NULL CHECK(action IN ('approved','needs_changes','rejected','withdrawn')),
  reviewed_by TEXT NOT NULL,
  review_note TEXT NOT NULL DEFAULT '',
  reviewed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  -- Transaction assertion: failed state or stale baseline rolls back publication.
  guard INTEGER NOT NULL CHECK(guard=1)
);
