-- Local government extends canonical d1_people identities. State role tables,
-- identifiers, flags, and profile slugs are intentionally unchanged.
CREATE TABLE local_communities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  state TEXT NOT NULL,
  county TEXT,
  source_url TEXT NOT NULL,
  source_note TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE local_governing_bodies (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  community_id INTEGER NOT NULL REFERENCES local_communities(id),
  slug TEXT NOT NULL,
  name TEXT NOT NULL,
  jurisdiction_type TEXT NOT NULL CHECK (jurisdiction_type IN ('municipal', 'school_district')),
  source_url TEXT NOT NULL,
  source_note TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (community_id, slug)
);

-- An office describes a position, not a particular person or numbered seat.
CREATE TABLE local_offices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  governing_body_id INTEGER NOT NULL REFERENCES local_governing_bodies(id),
  slug TEXT NOT NULL,
  title TEXT NOT NULL,
  selection_method TEXT NOT NULL CHECK (selection_method IN ('elected', 'appointed')),
  source_url TEXT NOT NULL,
  source_note TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (governing_body_id, slug),
  UNIQUE (id, governing_body_id)
);

-- Town and school district elections remain distinct even on the same date.
CREATE TABLE local_elections (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  governing_body_id INTEGER NOT NULL REFERENCES local_governing_bodies(id),
  slug TEXT NOT NULL,
  name TEXT NOT NULL,
  election_date TEXT NOT NULL CHECK (date(election_date, '+0 days') IS NOT NULL AND date(election_date, '+0 days') = election_date),
  election_type TEXT NOT NULL CHECK (election_type IN ('regular', 'special', 'primary', 'runoff')),
  source_url TEXT NOT NULL,
  source_note TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (governing_body_id, slug),
  UNIQUE (id, governing_body_id)
);

-- Separate contests can fill full and unexpired terms for the same office.
-- Composite foreign keys prevent attaching an office from a different body.
CREATE TABLE local_election_contests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  governing_body_id INTEGER NOT NULL,
  election_id INTEGER NOT NULL,
  office_id INTEGER NOT NULL,
  slug TEXT NOT NULL,
  name TEXT NOT NULL,
  seats_available INTEGER NOT NULL CHECK (typeof(seats_available) = 'integer' AND seats_available > 0),
  term_kind TEXT NOT NULL CHECK (term_kind IN ('full', 'unexpired')),
  term_start TEXT CHECK (term_start IS NULL OR (date(term_start, '+0 days') IS NOT NULL AND date(term_start, '+0 days') = term_start)),
  term_end TEXT CHECK (term_end IS NULL OR (date(term_end, '+0 days') IS NOT NULL AND date(term_end, '+0 days') = term_end)),
  source_url TEXT NOT NULL,
  source_note TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (election_id, governing_body_id) REFERENCES local_elections(id, governing_body_id),
  FOREIGN KEY (office_id, governing_body_id) REFERENCES local_offices(id, governing_body_id),
  UNIQUE (election_id, slug),
  CHECK (term_start IS NULL OR term_end IS NULL OR term_end >= term_start)
);
CREATE INDEX idx_local_contests_office ON local_election_contests(office_id);

CREATE TABLE d1_person_local_office_roles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  person_id INTEGER NOT NULL REFERENCES d1_people(id),
  office_id INTEGER NOT NULL REFERENCES local_offices(id),
  seat_label TEXT,
  status TEXT NOT NULL CHECK (status IN ('upcoming', 'current', 'former')),
  entry_method TEXT NOT NULL CHECK (entry_method IN ('elected', 'appointed')),
  term_kind TEXT NOT NULL CHECK (term_kind IN ('full', 'unexpired')),
  term_start TEXT CHECK (term_start IS NULL OR (date(term_start, '+0 days') IS NOT NULL AND date(term_start, '+0 days') = term_start)),
  term_end TEXT CHECK (term_end IS NULL OR (date(term_end, '+0 days') IS NOT NULL AND date(term_end, '+0 days') = term_end)),
  service_start TEXT NOT NULL CHECK (date(service_start, '+0 days') IS NOT NULL AND date(service_start, '+0 days') = service_start),
  service_end TEXT CHECK (service_end IS NULL OR (date(service_end, '+0 days') IS NOT NULL AND date(service_end, '+0 days') = service_end)),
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
CREATE INDEX idx_local_office_roles_office ON d1_person_local_office_roles(office_id, status);
CREATE UNIQUE INDEX idx_local_office_roles_current ON d1_person_local_office_roles(person_id, office_id) WHERE status = 'current';

-- Candidacy belongs to a person and contest. No state filer ID is required.
CREATE TABLE d1_person_local_candidate_roles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  person_id INTEGER NOT NULL REFERENCES d1_people(id),
  contest_id INTEGER NOT NULL REFERENCES local_election_contests(id),
  status TEXT NOT NULL CHECK (status IN ('announced', 'filed', 'withdrawn', 'disqualified', 'elected', 'not_elected')),
  votes_received INTEGER CHECK (votes_received IS NULL OR (typeof(votes_received) = 'integer' AND votes_received >= 0)),
  source_url TEXT NOT NULL,
  source_note TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (person_id, contest_id)
);
CREATE INDEX idx_local_candidate_roles_contest ON d1_person_local_candidate_roles(contest_id, status);

-- Vacancies are facts about offices, never placeholder people. Missing roster
-- information alone does not imply that an office is vacant.
CREATE TABLE local_office_vacancies (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  office_id INTEGER NOT NULL REFERENCES local_offices(id),
  seat_label TEXT,
  positions_vacant INTEGER NOT NULL CHECK (typeof(positions_vacant) = 'integer' AND positions_vacant > 0),
  vacant_from TEXT NOT NULL CHECK (date(vacant_from, '+0 days') IS NOT NULL AND date(vacant_from, '+0 days') = vacant_from),
  vacant_until TEXT CHECK (vacant_until IS NULL OR (date(vacant_until, '+0 days') IS NOT NULL AND date(vacant_until, '+0 days') = vacant_until)),
  source_url TEXT NOT NULL,
  source_note TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK (vacant_until IS NULL OR vacant_until >= vacant_from)
);
CREATE INDEX idx_local_vacancies_office ON local_office_vacancies(office_id, vacant_from);

-- Seed only institutions. People, terms, elections, and candidacies require
-- independently sourced records; no current officeholders are inferred here.
INSERT INTO local_communities (slug, name, state, county, source_url)
VALUES ('londonderry-nh', 'Londonderry', 'NH', 'Rockingham', 'https://www.londonderrynh.gov/');

INSERT INTO local_governing_bodies (community_id, slug, name, jurisdiction_type, source_url)
SELECT id, 'town-council', 'Town Council', 'municipal', 'https://www.londonderrynh.gov/378/Town-Council'
FROM local_communities WHERE slug = 'londonderry-nh';
INSERT INTO local_governing_bodies (community_id, slug, name, jurisdiction_type, source_url)
SELECT id, 'school-board', 'School Board', 'school_district', 'https://www.londonderry.org/school-board/board-members'
FROM local_communities WHERE slug = 'londonderry-nh';

INSERT INTO local_offices (governing_body_id, slug, title, selection_method, source_url)
SELECT id, 'councilor', 'Town Councilor', 'elected', source_url
FROM local_governing_bodies WHERE community_id = (SELECT id FROM local_communities WHERE slug = 'londonderry-nh') AND slug = 'town-council';
INSERT INTO local_offices (governing_body_id, slug, title, selection_method, source_url)
SELECT id, 'board-member', 'School Board Member', 'elected', source_url
FROM local_governing_bodies WHERE community_id = (SELECT id FROM local_communities WHERE slug = 'londonderry-nh') AND slug = 'school-board';
