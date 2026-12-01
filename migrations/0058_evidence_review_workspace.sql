-- Extend the existing review record; duplicate submissions retain all evidence.
ALTER TABLE volunteer_evidence ADD COLUMN duplicate_of INTEGER REFERENCES volunteer_evidence(id)
 CHECK(duplicate_of IS NULL OR duplicate_of <> id);
ALTER TABLE volunteer_evidence ADD COLUMN review_fields_json TEXT NOT NULL DEFAULT '[]'
 CHECK(json_valid(review_fields_json) AND json_type(review_fields_json)='array');
CREATE INDEX idx_volunteer_evidence_duplicate ON volunteer_evidence(duplicate_of) WHERE duplicate_of IS NOT NULL;
ALTER TABLE volunteer_evidence_history ADD COLUMN duplicate_of INTEGER;
ALTER TABLE volunteer_evidence_history ADD COLUMN review_fields_json TEXT NOT NULL DEFAULT '[]';
DROP TRIGGER volunteer_evidence_created;
DROP TRIGGER volunteer_evidence_changed;
CREATE TRIGGER volunteer_evidence_created AFTER INSERT ON volunteer_evidence BEGIN
 INSERT INTO volunteer_evidence_history(evidence_id,version,status,draft_json,published_json,review_note,help_question,help_answer,person_id,community_id,changed_by,duplicate_of,review_fields_json)
 VALUES(NEW.id,NEW.version,NEW.status,NEW.draft_json,NEW.published_json,NEW.review_note,NEW.help_question,NEW.help_answer,NEW.person_id,NEW.community_id,NEW.changed_by,NEW.duplicate_of,NEW.review_fields_json);
END;
CREATE TRIGGER volunteer_evidence_changed AFTER UPDATE ON volunteer_evidence BEGIN
 INSERT INTO volunteer_evidence_history(evidence_id,version,status,draft_json,published_json,review_note,help_question,help_answer,person_id,community_id,changed_by,duplicate_of,review_fields_json)
 VALUES(NEW.id,NEW.version,NEW.status,NEW.draft_json,NEW.published_json,NEW.review_note,NEW.help_question,NEW.help_answer,NEW.person_id,NEW.community_id,NEW.changed_by,NEW.duplicate_of,NEW.review_fields_json);
END;
