-- Extends the shared volunteer accounts and canonical people. No new identities.
CREATE TABLE volunteer_community_memberships (
 community_id INTEGER NOT NULL REFERENCES local_communities(id),
 email TEXT NOT NULL REFERENCES volunteer_reviewers(email),
 active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
 assigned_by TEXT NOT NULL,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY(community_id,email)
);
CREATE TABLE volunteer_person_assignments (
 community_id INTEGER NOT NULL,
 email TEXT NOT NULL,
 person_id INTEGER NOT NULL REFERENCES d1_people(id),
 responsibility TEXT NOT NULL CHECK(responsibility IN ('primary','backup')),
 active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
 assigned_by TEXT NOT NULL,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY(community_id,email,person_id),
 FOREIGN KEY(community_id,email) REFERENCES volunteer_community_memberships(community_id,email)
);
CREATE UNIQUE INDEX idx_volunteer_primary_person ON volunteer_person_assignments(community_id,person_id) WHERE active=1 AND responsibility='primary';
CREATE TABLE volunteer_evidence (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 community_id INTEGER NOT NULL REFERENCES local_communities(id),
 person_id INTEGER NOT NULL REFERENCES d1_people(id),
 owner TEXT NOT NULL,
 request_key TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','pending','needs_changes','published','rejected')),
 draft_json TEXT NOT NULL CHECK(json_valid(draft_json)),
 published_json TEXT CHECK(published_json IS NULL OR json_valid(published_json)),
 version INTEGER NOT NULL DEFAULT 1 CHECK(version>0),
 review_note TEXT NOT NULL DEFAULT '',
 help_question TEXT NOT NULL DEFAULT '',
 help_answer TEXT NOT NULL DEFAULT '',
 changed_by TEXT NOT NULL,
 published_at TEXT,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(owner,request_key)
);
CREATE INDEX idx_volunteer_evidence_owner ON volunteer_evidence(owner,id);
CREATE INDEX idx_volunteer_evidence_queue ON volunteer_evidence(status,id);
CREATE INDEX idx_volunteer_evidence_public_person ON volunteer_evidence(person_id,id) WHERE published_json IS NOT NULL;
CREATE INDEX idx_volunteer_evidence_public_town ON volunteer_evidence(community_id,id) WHERE published_json IS NOT NULL;
CREATE TABLE volunteer_evidence_history (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 evidence_id INTEGER NOT NULL REFERENCES volunteer_evidence(id),
 version INTEGER NOT NULL,
 status TEXT NOT NULL,
 draft_json TEXT NOT NULL,
 published_json TEXT,
 review_note TEXT NOT NULL,
 help_question TEXT NOT NULL,
 help_answer TEXT NOT NULL,
 person_id INTEGER NOT NULL,
 community_id INTEGER NOT NULL,
 changed_by TEXT NOT NULL,
 occurred_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(evidence_id,version)
);
CREATE TRIGGER volunteer_evidence_created AFTER INSERT ON volunteer_evidence BEGIN
 INSERT INTO volunteer_evidence_history(evidence_id,version,status,draft_json,published_json,review_note,help_question,help_answer,person_id,community_id,changed_by)
 VALUES(NEW.id,NEW.version,NEW.status,NEW.draft_json,NEW.published_json,NEW.review_note,NEW.help_question,NEW.help_answer,NEW.person_id,NEW.community_id,NEW.changed_by);
END;
CREATE TRIGGER volunteer_evidence_changed AFTER UPDATE ON volunteer_evidence BEGIN
 INSERT INTO volunteer_evidence_history(evidence_id,version,status,draft_json,published_json,review_note,help_question,help_answer,person_id,community_id,changed_by)
 VALUES(NEW.id,NEW.version,NEW.status,NEW.draft_json,NEW.published_json,NEW.review_note,NEW.help_question,NEW.help_answer,NEW.person_id,NEW.community_id,NEW.changed_by);
END;
CREATE TABLE volunteer_evidence_files (
 id TEXT PRIMARY KEY,
 evidence_id INTEGER NOT NULL REFERENCES volunteer_evidence(id),
 object_key TEXT NOT NULL UNIQUE,
 filename TEXT NOT NULL,
 content_type TEXT NOT NULL CHECK(content_type IN ('image/jpeg','image/png','image/webp','application/pdf')),
 size INTEGER NOT NULL CHECK(size>0 AND size<=5242880),
 sha256 TEXT NOT NULL,
 uploaded_by TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_volunteer_evidence_files_record ON volunteer_evidence_files(evidence_id);
