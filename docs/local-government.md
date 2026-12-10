# Local government: Phases 1 and 2

## Town community integration

The public Londonderry accountability space lives at
`/communities/towns/Londonderry#local-government`, within the existing town profile.
The page retains state representation, districts, coverage, and community updates.
Local officials and candidacies reuse the existing directory service and person
profiles; historical roles are collapsed until requested. Published meeting records
live at `/communities/towns/Londonderry/decisions` and `/decisions/:id` beneath it.
The former `/local/londonderry-nh` routes permanently redirect, preserving filters
and decision IDs. Volunteer and review URLs and permissions are unchanged.

Town pages look up `local_communities` by the recorded NH town name. Registering a
new town and its governing bodies enables the same embedded directory without
creating another public town profile. Local IDs/slugs remain the stable foreign
keys for roles and review history; no migration or data copy is required. The
volunteer workflows remain scoped to the Londonderry pilot.

Local government uses the existing `d1_people.id` identity. A person can have
state legislative roles, state candidacies, local office roles, and local
candidacies simultaneously. Adding a local role neither creates a person nor
changes state identifiers, state election flags, or the person's profile slug.

Phase 1 supplies the schema, validated persistence service, and authenticated
administrative API. Phase 2 adds the public directory, canonical local profiles,
search integration, and person-first administrative intake. Volunteer revision
review and meeting decisions remain later phases.

## Migration and seed

Production release: migration 0048 was applied to `nhdb` on November 30, 2026,
and Phase 1 was deployed as Worker version
`1c6c6a32-da61-471e-aa92-e201b0126c99` on both production domains. The eight local
tables and institutional seed records were verified; existing people and state
role counts were unchanged. See
`output/deployments/local-government-phase1-2026-11-30.json` for the release
receipt and live checks. Do not reapply the migration to that database.

Apply `migrations/0048_local_government_roles.sql` once through the project's D1
deployment workflow for any other database before using the new API. It depends on the existing
canonical people and state role tables from migration 0003. The migration is
additive; it does not rebuild or rewrite those tables. It is not a repeatable
seed script. Do not reapply it after it has succeeded.

The migration seeds these institutions, with their official website sources:

- Community: `londonderry-nh` (Londonderry, Rockingham County, NH).
- Governing body: `town-council`, municipal jurisdiction.
- Governing body: `school-board`, school-district jurisdiction.
- Offices: Town Councilor and School Board Member.

Migration 0048 seeds institutions only. Migration 0050 adds the verified pilot
people and roles described below. Look up existing canonical people before
creating any new people during intake.
Never match a person solely by name or use a state legislator ID in place of
the canonical `d1_people.id`.

## Records

| Table | Purpose |
| --- | --- |
| `local_communities` | Community identity and source |
| `local_governing_bodies` | Council, board, or other governing body within a community |
| `local_offices` | Position held or sought; independent of the person |
| `local_elections` | A dated election for a governing body |
| `local_election_contests` | Office, available seats, and full or unexpired term being contested |
| `d1_person_local_office_roles` | Person's office, actual service, term, status, entry method, and source |
| `d1_person_local_candidate_roles` | Person's candidacy in a specific contest, status, votes, and source |
| `local_office_vacancies` | Sourced periods of vacancy for an office, without placeholder people |

Town and school elections remain distinct records even when they occur on the
same day. A contest must reference an election and office belonging to the same
governing body; composite foreign keys enforce this in imports as well as API
writes. Full-term and unexpired-term contests for one office have distinct slugs
within the same election. `seatsAvailable` can exceed one.

An office role records:

- `status`: `upcoming`, `current`, or `former`.
- `entryMethod`: `elected` or `appointed`. An elected office can temporarily
  have an appointed occupant.
- `termKind`: `full` or `unexpired`.
- `termStart` and `termEnd`: scheduled term dates, nullable when not established.
- `serviceStart` and `serviceEnd`: actual service dates. Former service requires
  an end date; current and upcoming service have no actual end date yet.
- Optional `seatLabel`: use only when the source identifies a seat; do not invent
  numbered seats for an at-large contest.

Dates use `YYYY-MM-DD`. Do not invent exact dates from a year-only source. A
scheduled term end is distinct from an early resignation or a holdover's actual
service end. Status is explicitly recorded from sources, not automatically
changed by a clock. Keeping statuses current belongs to the maintenance workflow.

Candidacy statuses are `announced`, `filed`, `withdrawn`, `disqualified`,
`elected`, and `not_elected`. Winning does not automatically start an office role.
`votesReceived: null` means unknown; zero is a recorded zero. No state filer ID
is needed. One person has at most one candidacy per contest, and can retain
candidacies across multiple elections.

Vacancies have a positive `positionsVacant` count, a start date, and an optional
end date. Missing roster information does not establish a vacancy. Recording an
appointment and closing a vacancy are explicit, separate administrative updates
in Phase 1; no automatic connection is inferred.

Every record requires an HTTP(S) `sourceUrl`; `sourceNote` can identify a page,
timestamp, or explain the evidence. Database constraints protect relationships,
date ordering, statuses, duplicate roles, and positive seat counts. The API also
validates source URLs, text lengths, and exact calendar dates.

## Administrative API

`/api/admin/local-government` uses the existing authenticated source-data
permission (`super_admin`) and the existing administrative audit middleware.
This is an infrastructure API; it does not grant volunteers publication rights.
Responses are not cached. All writes require JSON and reject cross-origin browser
requests. Request bodies are limited to 16 KB.

### Read

- `GET ?entityType=community`
- `GET ?entityType=governing-body&community=londonderry-nh`
- `GET ?entityType=office&community=londonderry-nh`
- `GET ?entityType=contest&community=londonderry-nh&limit=100&offset=0`
- `GET ?personId=123` returns that existing person's canonical ID and slug, plus
  `stateElectedRoles`, `stateCandidateRoles`, `localOfficeRoles`, and
  `localCandidateRoles`. Local roles include community, body, and office context.

List requests support all record types below, default to Londonderry, and accept
limits of 1–200 and nonnegative offsets. A person lookup includes historical as
well as current roles; consumers must choose which statuses to present.

### Create or update

`POST` accepts a flat JSON object with `entityType` and the record fields.
Omit `id` to create; include it to replace a record's editable fields. Unknown
fields are rejected, including the read-only `createdAt` and `updatedAt` fields
returned by reads. Updates require the full record, not a partial patch; omitted
optional fields reset to null. Creates return 201; updates return 200; duplicate
records return 409; missing update targets return 404.

Supported types: `community`, `governing-body`, `office`, `election`, `contest`,
`office-role`, `candidate-role`, and `vacancy`. See
`src/lib/localGovernmentValidation.js` for the complete input schemas.

Illustrative office assignment (IDs and dates must be replaced with verified
records; this is not an actual Londonderry officeholder):

```json
{
  "entityType": "office-role",
  "personId": 123,
  "officeId": 1,
  "status": "current",
  "entryMethod": "appointed",
  "termKind": "unexpired",
  "termStart": "2026-03-16",
  "termEnd": "2029-03-15",
  "serviceStart": "2026-06-01",
  "sourceUrl": "https://example.org/appointment-minutes",
  "sourceNote": "Appointment decision, page 4"
}
```

The same person's candidacy, after creating its election and contest:

```json
{
  "entityType": "candidate-role",
  "personId": 123,
  "contestId": 7,
  "status": "filed",
  "sourceUrl": "https://example.org/candidate-filings"
}
```

There is no destructive delete API. End service, withdraw candidacies, and close
vacancies while preserving history. Later volunteer work will add revision
review and optimistic concurrency; this administrative API currently uses full
replacement updates.

## Identity consolidation and verification

The existing state candidate-to-legislator identity merge now transfers local
roles in the same transaction as its state role and article-link changes. If
both identities contain the same local candidacy or conflicting office roles,
the merge fails and rolls back rather than discarding either source. Reconcile
those conflicting records before retrying. State merges still work before the
local migration is installed.

`tests/localGovernment.test.js` runs the migration against SQLite with foreign
keys enabled and exercises the real service and HTTP handlers. It covers shared
identity, state-data preservation, local-only candidacies, simultaneous roles,
multiple-seat contests, appointments, partial terms, vacancies, invalid input,
cross-body contests, permissions, and transactional merge rollback.

Run the repository checks with `npm test` and `npm run build`.


## Phase 2: directory and intake

Public directory: `/local/londonderry-nh`. It groups the Town Council and School
Board, with filters for name/office, governing body, current/incoming officials,
upcoming candidates, and history. Past elections never appear as upcoming
candidacies even when their result has not yet been entered. Withdrawn and
disqualified candidacies remain in history. Source links and the date a role was
verified accompany every seeded role. Verification dates are explicit editorial
metadata and do not refresh when a resident visits the page.

Local profiles use the same `/people/{slug}` URLs as state profiles. Local-only
profiles display biographies, public contacts, offices, and candidacies. Shared
profiles retain their existing state presentation and add local role sections.
Site search merges local and state results by canonical slug; directory links
are also available from Explore, Communities, and Legislators.

### Initial coverage and identity review

Official rosters and the March 10, 2026 official election results supply:

- Five current Town Council members and five current School Board members.
- Four Town Council candidacies and three School Board candidacies from 2026,
  including recorded vote totals and two seats in each contest.
- Thirteen people total: nine new profiles and four existing profiles reused
  (Ron Dunn, Kristine Perez, Ted Combes, Shawn Faber).

The identity review checked production names, aliases, and available state
records against the Londonderry sources. Existing profiles' biographies, contact
information, identifiers, and slugs are preserved by the seed. Initial biographies
for new people are brief descriptions supported by the official sources. No
upcoming candidates have been verified for this release. Unknown service starts
are null; term-ending months are stored as `YYYY-MM` without inventing a day.

Evidence is recorded in `output/research/londonderry-phase2-sources.json`.
`scripts/build_londonderry_directory_seed.mjs` generates the reviewed seed and
contains the four canonical identity mappings. Seed assertions reject conflicting
names/IDs instead of silently attaching a role to an unexpected profile.

### Maintaining the directory

Sign in as an administrator and open `/admin/local-government`.

1. Search the person's full name across all canonical profiles. Select an
   existing match whenever it is the same person.
2. If no suitable person exists, choose Create a new person. The server checks
   again before insertion. Possible matches require an explanation of why the
   new record represents a different individual.
3. Save sourced profile information and its verification date. A biography also
   requires its own supporting source. Existing profile fields are prefilled.
4. Assign an officeholder or candidate role. Each has its own status, source,
   and verification date. A candidate requires an election contest; the
   expandable election/contest forms create missing contests, including
   multi-seat and unexpired-term contests.
5. Use the existing role buttons to update a record, or Start a new role to add
   another. Current officeholding and candidacy can coexist.

Writes retain existing `super_admin` source-data permissions and audit logging.
This release does not widen volunteer publishing access. Residents and volunteers
can use the existing Suggest an update flow; a dedicated submission/review
workflow remains a later phase. Updates currently replace editable fields, so
concurrent editing should be coordinated until revision review is added.

The API adds `GET ?peopleQuery=Full%20Name` and `POST` with `entityType: person`.
Person writes use `personId` for updates (not a role ID), require `sourceUrl` and
`verifiedOn`, and preserve IDs, canonical slugs, and state roles. Creation also
requires `searchedName`, with `distinctPersonReason` when matches exist.

### Phase 2 migrations and release

Apply `0049_local_directory_metadata.sql` once after 0048. It adds profile/role
verification metadata and rebuilds office roles to allow unknown service starts
and month-only term ends, preserving all existing IDs, sources, and dates.
Then apply `0050_londonderry_directory_seed.sql`. The seed is repeatable but does
not overwrite subsequently maintained records. Do not rerun 0049 after success.
Use the existing individual-file D1 deployment workflow; do not replay earlier
migrations through the shared migration ledger.

`tests/localDirectory.test.js` covers identity reuse, repeatable seeding,
preservation during migration, partial dates, upcoming/history classification,
combined search, duplicate prevention, sourced profile edits, and stable
verification dates. The release receipt records production migration, deployment,
and live smoke-check results.

Production release: migrations 0049 and 0050 were applied on November 30, 2026.
Worker version `b45e01ff-ea5a-4bed-abb3-c580681629c5` serves both production
domains. All 102 tests, the production build, and 23 live checks passed. See
`output/deployments/local-government-phase2-2026-11-30.json` for the receipt.

## Volunteer submissions and review

Migration `0051_local_change_review.sql` adds private proposals and review history.
The volunteer workspace is `/volunteer/local-government`; administrators review
at `/admin/local-changes`. Both links are available from the admin navigation,
and local public profiles and the directory link to the submission workspace.

### Volunteer flow

1. Sign in using an approved volunteer account and search for the existing person.
   Search includes canonical state profiles, so local updates reuse their identity.
2. Choose Profile information, an existing office/candidacy, or Add a role.
   Published fields are prefilled. Unknown dates can stay blank; month-only term
   ends are supported. New candidacies use existing election contests.
3. Add the supporting source, date checked, and a brief explanation. Choose
   Review your changes to see the differences, then Submit for review.
4. Use My submissions to track the result. A returned submission shows feedback
   and a Revise and resubmit link. The revision retains the proposal, loads the
   latest published baseline, and links to the original submission. Pending
   submissions can be withdrawn by their author.

This release proposes changes to existing people and adds/updates local roles.
Administrators still create missing people, governing bodies, elections, and
contests using the Phase 2 intake page. There is no automatic email notification;
status and feedback are available in the workspace.

### Reviewer flow and permissions

Existing `volunteer`, `profile_reviewer`, and `super_admin` accounts can submit.
Only `super_admin` can see the full queue, approve, request changes, or reject.
Authors can see only their own submissions and cannot approve themselves.
Request changes and Reject require a short explanation. Disabled, rejected, or
pending reviewer accounts cannot continue using an old signed-in session.

The review page shows the proposed fields beside their original values, source
links, and the volunteer's explanation. Approve and publish updates the canonical
person or role and records the reviewer in the same transaction. Sources and
verification dates become public only with the approved edit. Existing state
roles, profile IDs, and canonical URLs are preserved. Shared local/state profiles
read reviewed canonical profile fields directly so cached source values cannot
resurface a deliberately removed contact or biography.

Legacy direct profile edits, photo assignments, and legacy profile-update
approvals also require an administrator when targeting a person with local
roles. Other state-only profile workflows retain their existing permissions.
The local administrative source-data API remains administrator-only.

### Storage, conflicts, and audit

`local_change_submissions` stores the original field snapshot, complete proposed
fields, canonical person/role IDs, submitter, source-containing proposal, note,
status, and optional parent submission. Proposals are immutable. A revision is a
new linked submission; only one revision may follow each returned submission.
A request UUID prevents retries from creating duplicate submissions.

`local_change_reviews` stores one terminal decision per submission, reviewer,
feedback, and timestamp. The service uses a D1 batch with a CHECK-constrained
assertion before any publication. If the submission was already handled, the
published baseline changed, or an inserted role violates a duplicate/FK
constraint, the entire batch rolls back. The pending proposal is retained.
A second check at publication protects against changes after the initial read.
Reviewers request a revised submission when information is stale; they cannot
silently overwrite a more recent edit.

Identity consolidation transfers submission history to the surviving person.
Moved role proposals require revision before approval. Public directory, search,
and profile queries read only published tables, never the submission queue.
The `/api/admin/local-changes` endpoint derives identity from the session, bounds
JSON requests to 32 KB, rejects cross-origin writes, and uses the existing admin
audit middleware. Private responses are `no-store`.

`tests/localChangeReview.test.js` exercises real SQLite transactions: publication
isolation, role creation, state/identity preservation, access/ownership controls,
self-review prevention, conflict and duplicate rollback, revisions, withdrawal,
retry handling, legacy publishing protection, and identity-merge conflicts.
Browser QA uses separate volunteer/administrator sessions in the isolated local
preview database; no test proposals or test people are inserted in production.

Volunteer workflow production release: migration 0051 was applied November 30,
2026. Worker version `9d93c935-c348-4c4e-abd4-93aabacb92ee` serves both
domains. Validation: 114 tests, production build, complete isolated browser
submission/revision/approval flow, and 31 live checks passed. Receipt:
`output/deployments/local-government-volunteer-workflow-2026-11-30.json`.

## Meeting decision workflow (0052)

Approved volunteers use `/volunteer/meeting-decisions` to record one decision at
one meeting. The form asks for the governing body, date, meeting name, agenda
item/motion, short title, factual description, outcome, and an official source.
A source type, URL, page/section/timestamp, and source-check date are required.
Draft minutes are explicitly labeled. Vote method, totals, and named votes are
optional. Empty totals remain unknown, distinct from zero; unanimous totals never
create individual votes. Absence, recusal, abstention, and an unrecorded vote are
separate values. Named votes reference existing canonical people with a local
office role whose known service dates do not contradict the meeting date.

Volunteers preview their entry before submitting, see statuses under My
submissions, withdraw pending entries, and revise entries returned with feedback.
The form checks for published records on the selected meeting date. A unique
body/date/normalized meeting name/normalized agenda-item key prevents exact
duplicate publication; separate motions under one agenda item need distinct
motion numbers. This does not automatically detect differently worded duplicates,
so reviewers should also inspect existing meeting records.

Administrators review at `/admin/meeting-decisions`. Approval, request changes,
and rejection use the same roles and feedback pattern as profile submissions.
Self-approval is blocked. Returned/rejected entries require feedback. Corrections
retain the original published URL and show the pre-submission record, proposal,
and current record when it has changed. A version guard rejects stale corrections
both before and inside the publication transaction. Reviewer identity, timestamp,
feedback, source-containing proposal, and original snapshot remain in the private
review history. No email notifications are sent by this workflow.

Public pages are `/local/londonderry-nh/decisions` and
`/local/londonderry-nh/decisions/:id`, linked from the directory. Search, governing
body, meeting date, and person filters query published data only. The list is
ordered by most recently recorded entry, with meeting dates shown separately.
Named votes link to canonical person profiles; profiles show their latest five
recorded meeting votes and a link to the full list. A correction goes through the
same review process. The collection is explicitly a partial archive.

Migration `0052_local_meeting_decisions.sql` adds four tables:
`local_meeting_decisions`, `local_decision_votes`, `local_decision_submissions`,
and `local_decision_reviews`. The submission queue is separate from the existing
person-bound queue, with navigation between both workflows. Published records and
votes change only inside an approval batch; failed duplicate, stale-version, or
foreign-key checks roll back the entire review. Request UUIDs make retries
idempotent. Private HTTP responses are `no-store`, payloads are limited to 32 KB,
actor identity comes from the session, and writes use existing admin auditing.
Canonical identity consolidation moves public named votes and increments decision
versions to invalidate open corrections. A duplicate vote collision aborts the
merge rather than dropping evidence.

Validation covers source/date/voter validation, private submission visibility,
review authorization, self-approval, unknown votes, duplicate rollback, stable
correction IDs, stale updates including a transaction-time race, revisions,
withdrawal, idempotency, identity merges, and HTTP request protections. Browser
QA used isolated volunteer and administrator sessions for submit → return →
revise → approve, with linked named votes and sources verified publicly in the
local preview. Additional HTTP checks verified correction publication and removal
of a named vote without exposing private notes. No test decisions were submitted
to production.

Meeting workflow production release: migration 0052 was applied November 30,
2026. Worker version `287694b8-8c6b-4d06-9363-844dbbc61b6f`
serves both domains. Validation: 126 tests, production build, isolated browser
workflow, 13 local HTTP integration checks, and 51 live checks passed.
Receipt: `output/deployments/londonderry-meeting-decisions-2026-11-30.json`.

## Phase 3: volunteer maintenance workspace (0053)

`/volunteer/local-government` is the maintenance home. Approved volunteers see
Available tasks and My work. Administrators also see Needs review and Help
requests. `/volunteer/sign-in` uses the existing approved-account magic-link
flow but returns directly to My work; administrator sign-in retains its existing
return destination. This release does not create accounts, expand publication
permissions, or send notification emails. Help replies and publication
confirmations are delivered in the workspace.

Available tasks are generated from Londonderry's existing canonical profiles,
officeholder roles, and candidacies. A claim reserves a specific person/task/role
combination. A database unique index prevents competing active claims, and pending
legacy submissions also reserve their target. Tasks published in the last 30 days
are omitted from the available pool; explicit corrections remain possible through
the existing update form. Missing people or election contests still require the
existing administrative intake. New role intake remains available through the
workspace's “another correction or add a role” link.

Each claim owns a private saved draft, original published snapshot, reviewer note,
version, and latest submission link. Save draft accepts incomplete information;
preview and submission enforce the existing full source/field validation. Saving
is explicit, with an unsaved-change indicator and a navigation warning. Draft
versions prevent an older tab from overwriting a newer save. Returning a task to
the available pool preserves its draft and help history privately; resuming
requires that nobody else currently owns the target. Claims do not silently
expire or transfer ownership.

The task page provides the current source links, relevant fields, saved status,
review feedback, and a private help conversation. Preview public page saves and
validates the draft, then renders the proposed profile information and local roles
in an authenticated, no-store frame. It uses the public local profile summary and
role-card components, including separate upcoming and historical candidacies.
State legislative sections are outside this local-maintenance preview. Preview
URLs require the owner or administrator and the exact saved draft version.

Submission and task-state changes are atomic through database triggers. Task
ownership, version, person/role identity, baseline, and revision parent are checked
inside insertion. Review transitions update the same task: approval marks it
Published, requested corrections return it to In progress with feedback,
withdrawal restores editing, and rejection closes the work attempt. My work shows
an explicit “Your update is now live” confirmation and a link to the published
profile. Existing public records remain untouched until approval. If the published
record changes, the volunteer compares the differences and explicitly updates the
baseline while retaining their proposed fields.

Help requests allow one unanswered question per task. Only the owner can ask;
only an administrator can answer. Questions, replies, authors, and timestamps
remain in the task history and never appear on public pages. Reviewers work at
workspace URLs; legacy `/admin/local-changes/:id` links continue to function.
Canonical identity merges transfer tasks and help history and invalidate draft
versions. Conflicting active claims stop the merge rather than dropping work.

Migration `0053_volunteer_workspace.sql` adds `local_volunteer_tasks` and
`local_task_help`, nullable task/version references on `local_change_submissions`,
and transactional task-state guards. The migration does not modify existing
profiles, roles, submissions, or meeting decisions. API mutations use the existing
authenticated and audited `/api/admin/local-tasks` backend; volunteers do not need
the administrative UI. Requests are same-origin checked, limited to 32 KB, and
private responses are no-store.

Validation: 138 automated tests cover permissions, competing claims, private and
incomplete drafts, version conflicts, release/resume, atomic submission and review,
legacy claim bypass attempts, source validation, stale baseline comparison, help
ownership/replies, identity consolidation, and HTTP protections. Browser QA used
isolated volunteer and administrator accounts for claim → save → leave/resume →
help/reply → preview → submit → request corrections → revise → publish, ending at
the volunteer's publication confirmation. Nineteen additional local HTTP checks
covered private-route access, office/candidacy previews, unchanged public records,
release/resume, and both successful sign-in return destinations. No test tasks,
drafts, or help messages were created in production. Actual volunteer usability
feedback remains a pilot follow-up rather than an automated-test claim.

Production release on November 30, 2026: migration 0053 applied successfully;
Worker version `a7c34c5e-cd79-4a62-ac44-f816110f60ef` deployed to both domains.
All 51 live checks passed, including the existing directory, canonical profiles,
search, private workspace routes, and sign-in destinations. Production profile
and role counts are unchanged, no test tasks were created, and the three existing
meeting decisions remain pending review. Release metadata and check results are
in `output/deployments/volunteer-maintenance-workspace-2026-11-30.json`.

## Shared public profile presentation

Local-only people use the same `PersonProfileHero`, `ProfileResourceLinks`,
portrait fallback, and `personProfile.css` presentation as the existing state
profiles. The canonical `/people/:slug` route still resolves each person; its
local renderer supplies local role details to the shared presentation. People
with state and local roles retain the existing state profile and local role
sections. No separate person identity, database, account system, or deployment
was introduced. Local jurisdiction, election, and role tables extend the existing
person-role model through `d1_people.id`.

Local profile headers distinguish current officials, incoming officials, upcoming
candidates, and historical records. They show recorded party affiliation only
when available. Profile source verification and role source verification remain
separate. The private volunteer preview uses these same profile and role-section
components, with proposed values overlaid on the published record. State-specific
legislative and campaign sections remain conditional on the person's state roles.

`PersonGovernmentRoles` is shared by state profiles, local profiles, and volunteer
previews. It reads all four role collections for the same canonical person:
state legislative service, state candidacy history, local offices, and local
candidacies. State session activity is labeled for the recorded session rather
than inferring an exact term or present officeholding. The local renderer also
retains state-role history when the legacy state API cannot render a profile.

## Unified people directory and search

`/people` and the People section of `/search` use `getPeopleDirectory` against
canonical `d1_people` records and all four role tables. State and local identities
are counted and paginated once, while each result retains all of that person's
role labels and canonical profile link. The main navigation names this directory
“People.” Existing `name`, `body`, `town`, `county`, and sort URL parameters remain
supported.

The shared filters are government level (state/local), role (official/candidate),
and time (current/upcoming or past). All filters must match the same role record;
a local official with only a state candidacy cannot match Local + Candidates.
The default includes current and past records so historical candidates remain
findable. Local candidacies count as upcoming only when announced/filed and their
election has not passed. State candidacy visibility uses the existing 2026 flags
and active status. Legislative current status uses the canonical current flag and
the person's latest recorded session. State-only records and local-only records
both remain valid.

The directory uses bounded server-side pages of 24 people and explicit GET forms,
so filters, counts, sort order, and navigation work without JavaScript. Name/alias,
office, town, and body searches use parameterized literal matching. Exact and
prefix name matches come first in name-sorted search results. Search filters affect
only the People category; community, bill, and article searches remain intact.
Broader people searches link to the full directory with the selected filters.

Cards reuse `RepresentativeCard`. Current state legislators retain their vote
previews and alignment display, while local-only or historical records show their
actual roles without a legislative rating or an empty state vote panel. The page
hydrates legislative previews only for the current page rather than loading every
legislator. No database migration or public-data changes are required.

### Compact profile roles

Profiles and volunteer previews share one Roles card. Current offices, active
candidacies, and incoming offices are separate groups across state and local
government. Each role is collapsed initially, with its office, district or town,
government level, date, and status visible. Expanding reveals sources and the full
record. Past offices and candidacies sit within a collapsed history section.
Completed state election outcomes belong in history even if the underlying
candidate record still has an active status. A legislator's older sessions are
historical, and the canonical current-legislator flag controls current service.
The existing state Roles card retains campaign submission controls, voting
attendance, and detailed election results. No new profiles or data migration are
needed.

### Voting records by office and term

Profiles remain a single page. The legislative voting record groups actual roll
calls by their recorded chamber and biennium, then places current office groups
before a collapsed previous-terms disclosure. Annual coverage stays explicit
(e.g. “2025–2026 term · 2026 votes”). The term label describes the legislative
biennium, not an assertion that the person served for every day of it. NH's
[House session reference](https://gc.nh.gov/house/aboutthehouse/RDSE.pdf) and
[Senate overview](https://gc.nh.gov/senate/about_senate/about.aspx) use these biennia.
Districts come from matching role records; an older vote never inherits the
person's current district. Missing or conflicting context remains unlabeled rather
than guessed. Office disclosures link to their voting records.

The complete voting-record page accepts `term` and `body` parameters and provides
an office/term selector. API filtering happens before the result limit, so a past
term remains reachable even when newer votes fill the initial preview. Its score,
attendance, and votes refer to the selected record. Preview groups can link to
older records even if those votes are beyond the initial profile result limit.

The person-wide legacy alignment cache is reused only when the vote inventory
establishes one chamber and one term. The existing score can span both annual
sessions within that term; it is not presented as a single-session score. Otherwise, a score is
computed from the scoped votes shown and labeled accordingly. Bill testimony is
matched to the vote's session year to avoid mixing reused bill numbers. The
legacy tracker (which has no year field) applies only to the latest recorded
session; older records use their own bill testimony when available.

Published local meeting votes are grouped by governing body and compatible
service dates. Ambiguous overlapping records remain under “Service term not
established.” Month-only term ends retain month precision. Earlier local terms
are collapsed; candidacies do not create voting-record groups. Only published
decisions appear. No data migration or publication of pending decisions is needed.

## Town assignments and sourced updates (0054)

The volunteer entry route and volunteer magic-link return now lead to
`/volunteer/dashboard`. This uses the existing `volunteer_reviewers` registry,
`nhdb_admin_session` cookie, roles, and sign-in endpoints. State profile work,
claimed profile/role tasks, and the existing meeting-decision workflow remain
linked from the same workspace. There is no new account system or person table.

Coordinators use `/volunteer/assignments` to assign approved existing accounts to
a community, then assign existing canonical people as primary or backup coverage.
Only one active primary is allowed per community/person. Searching existing people
also supports state legislators without requiring a local office or duplicate
profile. The dashboard defaults to the volunteer's assigned people, offers the
full town roster, and lists saved work, help replies, and review outcomes. Town
membership grants contribution access to the town roster; primary/backup coverage
organizes responsibility rather than preventing another town volunteer from
helping. Removing town membership disables its person assignments and prevents
further evidence edits without deleting drafts or published records.

`/volunteer/evidence/:id` accepts meeting timestamps/notes, public comments,
articles, and documents. Sources include the original URL, timestamp/page/location,
event/publication date, capture/check date, and optional PNG/JPEG/WebP/PDF files.
Office, term, or election choices come from that same person's existing state and
local roles; uncertain context can remain explicitly unknown. Volunteers record
facts separately from quotations and impact analysis, distinguish statements and
proposals from adopted actions, and optionally tag services and policy actions.
An existing published meeting decision can be linked rather than recreated.
Optional Free State policy themes describe what the cited source documents in
this specific update. Reviewers can return unsupported selections for correction.
Approved themes appear on the update, without changing any person's affiliation
flags or eligibility for the Free State Aligned directory.

Drafts may be incomplete. Saving is explicit and leaving unsaved changes raises a
browser warning. Preview saves the version and renders the shared `EvidenceRecord`
component in an authenticated, version-specific frame. Submission requires the
source, dates, location, and factual account. If the original link is unavailable,
a supporting file and private explanation are required. Help questions and replies
remain with the record and in its revision history. Workspace feedback replaces
email notifications.

Publication uses the existing local-review permission (`super_admin`), prohibits
self-review, and requires a specific explanation when returning or rejecting an
update. Volunteers cannot publish. The current approved JSON snapshot remains
visible during later edits, returned submissions, or rejected corrections.
Optimistic versions prevent stale tabs or competing review actions from replacing
newer work. A retry key makes creation idempotent. Database triggers retain draft,
published snapshot, status, feedback/help, actor, canonical context, and version.
Canonical person merges move assignments and records and invalidate old versions;
assignment collisions fail instead of silently discarding work.

Published records appear on existing person profiles and at
`/people/:slug/updates` and `/communities/towns/:town/updates`, with issue filters,
sources, and office/date context. Lists are paginated by most recently created
record, with event dates shown separately. Private notes, help, contributor email,
and rejected/unpublished versions are never part of public query results.
Policy observations do not set or infer Free State affiliation. Existing
organization-association criteria and flags are unchanged. The issue guide at
`/volunteer/issue-guide` explains how to record context and uncertainty.

### Storage and rollout

Migration `0054_volunteer_town_evidence.sql` adds memberships, person assignments,
evidence, revision history, and file metadata to the existing D1 database. The
registry already used by state volunteers remains authoritative. No volunteers,
assignments, people, or sourced claims are seeded by this migration.

The `volunteer_evidence` binding must use a **private** R2 bucket named
`nhdb-volunteer-evidence`, with no public domain or public development URL. Existing
photo and organization buckets are public and must not be reused for evidence.
The authenticated upload endpoint bounds bytes to 5 MB, verifies supported file
signatures, uses immutable random keys, and stores a SHA-256 checksum. Up to five
files may be selected per revision; at most 20 retained uploads are allowed per
record. Downloads are served as attachments, never cached publicly, and check
whether the exact file is in the currently published snapshot. Unapproved files
are available only to the author with contribution access or an authorized
reviewer. No public bucket URL is returned. Historical files are retained for
review history; there is no automatic deletion or antivirus scanning in this pilot.

Before release, provision the private bucket, apply migration 0054 to the intended
D1 database, then deploy the Worker with the binding. Do not apply all outstanding
migrations blindly; unrelated work may be present in the shared checkout. Create
actual town/person assignments using approved existing accounts after deployment.
The implementation also enables `nodejs_compat` for the concurrently added source
collector's Node stream dependency with the existing compatibility date.

Service tests cover shared permissions, disabled accounts, assignment uniqueness,
state-only people, private drafts/files, idempotent creation, stale-version
conflicts, independent review, preserved publication during correction, help and
revision history, source validation, identity merges, and HTTP request limits.

Validation for this implementation: 192 service tests and the production build
passed. Nineteen isolated browser checks covered assignment → draft → help/reply
→ screenshot → public-component preview → submit → return → revise → publish,
including publication on the shared person/community pages, private-note exclusion,
attachment access before/after approval, preserved published corrections, and a
390-pixel mobile dashboard without horizontal overflow. No test data was created
in production. Migration 0054 and its private R2 bucket were rolled out on December 1, 2026.

Production rollout on December 1, 2026: migrations 0054 and 0055 applied; private
`nhdb-volunteer-evidence` bucket created with its public development URL disabled
and no custom domains. Worker version `5cbe9787-c4b4-4cd4-be86-4d8730869a52`
serves both domains. All 52 live route/asset/access checks passed. Production
retains 1,390 people and three pending meeting decisions; no test evidence or
volunteer assignments were inserted. The broad all-changes Git commit remains
pending explicit approval after automatic review rejected its artifact scope.
Release details and the reviewed file inventory are recorded in
`output/deployments/all-changes-release-inventory-2026-12-01.json`.

## Source feed → existing evidence drafts (0056)

Source-feed cards now offer **Create update**. The authenticated handoff page at
`/volunteer/source-feed/:id` uses existing town membership and puts assigned people
first. Volunteers choose an existing person, then continue in the same evidence
editor, preview, help, submission, and independent-review workflow. State roles
remain available on the same profile. People who have no town assignment see an
explanation and a link to their existing state workspace.

The draft copies the source URL and title, a suggested media type, and a valid
past publication date when available. Missing, malformed, or future dates remain
empty. The factual account, quotation, role, action status, and policy topics are
not inferred from a collected excerpt or keyword flag. Volunteers establish those
fields and review the source themselves. No affiliation fields are modified.

Migration `0056_source_evidence_handoff.sql` extends `volunteer_evidence` with a
nullable source-item reference and private original-source snapshot. A unique
index prevents a volunteer from creating multiple records for the same source,
person, and town, including simultaneous clicks. Opening it again resumes the
saved record without overwriting edits or changing its review status. Different
people can have separate sourced observations. Existing blank-draft creation is
retained. Identity merges that would collide roll back rather than discard work.

A database trigger keeps the original source snapshot immutable when the feed
changes. Authors and reviewers can inspect it alongside the submitted update;
public queries and previews contain only the ordinary reviewed evidence fields.
The source's unreviewed excerpt is not copied into the public factual account.
These are conveniences for starting and resuming work, not general duplicate
matching across contributors or differently worded source records.

Apply migration 0056 after 0054 and 0055 before deploying this increment. No new
account system, review queue, file bucket, or publication mechanism is introduced.
The broader four-increment foundation is already live; remaining editorial work
includes reviewing the initial topic guide. Manual cross-submission duplicate
linking is covered by the reviewer increment below (0058).

Validation: all 200 automated tests and the production build pass. Fifteen browser
checks exercised the source-feed link, assigned-person selection, phone layout,
source prefill, saved-draft resumption, private source-reference access, preview,
independent review, and publication using the isolated local database. This
increment was deployed on December 1, 2026, after applying migration 0056 remotely.

## Town-wide assignment defaults (0057)

An active town membership now assigns the volunteer every person on that town's
roster automatically. Coverage is resolved from the existing canonical roster
when the workspace loads, so newly added officials and candidates are included
without another assignment operation or copied person records. All active,
approved town volunteers receive this default coverage; an explicit primary or
backup designation remains an override rather than an exclusive access rule.

Coordinators use **Exclude person** for an individual exception and **Restore town
coverage** to undo it. **Use town coverage** removes a primary/backup override.
The assignment screen labels inherited coverage and places person-specific
controls in expandable rows. The dashboard and source-feed person selector use
the same resolved assignments. An exclusion removes a person from that volunteer's
assigned list; it does not revoke the existing ability to help elsewhere in the
town. The full roster explicitly identifies the exclusion.

Migration `0057_town_assignment_defaults.sql` adds an `excluded` flag to the
existing person-assignment table. Prior inactive person assignments for still
active town members become exclusions. Rows disabled by removal of town
membership are not mistaken for individual exclusions. Reassigning an existing
town preserves active primary/backup overrides and individual exclusions.
Removing membership disables its explicit assignments and removes all inherited
coverage. Reactivating membership restores default coverage while retaining
individual exclusions; previously disabled primary/backup designations are not
silently reactivated or allowed to replace another volunteer's designation.

Existing state-only people explicitly associated with a town remain on its roster
through their assignment records, including after a volunteer leaves or is
excluded. Those person-specific changes affect the volunteer's coverage, not
other volunteers' coverage of that person. The canonical identity and state roles
remain unchanged. There are no automatically created individual assignment rows
for ordinary town coverage.

This change was deployed on December 1, 2026, after applying migrations 0056 and
0057 remotely. Browser validation covered whole-town assignment,
individual exclusion/restoration, repeated town assignment, new roster entries,
shared source-handoff selection, membership removal, and a phone-sized dashboard.


## Volunteer dashboard release — December 1, 2026

The dashboard now uses a prominent **Volunteer Dashboard** heading, retains the
selected town below it, and puts expandable official town sources in the right
rail above Quick help. The town community directory omits candidacy history;
upcoming candidate sections render only for bodies with upcoming candidates.
The candidate filter is hidden when the town has none, and old candidate-filter
links fall back to the full directory. Person profiles retain candidacy history.

Validation: 206 automated tests, production build, and eight local browser checks
passed. Deployment version: `61b1fcb2-ec4e-474a-a93c-9a3c56c6658b` on both
`nhdeservesbetter.com` and `nhciviccommons.com`. Database recovery bookmark before
migrations: `000091ad-0000004a-00005134-bf37203d0d3f564f898c0f69b1ff61a6`.


## Reviewer source comparison and duplicate handling (0058)

The existing **Review evidence** queue now surfaces office/term, event date,
source hostname, and whether an update revises published content. Reviewers open
the existing submission page to compare the factual account and impact/context
with the original source link, locator, capture date, quotation to verify, and
selected attachments. Screenshots can be previewed through the existing private
file endpoint; PDFs retain the existing download behavior. No third-party page
is embedded or fetched by the review UI. Changed public fields are listed when
reviewing a revision, and the prior published version remains available above.

The same page lists up to 30 relevant submissions for the same canonical person
and town, prioritizing matching source URLs and dates. These are human-review
leads, not automatic duplicate decisions. Submitted/returned updates and records
with published versions are eligible; another contributor's unsubmitted private
draft is not suggested. Each candidate has expandable content and a full record
link. Select the kept submission and explain the overlap to close the current
pending, unpublished submission as a **Linked duplicate**. This preserves both
records and their attachments, does not merge or copy content, and does not
publish either record. The kept submission retains its existing workflow.

Duplicate linking is reviewer-only and cannot be performed on the reviewer's
own submission. Both source and target versions are checked in the same SQL
write, along with person/town compatibility, target eligibility, and the absence
of duplicate chains. Already-published content cannot be closed as a duplicate.
Linked records cannot be edited, resubmitted, or published until an independent
reviewer removes the link with a specific explanation; removal returns the
record to **Changes requested**. Authors can see the explanation and request help
without gaining access to another contributor's private record. Revision history
retains link creation/removal, reviewer attribution, and the original content.

Correction requests reuse the existing review action and required explanation,
with optional areas for source, location, role, dates, factual account/quotation,
action status, and impact/context. Areas remain visible while the author edits;
a resubmission clears current feedback but preserves it in history. Private
review notes, correction metadata, and duplicate relationships do not enter the
published snapshot. Existing approval permissions, immutable source snapshots,
public affiliation criteria, and retained published versions remain unchanged.

Migration `0058_evidence_review_workspace.sql` extends the existing evidence and
history tables and replaces their audit triggers to retain the new metadata.
Migration 0058 was applied to production on December 1, 2026, after 0057.
Existing submissions and revision counts were preserved.

Validation: 214 automated tests, 21 browser checks, and the production build pass.
Browser validation covers desktop/mobile source comparison, private screenshot previews, correction
feedback, duplicate selection/closure/removal, cross-author privacy, independent
publication, and revision history. This increment was deployed on December 1,
2026, together with the source-feed previews described below.


## Source-feed metadata and previews

The source feed and source-to-update handoff now share compact preview cards with
thumbnail, page title/description, configured source, content type, source domain,
and distinct publication/collection dates. Collected title/excerpt remain
inspectable under **Collected details**; preview metadata never overwrites source
records, immutable evidence snapshots, or the factual account of an update.

This reuses `articlePreviews.js`, the existing article-preview service, and the
shared `link_previews` cache. Cached previews are batch-read for server rendering.
Missing previews load as cards approach the viewport, with at most two requests
in flight. The authenticated endpoint accepts an existing source-item ID, checks
its URL against the configured source, and invokes the existing service. It is
not an arbitrary URL-fetching endpoint. Unavailable previews retain the original
card and receive a fifteen-minute retry cooldown in the existing cache; the
fallback does not block opening sources or creating updates. Failed thumbnails
collapse to a text card. Metadata renders as escaped text, with HTTPS-only image
URLs, no-referrer images, and no embedded third-party scripts or players.

No additional migration is required for this preview increment. The reviewer
workspace's migration 0058 was applied before the combined production deployment
on December 1, 2026.
Validation: 220 automated tests and the production build pass; local browser
checks cover cached and lazy rendering, bounded concurrency, original-source
fallbacks, sign-in protection, untrusted metadata, mobile layout, and the existing
create-update handoff. A read-only service check confirmed metadata retrieval
from a configured public source.


## Reviewer and source-preview release — December 1, 2026

Deployed the reviewer workflow and source-feed previews to `nhdeservesbetter.com`
and `nhciviccommons.com` with Worker version
`d13080eb-f27f-415c-97b6-60de58c37e9b`. Migration 0058 was applied successfully;
both new evidence/history fields and both updated audit triggers were verified.
The pre-migration recovery bookmark is
`000091ae-0000078e-00005134-f5af8b522184a9b009a5d456d6edddb3`.
Existing counts remained 1,390 people, 3 evidence submissions, and 3 revisions.

Release validation: all 220 automated tests, 40 local browser checks across the
two increments, and the final production build passed. This release contains only
the 19 application, migration, test, and documentation files for these increments.
