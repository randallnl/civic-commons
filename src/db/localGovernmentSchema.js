import { sql } from "drizzle-orm";
import { check, foreignKey, index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

const recordFields = () => ({
  id: integer("id").primaryKey({ autoIncrement: true }),
  sourceUrl: text("source_url").notNull(),
  sourceNote: text("source_note"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

const dateCheck = (name, column) => check(name,
  sql`${column} IS NULL OR (date(${column}, '+0 days') IS NOT NULL AND date(${column}, '+0 days') = ${column})`);
const termChecks = (name, table) => [
  dateCheck(`${name}_term_start`, table.termStart),
  dateCheck(`${name}_term_end`, table.termEnd),
  check(`${name}_term_order`, sql`${table.termStart} IS NULL OR ${table.termEnd} IS NULL OR ${table.termEnd} >= ${table.termStart}`),
];

// Receive the existing people table to avoid a circular schema import and to
// make the canonical identity relationship explicit.
export function defineLocalGovernmentSchema(people) {
  const localCommunities = sqliteTable("local_communities", {
    ...recordFields(), slug: text("slug").notNull().unique(), name: text("name").notNull(),
    state: text("state").notNull(), county: text("county"),
  });
  const localGoverningBodies = sqliteTable("local_governing_bodies", {
    ...recordFields(), communityId: integer("community_id").notNull().references(() => localCommunities.id),
    slug: text("slug").notNull(), name: text("name").notNull(), jurisdictionType: text("jurisdiction_type").notNull(),
  }, (t) => [
    uniqueIndex("idx_local_bodies_slug").on(t.communityId, t.slug),
    check("ck_local_body_jurisdiction", sql`${t.jurisdictionType} IN ('municipal', 'school_district')`),
  ]);
  const localOffices = sqliteTable("local_offices", {
    ...recordFields(), governingBodyId: integer("governing_body_id").notNull().references(() => localGoverningBodies.id),
    slug: text("slug").notNull(), title: text("title").notNull(), selectionMethod: text("selection_method").notNull(),
  }, (t) => [
    uniqueIndex("idx_local_offices_slug").on(t.governingBodyId, t.slug),
    uniqueIndex("idx_local_offices_body").on(t.id, t.governingBodyId),
    check("ck_local_office_selection", sql`${t.selectionMethod} IN ('elected', 'appointed')`),
  ]);
  const localElections = sqliteTable("local_elections", {
    ...recordFields(), governingBodyId: integer("governing_body_id").notNull().references(() => localGoverningBodies.id),
    slug: text("slug").notNull(), name: text("name").notNull(),
    electionDate: text("election_date").notNull(), electionType: text("election_type").notNull(),
  }, (t) => [
    uniqueIndex("idx_local_elections_slug").on(t.governingBodyId, t.slug),
    uniqueIndex("idx_local_elections_body").on(t.id, t.governingBodyId),
    dateCheck("ck_local_election_date", t.electionDate),
    check("ck_local_election_type", sql`${t.electionType} IN ('regular', 'special', 'primary', 'runoff')`),
  ]);
  const localElectionContests = sqliteTable("local_election_contests", {
    ...recordFields(), governingBodyId: integer("governing_body_id").notNull(),
    electionId: integer("election_id").notNull(), officeId: integer("office_id").notNull(),
    slug: text("slug").notNull(), name: text("name").notNull(), seatsAvailable: integer("seats_available").notNull(),
    termKind: text("term_kind").notNull(), termStart: text("term_start"), termEnd: text("term_end"),
  }, (t) => [
    foreignKey({ columns: [t.electionId, t.governingBodyId], foreignColumns: [localElections.id, localElections.governingBodyId] }),
    foreignKey({ columns: [t.officeId, t.governingBodyId], foreignColumns: [localOffices.id, localOffices.governingBodyId] }),
    uniqueIndex("idx_local_contests_slug").on(t.electionId, t.slug),
    index("idx_local_contests_office").on(t.officeId),
    check("ck_local_contest_seats", sql`typeof(${t.seatsAvailable}) = 'integer' AND ${t.seatsAvailable} > 0`),
    check("ck_local_contest_term_kind", sql`${t.termKind} IN ('full', 'unexpired')`),
    ...termChecks("ck_local_contest", t),
  ]);
  const personLocalOfficeRoles = sqliteTable("d1_person_local_office_roles", {
    ...recordFields(), personId: integer("person_id").notNull().references(() => people.id),
    officeId: integer("office_id").notNull().references(() => localOffices.id), seatLabel: text("seat_label"),
    status: text("status").notNull(), entryMethod: text("entry_method").notNull(), termKind: text("term_kind").notNull(),
    termStart: text("term_start"), termEnd: text("term_end"), serviceStart: text("service_start"), serviceEnd: text("service_end"),
    termEndMonth: text("term_end_month"), verifiedOn: text("verified_on"),
  }, (t) => [
    uniqueIndex("idx_local_office_roles_unique").on(t.personId, t.officeId, t.serviceStart),
    uniqueIndex("idx_local_office_roles_current").on(t.personId, t.officeId).where(sql`${t.status} = 'current'`),
    uniqueIndex("idx_local_office_roles_unknown_start").on(t.personId, t.officeId, t.status).where(sql`${t.serviceStart} IS NULL`),
    index("idx_local_office_roles_office").on(t.officeId, t.status),
    check("ck_local_role_status", sql`${t.status} IN ('upcoming', 'current', 'former')`),
    check("ck_local_role_entry", sql`${t.entryMethod} IN ('elected', 'appointed')`),
    check("ck_local_role_term_kind", sql`${t.termKind} IN ('full', 'unexpired')`),
    ...termChecks("ck_local_role", t),
    check("ck_local_role_end_month", sql`${t.termEndMonth} IS NULL OR (length(${t.termEndMonth}) = 7 AND date(${t.termEndMonth} || '-01', '+0 days') IS NOT NULL AND date(${t.termEndMonth} || '-01', '+0 days') = ${t.termEndMonth} || '-01')`),
    dateCheck("ck_local_role_service_start", t.serviceStart),
    dateCheck("ck_local_role_service_end", t.serviceEnd),
    check("ck_local_role_service_order", sql`${t.serviceEnd} IS NULL OR ${t.serviceEnd} >= ${t.serviceStart}`),
    check("ck_local_role_term_service", sql`${t.termStart} IS NULL OR ${t.serviceStart} >= ${t.termStart}`),
    check("ck_local_role_status_end", sql`(${t.status} = 'former' AND ${t.serviceEnd} IS NOT NULL) OR (${t.status} != 'former' AND ${t.serviceEnd} IS NULL)`),
  ]);
  const personLocalCandidateRoles = sqliteTable("d1_person_local_candidate_roles", {
    ...recordFields(), personId: integer("person_id").notNull().references(() => people.id),
    contestId: integer("contest_id").notNull().references(() => localElectionContests.id),
    status: text("status").notNull(), votesReceived: integer("votes_received"), verifiedOn: text("verified_on"),
  }, (t) => [
    uniqueIndex("idx_local_candidate_roles_unique").on(t.personId, t.contestId),
    index("idx_local_candidate_roles_contest").on(t.contestId, t.status),
    check("ck_local_candidacy_status", sql`${t.status} IN ('announced', 'filed', 'withdrawn', 'disqualified', 'elected', 'not_elected')`),
    check("ck_local_candidacy_votes", sql`${t.votesReceived} IS NULL OR (typeof(${t.votesReceived}) = 'integer' AND ${t.votesReceived} >= 0)`),
  ]);
  const localOfficeVacancies = sqliteTable("local_office_vacancies", {
    ...recordFields(), officeId: integer("office_id").notNull().references(() => localOffices.id),
    seatLabel: text("seat_label"), positionsVacant: integer("positions_vacant").notNull(),
    vacantFrom: text("vacant_from").notNull(), vacantUntil: text("vacant_until"),
  }, (t) => [
    index("idx_local_vacancies_office").on(t.officeId, t.vacantFrom),
    check("ck_local_vacancy_count", sql`typeof(${t.positionsVacant}) = 'integer' AND ${t.positionsVacant} > 0`),
    dateCheck("ck_local_vacancy_start", t.vacantFrom),
    dateCheck("ck_local_vacancy_end", t.vacantUntil),
    check("ck_local_vacancy_order", sql`${t.vacantUntil} IS NULL OR ${t.vacantUntil} >= ${t.vacantFrom}`),
  ]);
  return { localCommunities, localGoverningBodies, localOffices, localElections,
    localElectionContests, personLocalOfficeRoles, personLocalCandidateRoles, localOfficeVacancies };
}
