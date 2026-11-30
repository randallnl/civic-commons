-- Add sourced biographical context that applies to either a candidate or legislator profile.
ALTER TABLE d1_people ADD COLUMN profile_bio TEXT;
ALTER TABLE d1_people ADD COLUMN profile_bio_source_url TEXT;

UPDATE d1_people
SET profile_bio = 'Served as chair of the Libertarian Party of New Hampshire in 2024.',
    profile_bio_source_url = 'https://lpnh.org/wp-content/uploads/2024/03/2024-01-20-LPNH-Convention-Minutes.pdf',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 815
  AND slug = 'joshua-holmes';
