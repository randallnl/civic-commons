import { z } from "zod";

const emptyToUndefined = (value) => (value === "" ? undefined : value);
const stringish = z.preprocess(
  (value) => {
    if (value === null || value === undefined) return "";
    return String(value);
  },
  z.string(),
);
const optionalStringish = z.preprocess(emptyToUndefined, stringish.optional());
const numberish = z.preprocess(
  (value) => {
    if (value === "" || value === null || value === undefined) return undefined;
    const number = Number(value);
    return Number.isFinite(number) ? number : value;
  },
  z.number().optional(),
);
const relationList = z.array(z.unknown()).default([]);
const optionalLegislatorIdentifier = z.preprocess(
  (value) => (value === null ? undefined : value),
  z.union([z.string(), z.number()]).optional(),
);

export const CandidateSchema = z
  .object({
    filerEntityNumber: optionalStringish,
    filer_entity_number: optionalStringish,
    personId: numberish,
    person_id: numberish,
    candidateFirstName: optionalStringish,
    candidate_first_name: optionalStringish,
    candidateLastName: optionalStringish,
    candidate_last_name: optionalStringish,
    name: optionalStringish,
    nameAliases: optionalStringish,
    name_aliases: optionalStringish,
    profileBio: optionalStringish,
    profile_bio: optionalStringish,
    profileBioSourceUrl: optionalStringish,
    profile_bio_source_url: optionalStringish,
    officeType: optionalStringish,
    office_type: optionalStringish,
    office: optionalStringish,
    county: optionalStringish,
    district: optionalStringish,
    politicalParty: optionalStringish,
    political_party: optionalStringish,
    electionYear: numberish,
    election_year: numberish,
    electionCycle: optionalStringish,
    election_cycle: optionalStringish,
    candidateWebsite: optionalStringish,
    candidate_website: optionalStringish,
    candidateEmail: optionalStringish,
    candidate_email: optionalStringish,
    ballotpediaUrl: optionalStringish,
    ballotpedia_url: optionalStringish,
    citizensCountUrl: optionalStringish,
    citizens_count_url: optionalStringish,
    stateHouseProfileUrl: optionalStringish,
    state_house_profile_url: optionalStringish,
    substackUrl: optionalStringish,
    substack_url: optionalStringish,
    instagramUrl: optionalStringish,
    instagram_url: optionalStringish,
    facebookUrl: optionalStringish,
    facebook_url: optionalStringish,
    tiktokUrl: optionalStringish,
    tiktok_url: optionalStringish,
    xUrl: optionalStringish,
    x_url: optionalStringish,
    blueskyUrl: optionalStringish,
    bluesky_url: optionalStringish,
    photoUrl: optionalStringish,
    photo_url: optionalStringish,
    slug: optionalStringish,
    isFreeStateAligned2026: z.unknown().optional(),
    is_free_state_aligned_2026: z.unknown().optional(),
    isTpActionAligned2026: z.unknown().optional(),
    is_tpaction_aligned_2026: z.unknown().optional(),
    isFreeStater: z.unknown().optional(),
    is_free_stater: z.unknown().optional(),
    candidateRoles: z.array(z.unknown()).optional(),
  })
  .passthrough();

export const RepresentativeSchema = z
  .object({
    id: optionalLegislatorIdentifier,
    personid: optionalLegislatorIdentifier,
    employeeno: optionalLegislatorIdentifier,
    name: optionalStringish,
    nameAliases: optionalStringish,
    name_aliases: optionalStringish,
    firstname: optionalStringish,
    lastname: optionalStringish,
    chamber: optionalStringish,
    body: optionalStringish,
    party: optionalStringish,
    district: optionalStringish,
    raw_district: optionalStringish,
    county: optionalStringish,
    countycode: optionalStringish,
    location_text: optionalStringish,
    email: optionalStringish,
    websiteUrl: optionalStringish,
    website_url: optionalStringish,
    ballotpediaUrl: optionalStringish,
    ballotpedia_url: optionalStringish,
    citizensCountUrl: optionalStringish,
    citizens_count_url: optionalStringish,
    stateHouseProfileUrl: optionalStringish,
    state_house_profile_url: optionalStringish,
    substackUrl: optionalStringish,
    substack_url: optionalStringish,
    instagramUrl: optionalStringish,
    instagram_url: optionalStringish,
    facebookUrl: optionalStringish,
    facebook_url: optionalStringish,
    tiktokUrl: optionalStringish,
    tiktok_url: optionalStringish,
    xUrl: optionalStringish,
    x_url: optionalStringish,
    blueskyUrl: optionalStringish,
    bluesky_url: optionalStringish,
    photo: optionalStringish,
    isFreeStateAligned2026: z.unknown().optional(),
    is_free_state_aligned_2026: z.unknown().optional(),
    isTpActionAligned2026: z.unknown().optional(),
    is_tpaction_aligned_2026: z.unknown().optional(),
    isFreeStater: z.unknown().optional(),
    is_free_stater: z.unknown().optional(),
    showAlignmentRating: z.unknown().optional(),
    show_alignment_rating: z.unknown().optional(),
    alignmentPercent: numberish,
    alignment_percent: numberish,
    onlineTestimonyAlignmentPct: numberish,
    online_testimony_alignment_pct: numberish,
    onlineTestimonyGrade: optionalStringish,
    online_testimony_grade: optionalStringish,
    onlineTestimonyScoredVotes: numberish,
    online_testimony_scored_votes: numberish,
    onlineTestimonyAlignedVotes: numberish,
    online_testimony_aligned_votes: numberish,
    onlineTestimonyPartialVotes: numberish,
    online_testimony_partial_votes: numberish,
    gradeUpdatedAt: optionalStringish,
    grade_updated_at: optionalStringish,
    voteHistory: z.array(z.unknown()).default([]),
  })
  .passthrough();

export const ArticleSchema = z
  .object({
    article_id: optionalStringish,
    articleId: optionalStringish,
    url: optionalStringish,
    title: optionalStringish,
    summary: optionalStringish,
    publisher: optionalStringish,
    source: optionalStringish,
    publication: optionalStringish,
    domain: optionalStringish,
    resource_type: optionalStringish,
    resourceType: optionalStringish,
    towns: relationList,
    bills: relationList,
    legislators: relationList,
    candidates: relationList,
    issueAreas: relationList,
    impactTypes: relationList,
    preview: z.unknown().optional(),
  })
  .passthrough();

export const SuggestUpdateSchema = z.object({
  pageUrl: stringish.optional().default(""),
  submitterEmail: stringish.pipe(z.string().email("Enter a valid email address.")),
  suggestion: stringish.pipe(z.string().min(1, "Suggested update is required.")),
  otherInfo: stringish.optional().default(""),
});

export function parseCandidate(value) {
  return parseWithFallback(CandidateSchema, value, {});
}

export function parseRepresentative(value) {
  return parseWithFallback(RepresentativeSchema, value, {});
}

export function parseArticle(value) {
  return parseWithFallback(ArticleSchema, value, {});
}

export function parseList(values, parseItem) {
  return (Array.isArray(values) ? values : [])
    .map((value) => parseItem(value))
    .filter(Boolean);
}

function parseWithFallback(schema, value, fallback) {
  const parsed = schema.safeParse(value);
  return parsed.success ? parsed.data : schema.parse(fallback);
}
