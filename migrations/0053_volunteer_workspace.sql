-- A task is a private work attempt. Released work retains its draft and owner.
CREATE TABLE local_volunteer_tasks (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 person_id INTEGER NOT NULL REFERENCES d1_people(id),
 kind TEXT NOT NULL CHECK(kind IN ('profile','office-role','candidate-role')),
 record_id INTEGER,
 owner TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'in_progress' CHECK(status IN ('in_progress','submitted','published','closed','released')),
 base_json TEXT NOT NULL CHECK(json_valid(base_json)),
 draft_json TEXT NOT NULL CHECK(json_valid(draft_json)),
 draft_note TEXT NOT NULL DEFAULT '',
 version INTEGER NOT NULL DEFAULT 1 CHECK(version>0),
 submission_id INTEGER REFERENCES local_change_submissions(id),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX idx_local_task_claim ON local_volunteer_tasks(person_id,kind,COALESCE(record_id,0)) WHERE status IN ('in_progress','submitted');
CREATE INDEX idx_local_task_owner ON local_volunteer_tasks(owner,id);
CREATE TABLE local_task_help (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 task_id INTEGER NOT NULL REFERENCES local_volunteer_tasks(id),
 question TEXT NOT NULL,
 requested_by TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 answer TEXT,
 answered_by TEXT,
 answered_at TEXT
);
CREATE UNIQUE INDEX idx_local_task_open_help ON local_task_help(task_id) WHERE answered_at IS NULL;
ALTER TABLE local_change_submissions ADD COLUMN task_id INTEGER REFERENCES local_volunteer_tasks(id);
ALTER TABLE local_change_submissions ADD COLUMN task_version INTEGER;
CREATE INDEX idx_local_change_task ON local_change_submissions(task_id,id);
-- The claim/version assertion and task transition share the submission transaction.
CREATE TRIGGER local_task_submission_guard BEFORE INSERT ON local_change_submissions BEGIN
 SELECT CASE WHEN NEW.task_id IS NOT NULL AND NOT EXISTS (
  SELECT 1 FROM local_volunteer_tasks t WHERE t.id=NEW.task_id AND t.owner=NEW.submitted_by
   AND t.status='in_progress' AND t.version=NEW.task_version AND t.person_id=NEW.person_id
   AND t.kind=NEW.kind AND t.record_id IS NEW.record_id
   AND t.base_json=NEW.base_json
   AND NEW.parent_id IS (SELECT s.id FROM local_change_submissions s WHERE s.id=t.submission_id AND s.status='needs_changes')
 ) THEN RAISE(ABORT,'task claim or draft changed') END;
 SELECT CASE WHEN NEW.task_id IS NULL AND EXISTS (
  SELECT 1 FROM local_volunteer_tasks t WHERE t.person_id=NEW.person_id AND t.kind=NEW.kind
   AND t.record_id IS NEW.record_id AND t.status IN ('in_progress','submitted')
 ) THEN RAISE(ABORT,'task is already claimed; use the workspace') END;
END;
CREATE TRIGGER local_task_submitted AFTER INSERT ON local_change_submissions WHEN NEW.task_id IS NOT NULL BEGIN
 UPDATE local_volunteer_tasks SET status='submitted',submission_id=NEW.id,draft_json=NEW.proposed_json,
  draft_note=NEW.submitter_note,version=version+1,updated_at=CURRENT_TIMESTAMP WHERE id=NEW.task_id;
END;
CREATE TRIGGER local_task_reviewed AFTER UPDATE OF status ON local_change_submissions WHEN NEW.task_id IS NOT NULL BEGIN
 UPDATE local_volunteer_tasks SET status=CASE NEW.status WHEN 'approved' THEN 'published' WHEN 'rejected' THEN 'closed'
  WHEN 'needs_changes' THEN 'in_progress' WHEN 'withdrawn' THEN 'in_progress' ELSE 'submitted' END,
  version=version+1,updated_at=CURRENT_TIMESTAMP WHERE id=NEW.task_id AND submission_id=NEW.id;
END;
CREATE TRIGGER local_task_claim_guard BEFORE INSERT ON local_volunteer_tasks BEGIN
 SELECT CASE WHEN EXISTS(SELECT 1 FROM local_change_submissions s WHERE s.person_id=NEW.person_id AND s.kind=NEW.kind AND s.record_id IS NEW.record_id AND s.status='pending')
 THEN RAISE(ABORT,'task already awaiting review') END;
END;
