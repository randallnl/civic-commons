-- Published decisions are separate from private volunteer submissions.
CREATE TABLE local_meeting_decisions (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 governing_body_id INTEGER NOT NULL REFERENCES local_governing_bodies(id),
 meeting_date TEXT NOT NULL CHECK(date(meeting_date,'+0 days') IS NOT NULL AND date(meeting_date,'+0 days')=meeting_date),
 meeting_label TEXT NOT NULL,
 meeting_key TEXT NOT NULL,
 agenda_item TEXT NOT NULL,
 item_key TEXT NOT NULL,
 title TEXT NOT NULL,
 decision_text TEXT NOT NULL,
 outcome TEXT NOT NULL CHECK(outcome IN ('passed','failed','tabled','withdrawn','no_action','unknown')),
 vote_method TEXT NOT NULL CHECK(vote_method IN ('roll_call','voice','consensus','not_recorded')),
 yes_votes INTEGER CHECK(yes_votes IS NULL OR (typeof(yes_votes)='integer' AND yes_votes>=0)),
 no_votes INTEGER CHECK(no_votes IS NULL OR (typeof(no_votes)='integer' AND no_votes>=0)),
 abstain_votes INTEGER CHECK(abstain_votes IS NULL OR (typeof(abstain_votes)='integer' AND abstain_votes>=0)),
 source_kind TEXT NOT NULL CHECK(source_kind IN ('approved_minutes','draft_minutes','recording','official_record')),
 source_url TEXT NOT NULL,
 source_location TEXT NOT NULL,
 verified_on TEXT NOT NULL,
 version INTEGER NOT NULL DEFAULT 1 CHECK(version>0),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(governing_body_id,meeting_date,meeting_key,item_key)
);
CREATE INDEX idx_local_decisions_body_date ON local_meeting_decisions(governing_body_id,meeting_date,id);
CREATE TABLE local_decision_votes (
 decision_id INTEGER NOT NULL REFERENCES local_meeting_decisions(id),
 person_id INTEGER NOT NULL REFERENCES d1_people(id),
 vote TEXT NOT NULL CHECK(vote IN ('yes','no','abstain','absent','recused','not_recorded')),
 source_note TEXT NOT NULL DEFAULT '',
 PRIMARY KEY(decision_id,person_id)
);
CREATE INDEX idx_local_decision_votes_person ON local_decision_votes(person_id,decision_id);
CREATE TABLE local_decision_submissions (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 decision_id INTEGER REFERENCES local_meeting_decisions(id),
 base_json TEXT NOT NULL CHECK(json_valid(base_json)),
 proposed_json TEXT NOT NULL CHECK(json_valid(proposed_json)),
 submitted_by TEXT NOT NULL,
 submitter_note TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','needs_changes','rejected','withdrawn')),
 parent_id INTEGER UNIQUE REFERENCES local_decision_submissions(id),
 request_key TEXT NOT NULL,
 published_decision_id INTEGER REFERENCES local_meeting_decisions(id),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(submitted_by,request_key)
);
CREATE INDEX idx_local_decision_submissions_queue ON local_decision_submissions(status,id);
CREATE INDEX idx_local_decision_submissions_author ON local_decision_submissions(submitted_by,id);
CREATE TABLE local_decision_reviews (
 submission_id INTEGER PRIMARY KEY REFERENCES local_decision_submissions(id),
 action TEXT NOT NULL CHECK(action IN ('approved','needs_changes','rejected','withdrawn')),
 reviewed_by TEXT NOT NULL,
 review_note TEXT NOT NULL DEFAULT '',
 reviewed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 guard INTEGER NOT NULL CHECK(guard=1)
);
