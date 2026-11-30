-- Phase 2: verification metadata and accurately represented partial dates.
ALTER TABLE d1_people ADD COLUMN profile_verified_on TEXT;
ALTER TABLE d1_people ADD COLUMN profile_source_url TEXT;
ALTER TABLE d1_person_local_candidate_roles ADD COLUMN verified_on TEXT;

-- No tables reference office-role IDs. Preserve every existing role and ID.
CREATE TABLE d1_person_local_office_roles_v2 (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  person_id INTEGER NOT NULL REFERENCES d1_people(id),
  office_id INTEGER NOT NULL REFERENCES local_offices(id),
  seat_label TEXT,
  status TEXT NOT NULL CHECK (status IN ('upcoming', 'current', 'former')),
  entry_method TEXT NOT NULL CHECK (entry_method IN ('elected', 'appointed')),
  term_kind TEXT NOT NULL CHECK (term_kind IN ('full', 'unexpired')),
  term_start TEXT CHECK (term_start IS NULL OR (date(term_start, '+0 days') IS NOT NULL AND date(term_start, '+0 days') = term_start)),
  term_end TEXT CHECK (term_end IS NULL OR (date(term_end, '+0 days') IS NOT NULL AND date(term_end, '+0 days') = term_end)),
  service_start TEXT CHECK (service_start IS NULL OR (date(service_start, '+0 days') IS NOT NULL AND date(service_start, '+0 days') = service_start)),
  service_end TEXT CHECK (service_end IS NULL OR (date(service_end, '+0 days') IS NOT NULL AND date(service_end, '+0 days') = service_end)),
  term_end_month TEXT CHECK (term_end_month IS NULL OR (length(term_end_month) = 7 AND date(term_end_month || '-01', '+0 days') IS NOT NULL AND date(term_end_month || '-01', '+0 days') = term_end_month || '-01')),
  verified_on TEXT,
  source_url TEXT NOT NULL,
  source_note TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (person_id, office_id, service_start),
  CHECK (term_start IS NULL OR term_end IS NULL OR term_end >= term_start),
  CHECK (service_end IS NULL OR service_end >= service_start),
  CHECK (term_start IS NULL OR service_start >= term_start),
  CHECK ((status = 'former' AND service_end IS NOT NULL) OR (status != 'former' AND service_end IS NULL))
);
INSERT INTO d1_person_local_office_roles_v2 (id, person_id, office_id, seat_label, status, entry_method, term_kind, term_start, term_end, service_start, service_end, source_url, source_note, created_at, updated_at) SELECT id, person_id, office_id, seat_label, status, entry_method, term_kind, term_start, term_end, service_start, service_end, source_url, source_note, created_at, updated_at FROM d1_person_local_office_roles;
DROP TABLE d1_person_local_office_roles;
ALTER TABLE d1_person_local_office_roles_v2 RENAME TO d1_person_local_office_roles;
CREATE INDEX idx_local_office_roles_office ON d1_person_local_office_roles(office_id, status);
CREATE UNIQUE INDEX idx_local_office_roles_current ON d1_person_local_office_roles(person_id, office_id) WHERE status = 'current';

CREATE UNIQUE INDEX idx_local_office_roles_unknown_start ON d1_person_local_office_roles(person_id, office_id, status) WHERE service_start IS NULL;
