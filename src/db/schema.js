import {defineVolunteerEvidenceSchema} from "./volunteerEvidenceSchema.js";
import { sql } from "drizzle-orm";
import { defineLocalGovernmentSchema } from "./localGovernmentSchema.js";
import { defineMeetingDecisionSchema } from "./meetingDecisionSchema.js";
import { defineVolunteerWorkspaceSchema } from "./volunteerWorkspaceSchema.js";
import { defineLocalChangeSchema } from "./localChangeSchema.js";
import {
  index,
  integer,
  primaryKey,
  real,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

export const people = sqliteTable(
  "d1_people",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    gcPersonid: integer("gc_personid"),
    employeeNo: integer("employeeno"),
    filerEntityNumber: text("filer_entity_number"),
    firstName: text("firstname"),
    lastName: text("lastname"),
    middleName: text("middlename"),
    displayName: text("display_name").notNull(),
    profileVerifiedOn: text("profile_verified_on"),
    profileSourceUrl: text("profile_source_url"),
    nameAliases: text("name_aliases"),
    slug: text("slug").notNull(),
    party: text("party"),
    email: text("email"),
    phone: text("phone"),
    websiteUrl: text("website_url"),
    ballotpediaUrl: text("ballotpedia_url"),
    citizensCountUrl: text("citizens_count_url"),
    stateHouseProfileUrl: text("state_house_profile_url"),
    substackUrl: text("substack_url"),
    instagramUrl: text("instagram_url"),
    facebookUrl: text("facebook_url"),
    tiktokUrl: text("tiktok_url"),
    photoUrl: text("photo_url"),
    isCurrentLegislator: integer("is_current_legislator").notNull().default(0),
    is2026Legislator: integer("is_2026_legislator").notNull().default(0),
    is2026Candidate: integer("is_2026_candidate").notNull().default(0),
    isFreeStateAligned2026: integer("is_free_state_aligned_2026").notNull().default(0),
    isTpActionAligned2026: integer("is_tpaction_aligned_2026").notNull().default(0),
    isFreeStater: integer("is_free_stater").notNull().default(0),
    onlineTestimonyAlignmentPct: real("online_testimony_alignment_pct"),
    onlineTestimonyGrade: text("online_testimony_grade"),
    onlineTestimonyScoredVotes: integer("online_testimony_scored_votes"),
    onlineTestimonyAlignedVotes: integer("online_testimony_aligned_votes"),
    onlineTestimonyPartialVotes: integer("online_testimony_partial_votes"),
    onlineTestimonyMisalignedVotes: integer("online_testimony_misaligned_votes"),
    gradeUpdatedAt: text("grade_updated_at"),
    source: text("source").notNull().default("runtime"),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    slugIdx: uniqueIndex("idx_d1_people_slug").on(table.slug),
    gcPersonIdx: uniqueIndex("idx_d1_people_gc_personid").on(table.gcPersonid),
    employeeIdx: uniqueIndex("idx_d1_people_employeeno").on(table.employeeNo),
    filerIdx: uniqueIndex("idx_d1_people_filer_entity_number").on(table.filerEntityNumber),
    nameIdx: index("idx_d1_people_name").on(table.lastName, table.firstName),
    candidateIdx: index("idx_d1_people_candidate").on(table.is2026Candidate, table.filerEntityNumber),
    legislatorIdx: index("idx_d1_people_legislator").on(table.isCurrentLegislator, table.gcPersonid),
  }),
);

export const {
  localCommunities,
  localGoverningBodies,
  localOffices,
  localElections,
  localElectionContests,
  personLocalOfficeRoles,
  personLocalCandidateRoles,
  localOfficeVacancies,
} = defineLocalGovernmentSchema(people);
export const { localChangeSubmissions, localChangeReviews } = defineLocalChangeSchema(people,()=>localVolunteerTasks);
export const {localVolunteerTasks,localTaskHelp}=defineVolunteerWorkspaceSchema(people,localChangeSubmissions);

export const {volunteerCommunityMemberships,volunteerPersonAssignments,volunteerEvidence,volunteerEvidenceHistory,volunteerEvidenceFiles}=defineVolunteerEvidenceSchema(people,localCommunities);

export const { localMeetingDecisions, localDecisionVotes, localDecisionSubmissions, localDecisionReviews } = defineMeetingDecisionSchema(people, localGoverningBodies);

export const personLegislatorRoles = sqliteTable(
  "d1_person_legislator_roles",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    personId: integer("person_id").notNull(),
    gcPersonid: integer("gc_personid"),
    employeeNo: integer("employeeno"),
    legislativeBody: text("legislativebody"),
    countyCode: text("countycode"),
    district: text("district"),
    seatNo: text("seatno"),
    townsRepresented: text("towns_represented"),
    active: integer("active").notNull().default(1),
    sessionYear: integer("session_year").notNull().default(2026),
    source: text("source").notNull().default("d1_legislators"),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    personRoleIdx: uniqueIndex("idx_d1_person_legislator_roles_unique").on(
      table.personId,
      table.legislativeBody,
      table.countyCode,
      table.district,
      table.sessionYear,
    ),
  }),
);

export const personCandidateRoles = sqliteTable(
  "d1_person_candidate_roles",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    personId: integer("person_id").notNull(),
    filerEntityNumber: text("filer_entity_number").notNull(),
    officeType: text("office_type"),
    office: text("office"),
    county: text("county"),
    district: text("district"),
    politicalParty: text("political_party"),
    electionYear: integer("election_year").notNull().default(2026),
    electionCycle: text("election_cycle"),
    totalRaised: real("total_raised"),
    totalSpent: real("total_spent"),
    votesReceived: integer("votes_received"),
    totalContestVotes: integer("total_contest_votes"),
    winningMarginVotes: integer("winning_margin_votes"),
    seatsAvailable: integer("seats_available"),
    electionResultSource: text("election_result_source"),
    electionOutcome: text("election_outcome"),
    status: text("status").notNull().default("active"),
    source: text("source").notNull().default("candidates"),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    filerYearIdx: uniqueIndex("idx_d1_person_candidate_roles_unique").on(
      table.filerEntityNumber,
      table.electionYear,
    ),
    personIdx: index("idx_d1_person_candidate_roles_person").on(table.personId),
  }),
);

export const candidatePrimaryResults = sqliteTable(
  "d1_candidate_primary_results",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    personId: integer("person_id").notNull(),
    candidateRoleId: integer("candidate_role_id").notNull(),
    filerEntityNumber: text("filer_entity_number").notNull(),
    electionYear: integer("election_year").notNull(),
    electionDate: text("election_date").notNull(),
    electionType: text("election_type").notNull().default("primary"),
    party: text("party"),
    office: text("office"),
    county: text("county"),
    district: text("district"),
    outcome: text("outcome").notNull(),
    votesReceived: integer("votes_received"),
    votePercentage: real("vote_percentage"),
    totalContestVotes: integer("total_contest_votes"),
    seatsAvailable: integer("seats_available"),
    externalRaceId: text("external_race_id"),
    resultStatus: text("result_status"),
    sourceUrl: text("source_url").notNull(),
    source: text("source").notNull().default("Associated Press via NHPR"),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    resultIdx: uniqueIndex("idx_d1_candidate_primary_results_unique").on(
      table.filerEntityNumber,
      table.electionDate,
      table.electionType,
    ),
    personIdx: index("idx_d1_candidate_primary_results_person").on(
      table.personId,
      table.electionYear,
      table.outcome,
    ),
  }),
);

export const candidateContributions = sqliteTable(
  "d1_candidate_contributions",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    personId: integer("person_id"),
    filerEntityNumber: text("filer_entity_number").notNull(),
    electionYear: integer("election_year").notNull().default(2026),
    contributorName: text("contributor_name").notNull(),
    amount: real("amount").notNull().default(0),
    contributionDate: text("contribution_date"),
    contributorType: text("contributor_type"),
    contributorCity: text("contributor_city"),
    contributorState: text("contributor_state"),
    sourceFilingId: text("source_filing_id"),
    sourceUrl: text("source_url"),
    source: text("source").notNull().default("NH Secretary of State campaign finance filing"),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    candidateIdx: index("idx_d1_candidate_contributions_candidate").on(
      table.filerEntityNumber,
      table.electionYear,
      table.amount,
    ),
    personIdx: index("idx_d1_candidate_contributions_person").on(
      table.personId,
      table.electionYear,
      table.amount,
    ),
  }),
);

export const articlePeople = sqliteTable(
  "d1_article_people",
  {
    articleId: integer("article_id").notNull(),
    personId: integer("person_id").notNull(),
    relationType: text("relation_type").notNull().default("mentioned"),
    source: text("source").notNull().default("runtime"),
    rawName: text("raw_name"),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.articleId, table.personId, table.relationType] }),
    personIdx: index("idx_d1_article_people_person").on(table.personId),
  }),
);

export const organizations = sqliteTable("organizations", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  type: text("type"),
  mission: text("mission"),
  shortDescription: text("short_description"),
  website: text("website"),
  email: text("email"),
  phone: text("phone"),
  facebook: text("facebook"),
  instagram: text("instagram"),
  bluesky: text("bluesky"),
  city: text("city"),
  town: text("town"),
  state: text("state"),
  serviceArea: text("service_area"),
  issueArea: text("issue_area"),
  logoUrl: text("logo_url"),
  bannerImageUrl: text("banner_image_url"),
  foundedYear: text("founded_year"),
  approved: integer("approved").notNull().default(1),
  notes: text("notes"),
  source: text("source").notNull().default("admin"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const organizationComments = sqliteTable(
  "organization_comments",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    organizationSlug: text("organization_slug").notNull(),
    organizationName: text("organization_name").notNull(),
    bill: text("bill"),
    billLabel: text("bill_label"),
    position: text("position"),
    issueArea: text("issue_area"),
    towns: text("towns"),
    comment: text("comment").notNull(),
    author: text("author"),
    date: text("date"),
    linkUrl: text("link_url"),
    linkLabel: text("link_label"),
    photoUrl: text("photo_url"),
    status: text("status").notNull().default("published"),
    source: text("source").notNull().default("admin"),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    uniqueCommentIdx: uniqueIndex("idx_organization_comments_unique").on(
      table.organizationSlug,
      table.bill,
      table.comment,
    ),
  }),
);

export const organizationEndorsements = sqliteTable(
  "organization_endorsements",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    organizationSlug: text("organization_slug").notNull(),
    organizationName: text("organization_name").notNull(),
    organizationWebsite: text("organization_website"),
    organizationEmail: text("organization_email"),
    candidateName: text("candidate_name").notNull(),
    candidateSlug: text("candidate_slug"),
    candidateSlugKey: text("candidate_slug_key").notNull(),
    office: text("office"),
    district: text("district"),
    electionYear: text("election_year"),
    position: text("position"),
    statement: text("statement"),
    date: text("date"),
    status: text("status").notNull().default("published"),
    source: text("source").notNull().default("admin"),
    submitterName: text("submitter_name"),
    submitterEmail: text("submitter_email"),
    reviewedBy: text("reviewed_by"),
    reviewedAt: text("reviewed_at"),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    uniqueEndorsementIdx: uniqueIndex("idx_organization_endorsements_unique").on(
      table.organizationSlug,
      table.candidateSlugKey,
      table.position,
      table.statement,
    ),
  }),
);

export const communityUpdates = sqliteTable(
  "community_updates",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    entityType: text("entity_type").notNull(),
    entityKey: text("entity_key").notNull(),
    entityName: text("entity_name"),
    pageUrl: text("page_url"),
    displayName: text("display_name"),
    email: text("email"),
    comment: text("comment"),
    linkUrl: text("link_url"),
    photoUrl: text("photo_url"),
    status: text("status").notNull().default("pending"),
    reviewedBy: text("reviewed_by"),
    reviewedAt: text("reviewed_at"),
    responseStatus: text("response_status"),
    responseNote: text("response_note"),
    responseSentAt: text("response_sent_at"),
    receivedSentAt: text("received_sent_at"),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    entityStatusIdx: index("idx_community_updates_entity_status").on(
      table.entityType,
      table.entityKey,
      table.status,
      table.createdAt,
    ),
  }),
);

export const suggestedUpdates = sqliteTable(
  "suggested_updates",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    pageUrl: text("page_url").notNull(),
    submitterEmail: text("submitter_email"),
    suggestion: text("suggestion").notNull(),
    otherInfo: text("other_info"),
    status: text("status").notNull().default("pending"),
    reviewedBy: text("reviewed_by"),
    reviewedAt: text("reviewed_at"),
    responseStatus: text("response_status"),
    responseNote: text("response_note"),
    responseSentAt: text("response_sent_at"),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    statusIdx: index("idx_suggested_updates_status").on(table.status, table.createdAt),
  }),
);

export const communityUpdateMentions = sqliteTable(
  "community_update_mentions",
  {
    updateId: integer("update_id").notNull(),
    personid: integer("personid").notNull(),
    personId: integer("person_id"),
    employeeNo: integer("employeeno"),
    filerEntityNumber: text("filer_entity_number"),
    name: text("name").notNull(),
    chamber: text("chamber"),
    party: text("party"),
    district: text("district"),
    path: text("path"),
    roleLabel: text("role_label"),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.updateId, table.personid] }),
    updateIdx: index("idx_community_update_mentions_update").on(table.updateId),
  }),
);

export const articleSubmissions = sqliteTable(
  "article_submissions",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    url: text("url").notNull(),
    title: text("title"),
    summary: text("summary"),
    publisher: text("publisher"),
    submitterName: text("submitter_name"),
    submitterEmail: text("submitter_email"),
    note: text("note"),
    status: text("status").notNull().default("pending"),
    articleId: text("article_id"),
    previewJson: text("preview_json"),
    scanJson: text("scan_json"),
    reviewedBy: text("reviewed_by"),
    reviewedAt: text("reviewed_at"),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    statusCreatedIdx: index("idx_article_submissions_status_created").on(
      table.status,
      table.createdAt,
    ),
  }),
);

export const billOverrides = sqliteTable(
  "d1_bill_overrides",
  {
    sessionYear: integer("sessionyear").notNull(),
    condensedBillNo: text("condensedbillno").notNull(),
    title: text("title"),
    summary: text("summary"),
    description: text("description"),
    updatedBy: text("updated_by"),
    updatedAt: text("updated_at").default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.sessionYear, table.condensedBillNo] }),
  }),
);

export const bills = sqliteTable(
  "d1_bills",
  {
    sessionYear: integer("sessionyear"),
    condensedBillNo: text("condensedbillno"),
    expandedBillNo: text("expandedbillno"),
    description: text("description"),
  },
);

export const reportDownloads = sqliteTable(
  "report_downloads",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    slug: text("slug").notNull(),
    reportSlug: text("report_slug").notNull(),
    title: text("title").notNull(),
    description: text("description"),
    category: text("category").notNull(),
    fiscalYearStart: integer("fiscal_year_start"),
    fiscalYearEnd: integer("fiscal_year_end"),
    originalFilename: text("original_filename").notNull(),
    objectKey: text("object_key").notNull(),
    contentType: text("content_type").notNull(),
    byteSize: integer("byte_size").notNull(),
    sha256: text("sha256").notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    sourceName: text("source_name"),
    sourceUrl: text("source_url"),
    published: integer("published").notNull().default(1),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    slugIdx: uniqueIndex("idx_report_downloads_slug").on(table.slug),
    objectKeyIdx: uniqueIndex("idx_report_downloads_object_key").on(table.objectKey),
    reportIdx: index("idx_report_downloads_report").on(
      table.reportSlug,
      table.published,
      table.sortOrder,
    ),
  }),
);

export const adminMagicLinks = sqliteTable("admin_magic_links", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull(),
  tokenHash: text("token_hash").notNull().unique(),
  expiresAt: text("expires_at").notNull(),
  usedAt: text("used_at"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const adminSessions = sqliteTable("admin_sessions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull(),
  tokenHash: text("token_hash").notNull().unique(),
  expiresAt: text("expires_at").notNull(),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
