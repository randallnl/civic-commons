-- Connect source-feed items to the existing reviewed evidence records.
ALTER TABLE volunteer_evidence ADD COLUMN source_item_id INTEGER REFERENCES source_watch_items(id);
ALTER TABLE volunteer_evidence ADD COLUMN source_snapshot_json TEXT
 CHECK(source_snapshot_json IS NULL OR json_valid(source_snapshot_json));
CREATE UNIQUE INDEX idx_volunteer_evidence_source_person
 ON volunteer_evidence(owner,community_id,person_id,source_item_id)
 WHERE source_item_id IS NOT NULL;
-- The original feed reference stays private and cannot drift as the feed updates.
CREATE TRIGGER volunteer_evidence_source_immutable
 BEFORE UPDATE OF source_item_id,source_snapshot_json ON volunteer_evidence
 WHEN NEW.source_item_id IS NOT OLD.source_item_id
   OR NEW.source_snapshot_json IS NOT OLD.source_snapshot_json
 BEGIN SELECT RAISE(ABORT,'The original source-feed reference cannot be changed.'); END;
