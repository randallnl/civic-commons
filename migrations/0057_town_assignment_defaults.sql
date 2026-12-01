-- Town membership covers the current roster dynamically. Store only exceptions.
ALTER TABLE volunteer_person_assignments ADD COLUMN excluded INTEGER NOT NULL DEFAULT 0
 CHECK(excluded IN (0,1));
-- Preserve deliberate removals for volunteers who are still assigned to a town.
-- Rows disabled by removal of town membership are not individual exclusions.
UPDATE volunteer_person_assignments SET excluded=1
 WHERE active=0 AND EXISTS (
  SELECT 1 FROM volunteer_community_memberships m
  WHERE m.community_id=volunteer_person_assignments.community_id
    AND m.email=volunteer_person_assignments.email AND m.active=1
 );
