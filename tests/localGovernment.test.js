import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { getTableConfig } from "drizzle-orm/sqlite-core";
import * as schema from "../src/db/schema.js";
import { getLocalGovernmentRecords, getPersonGovernmentRoles, saveLocalGovernmentRecord } from "../src/lib/localGovernment.js";
import { createLocalGovernmentHandlers } from "../src/lib/localGovernmentHttp.js";
import { parseLocalGovernmentRecord } from "../src/lib/localGovernmentValidation.js";
import { mergeCandidatePersonIntoLegislatorPerson } from "../src/lib/personIdentityMerge.js";

const migration = readFileSync(new URL("../migrations/0048_local_government_roles.sql", import.meta.url), "utf8");
const sharedDdl = readFileSync(new URL("../migrations/0003_unified_people.sql", import.meta.url), "utf8")
  .split("-- Current legislators become people first")[0];
const sourceUrl = "https://example.org/official-record";

// Execute real SQL with FK enforcement; this adapter only translates the D1
// call shape. In particular, batch failures roll back as they do in D1.
function d1Adapter(sqlite) {
  return {
    prepare(query) {
      let values = [];
      return {
        bind(...args) { values = args; return this; },
        async first() { return sqlite.prepare(query).get(...values) || null; },
        async all() { return { results: sqlite.prepare(query).all(...values) }; },
      };
    },
    async batch(statements) {
      sqlite.exec("BEGIN");
      try {
        const results = [];
        for (const statement of statements) results.push(await statement.all());
        sqlite.exec("COMMIT");
        return results;
      } catch (error) {
        sqlite.exec("ROLLBACK");
        throw error;
      }
    },
  };
}

function fixture(t, { migrate = true } = {}) {
  const sqlite = new DatabaseSync(":memory:");
  t.after(() => sqlite.close());
  sqlite.exec("PRAGMA foreign_keys = ON");
  sqlite.exec(sharedDdl);
  sqlite.exec(`
    INSERT INTO d1_people (id, display_name, slug, gc_personid, is_current_legislator)
      VALUES (1, 'Test Official', 'test-official', 101, 1);
    INSERT INTO d1_people (id, display_name, slug, filer_entity_number)
      VALUES (2, 'Test Candidate', 'test-candidate', 'state-filer-2');
    INSERT INTO d1_person_legislator_roles (person_id, gc_personid, legislativebody, district, session_year)
      VALUES (1, 101, 'H', '16', 2026);
    INSERT INTO d1_person_candidate_roles (person_id, filer_entity_number, office, election_year)
      VALUES (1, 'state-filer-1', 'State Representative', 2026), (2, 'state-filer-2', 'State Representative', 2026);
  `);
  if (migrate) {
    sqlite.exec(migration);
    sqlite.exec(readFileSync(new URL("../migrations/0049_local_directory_metadata.sql", import.meta.url), "utf8"));
  }
  return { sqlite, db: d1Adapter(sqlite) };
}

const officeRole = (overrides = {}) => ({
  personId: 1, officeId: 1, status: "current", entryMethod: "elected", termKind: "full",
  termStart: "2026-03-16", termEnd: "2029-03-15", serviceStart: "2026-03-16", sourceUrl, ...overrides,
});

async function contestFixture(db, overrides = {}) {
  const election = await saveLocalGovernmentRecord(db, "election", {
    governingBodyId: 1, slug: "test-2027", name: "Test election", electionDate: "2027-03-09", electionType: "regular", sourceUrl,
  });
  return saveLocalGovernmentRecord(db, "contest", {
    governingBodyId: 1, electionId: election.id, officeId: 1, slug: "full-terms", name: "Council full terms",
    seatsAvailable: 2, termKind: "full", sourceUrl, ...overrides,
  });
}

test("migration seeds institutions without changing state people, roles, flags, or slugs", async (t) => {
  const { sqlite, db } = fixture(t, { migrate: false });
  const before = ["d1_people", "d1_person_legislator_roles", "d1_person_candidate_roles"]
    .map((table) => sqlite.prepare(`SELECT * FROM ${table}`).all());
  sqlite.exec(migration);
  const after = ["d1_people", "d1_person_legislator_roles", "d1_person_candidate_roles"]
    .map((table) => sqlite.prepare(`SELECT * FROM ${table}`).all());
  assert.deepEqual(after, before);
  assert.equal((await getLocalGovernmentRecords(db, "community"))[0].name, "Londonderry");
  const bodies = await getLocalGovernmentRecords(db, "governing-body");
  assert.deepEqual(bodies.map((body) => [body.name, body.jurisdictionType]),
    [["Town Council", "municipal"], ["School Board", "school_district"]]);
  assert.equal((await getLocalGovernmentRecords(db, "office")).length, 2);
  assert.equal((await getLocalGovernmentRecords(db, "election")).length, 0);
  assert.equal((await getLocalGovernmentRecords(db, "office-role")).length, 0);
  assert.deepEqual(sqlite.prepare("PRAGMA foreign_key_check").all(), []);
});

test("one canonical person holds state roles, a local office, and a local reelection candidacy", async (t) => {
  const { sqlite, db } = fixture(t);
  const contest = await contestFixture(db);
  await saveLocalGovernmentRecord(db, "office-role", officeRole());
  await saveLocalGovernmentRecord(db, "candidate-role", { personId: 1, contestId: contest.id, status: "filed", sourceUrl });
  const result = await getPersonGovernmentRoles(db, 1);
  assert.equal(result.person.slug, "test-official");
  assert.equal(result.stateElectedRoles.length, 1);
  assert.equal(result.stateCandidateRoles.length, 1);
  assert.equal(result.localOfficeRoles[0].status, "current");
  assert.equal(result.localCandidateRoles[0].status, "filed");
  assert.equal(result.localCandidateRoles[0].seatsAvailable, 2);
  assert.equal(result.localOfficeRoles[0].communitySlug, "londonderry-nh");
  assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM d1_people").get().n, 2);
  assert.equal(sqlite.prepare("SELECT filer_entity_number FROM d1_people WHERE id = 1").get().filer_entity_number, null);
  assert.equal(sqlite.prepare("SELECT is_2026_candidate FROM d1_people WHERE id = 1").get().is_2026_candidate, 0);
});

test("local-only people need no state role or identifier; election results do not start service", async (t) => {
  const { sqlite, db } = fixture(t);
  sqlite.exec("INSERT INTO d1_people (id, display_name, slug) VALUES (3, 'Local Person', 'local-person')");
  const contest = await contestFixture(db);
  const role = await saveLocalGovernmentRecord(db, "candidate-role", { personId: 3, contestId: contest.id, status: "filed", sourceUrl });
  await saveLocalGovernmentRecord(db, "candidate-role", {
    id: role.id, personId: 3, contestId: contest.id, status: "elected", votesReceived: 0, sourceUrl,
  });
  const result = await getPersonGovernmentRoles(db, 3);
  assert.equal(result.stateCandidateRoles.length, 0);
  assert.equal(result.stateElectedRoles.length, 0);
  assert.equal(result.localOfficeRoles.length, 0);
  assert.equal(result.localCandidateRoles.length, 1);
  assert.equal(result.localCandidateRoles[0].status, "elected");
  assert.equal(result.localCandidateRoles[0].votesReceived, 0);
  assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM d1_people").get().n, 3);
});

test("multiple-seat contests, distinct unexpired contests, and repeated election cycles retain candidacy history", async (t) => {
  const { db } = fixture(t);
  const first = await contestFixture(db);
  await saveLocalGovernmentRecord(db, "candidate-role", { personId: 1, contestId: first.id, status: "elected", votesReceived: 500, sourceUrl });
  await saveLocalGovernmentRecord(db, "candidate-role", { personId: 2, contestId: first.id, status: "elected", votesReceived: 450, sourceUrl });
  const partial = await saveLocalGovernmentRecord(db, "contest", {
    governingBodyId: 1, electionId: first.electionId, officeId: 1, slug: "unexpired-term", name: "Unexpired term",
    seatsAvailable: 1, termKind: "unexpired", termEnd: "2028-03-13", sourceUrl,
  });
  assert.notEqual(first.id, partial.id);
  const laterElection = await saveLocalGovernmentRecord(db, "election", {
    governingBodyId: 1, slug: "test-2030", name: "Later election", electionDate: "2030-03-12", electionType: "regular", sourceUrl,
  });
  const later = await saveLocalGovernmentRecord(db, "contest", {
    governingBodyId: 1, electionId: laterElection.id, officeId: 1, slug: "full-terms", name: "Later full terms",
    seatsAvailable: 2, termKind: "full", sourceUrl,
  });
  await saveLocalGovernmentRecord(db, "candidate-role", { personId: 1, contestId: later.id, status: "announced", sourceUrl });
  assert.equal((await getPersonGovernmentRoles(db, 1)).localCandidateRoles.length, 2);
  assert.equal((await getLocalGovernmentRecords(db, "candidate-role")).length, 3);
});

test("appointments, early departure, upcoming service, and explicit vacancies preserve history", async (t) => {
  const { db } = fixture(t);
  const appointed = await saveLocalGovernmentRecord(db, "office-role", officeRole({
    entryMethod: "appointed", termKind: "unexpired", serviceStart: "2026-06-01",
  }));
  await saveLocalGovernmentRecord(db, "office-role", officeRole({
    id: appointed.id, entryMethod: "appointed", termKind: "unexpired", status: "former",
    serviceStart: "2026-06-01", serviceEnd: "2026-10-31",
  }));
  await saveLocalGovernmentRecord(db, "vacancy", {
    officeId: 1, positionsVacant: 1, vacantFrom: "2026-11-01", vacantUntil: "2027-03-14", sourceUrl,
  });
  await saveLocalGovernmentRecord(db, "office-role", officeRole({
    status: "upcoming", termKind: "unexpired", serviceStart: "2027-03-15",
  }));
  const { localOfficeRoles } = await getPersonGovernmentRoles(db, 1);
  assert.deepEqual(localOfficeRoles.map((r) => r.status), ["upcoming", "former"]);
  assert.equal(localOfficeRoles[1].termEnd, "2029-03-15");
  assert.equal(localOfficeRoles[1].serviceEnd, "2026-10-31");
  assert.equal((await getLocalGovernmentRecords(db, "vacancy"))[0].positionsVacant, 1);
});

test("foreign keys prevent orphan roles and contests crossing town/school boundaries", async (t) => {
  const { db } = fixture(t);
  await assert.rejects(saveLocalGovernmentRecord(db, "office-role", officeRole({ personId: 999 })), /existing person/);
  await assert.rejects(saveLocalGovernmentRecord(db, "office-role", officeRole({ officeId: 999 })), /existing person/);
  await assert.rejects(contestFixture(db, { officeId: 2 }), /same governing body/);
});

test("duplicate candidacies and current office assignments cannot silently replace sources", async (t) => {
  const { db } = fixture(t);
  const contest = await contestFixture(db);
  const data = { personId: 1, contestId: contest.id, status: "filed", sourceUrl };
  await saveLocalGovernmentRecord(db, "candidate-role", data);
  await assert.rejects(saveLocalGovernmentRecord(db, "candidate-role", { ...data, sourceUrl: "https://example.org/different" }), { status: 409 });
  await saveLocalGovernmentRecord(db, "office-role", officeRole());
  await assert.rejects(saveLocalGovernmentRecord(db, "office-role", officeRole({ serviceStart: "2026-04-01" })), { status: 409 });
  assert.equal((await getPersonGovernmentRoles(db, 1)).localCandidateRoles[0].sourceUrl, sourceUrl);
});

test("validation rejects impossible dates, contradictory status, invalid sources, and legacy filer fields", () => {
  for (const invalid of [
    { serviceStart: "2026-02-30" }, { status: "former" }, { serviceEnd: "2026-10-01" },
    { termEnd: "2020-01-01" }, { serviceStart: "2026-01-01" }, { sourceUrl: "javascript:alert(1)" },
    { sourceUrl: "" }, { personId: 0 }, { status: "vacant" }, { filerEntityNumber: "unneeded" },
  ]) assert.throws(() => parseLocalGovernmentRecord("office-role", officeRole(invalid)));
  assert.throws(() => parseLocalGovernmentRecord("__proto__", {}));
  assert.throws(() => parseLocalGovernmentRecord("constructor", {}));
});

test("SQL constraints also protect direct imports", async (t) => {
  const { sqlite, db } = fixture(t);
  const contest = await contestFixture(db);
  await saveLocalGovernmentRecord(db, "office-role", officeRole());
  for (const sql of [
    "UPDATE d1_person_local_office_roles SET service_start = '2026-02-30'",
    "UPDATE d1_person_local_office_roles SET status = 'former'",
    "UPDATE d1_person_local_office_roles SET term_end = '2020-01-01'",
    "UPDATE local_election_contests SET seats_available = 0",
    "UPDATE local_election_contests SET seats_available = 1.5",
    "UPDATE local_election_contests SET office_id = 2",
  ]) assert.throws(() => sqlite.exec(sql), /constraint failed/);
  assert.equal(contest.seatsAvailable, 2);
});

test("identity consolidation carries local and state roles to the same remaining person", async (t) => {
  const { sqlite, db } = fixture(t);
  const contest = await contestFixture(db);
  await saveLocalGovernmentRecord(db, "office-role", officeRole({ personId: 2 }));
  await saveLocalGovernmentRecord(db, "candidate-role", { personId: 2, contestId: contest.id, status: "filed", sourceUrl });
  await mergeCandidatePersonIntoLegislatorPerson(1, "state-filer-2", 101, db);
  const roles = await getPersonGovernmentRoles(db, 1);
  assert.equal(roles.localOfficeRoles.length, 1);
  assert.equal(roles.localCandidateRoles.length, 1);
  assert.equal(roles.stateCandidateRoles.length, 2);
  assert.equal(roles.stateElectedRoles.length, 1);
  assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM d1_people").get().n, 1);
  assert.deepEqual(sqlite.prepare("PRAGMA foreign_key_check").all(), []);
});

test("a conflicting local role rolls back the entire identity merge", async (t) => {
  const { sqlite, db } = fixture(t);
  const contest = await contestFixture(db);
  for (const personId of [1, 2]) {
    await saveLocalGovernmentRecord(db, "candidate-role", { personId, contestId: contest.id, status: "filed", sourceUrl });
  }
  await saveLocalGovernmentRecord(db, "office-role", officeRole({ personId: 2 }));
  await assert.rejects(mergeCandidatePersonIntoLegislatorPerson(1, "state-filer-2", 101, db), /UNIQUE constraint failed/);
  assert.equal((await getPersonGovernmentRoles(db, 2)).localOfficeRoles.length, 1);
  assert.equal(sqlite.prepare("SELECT person_id FROM d1_person_candidate_roles WHERE filer_entity_number = 'state-filer-2'").get().person_id, 2);
  assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM d1_people").get().n, 2);
});

test("state identity consolidation still works before migration 0048", async (t) => {
  const { sqlite, db } = fixture(t, { migrate: false });
  await mergeCandidatePersonIntoLegislatorPerson(1, "state-filer-2", 101, db);
  assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM d1_people").get().n, 1);
});

test("Drizzle local table columns and nullability match the applied migration", (t) => {
  const { sqlite } = fixture(t);
  for (const name of ["localCommunities", "localGoverningBodies", "localOffices", "localElections", "localElectionContests", "personLocalOfficeRoles", "personLocalCandidateRoles", "localOfficeVacancies"]) {
    const table = getTableConfig(schema[name]);
    const columns = sqlite.prepare(`PRAGMA table_info(${table.name})`).all();
    assert.deepEqual(table.columns.map((column) => column.name).sort(), columns.map((column) => column.name).sort(), name);
    for (const column of table.columns.filter((c) => !c.primary)) {
      assert.equal(Number(column.notNull), columns.find((c) => c.name === column.name).notnull, `${name}.${column.name}`);
    }
  }
});

function handlers(db, role = "super_admin") {
  return createLocalGovernmentHandlers({
    requireAdmin: async () => role ? { ok: true, session: { role } } : { ok: false, response: new Response(null, { status: 401 }) },
    canManage: (session) => session.role === "super_admin",
    getDb: () => db,
  });
}
function postRequest(body, options = {}) {
  return { request: new Request("https://example.org/api/admin/local-government", {
    method: "POST", headers: { "Content-Type": "application/json", ...options.headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  }) };
}

test("admin API creates, updates, and reads roles through canonical person IDs", async (t) => {
  const { db } = fixture(t);
  const api = handlers(db);
  const created = await api.POST(postRequest({ entityType: "office-role", ...officeRole() }));
  assert.equal(created.status, 201);
  const { record } = await created.json();
  const updated = await api.POST(postRequest({ entityType: "office-role", ...officeRole({ id: record.id, status: "former", serviceEnd: "2026-11-01" }) }));
  assert.equal(updated.status, 200);
  const result = await api.GET({ request: new Request("https://example.org/api/admin/local-government?personId=1") });
  assert.equal((await result.json()).localOfficeRoles[0].status, "former");
  assert.equal(result.headers.get("Cache-Control"), "no-store");
  assert.equal((await api.GET({ request: new Request("https://example.org/api/admin/local-government?personId=999") })).status, 404);
  assert.equal((await api.POST(postRequest({ entityType: "office-role", ...officeRole({ id: 999 }) }))).status, 404);
});

test("admin API rejects unauthorized, cross-origin, malformed, oversized, and duplicate writes", async (t) => {
  const { db } = fixture(t);
  const input = { entityType: "office-role", ...officeRole() };
  assert.equal((await handlers(db, null).POST(postRequest(input))).status, 401);
  assert.equal((await handlers(db, "volunteer").POST(postRequest(input))).status, 403);
  assert.equal((await handlers(db).POST(postRequest(input, { headers: { Origin: "https://elsewhere.example" } }))).status, 403);
  assert.equal((await handlers(db).POST(postRequest(input, { headers: { "Content-Type": "text/plain" } }))).status, 415);
  assert.equal((await handlers(db).POST(postRequest("{"))).status, 400);
  assert.equal((await handlers(db).POST(postRequest("x".repeat(16385)))).status, 413);
  assert.equal((await handlers(db).POST(postRequest({ ...input, personId: 999 }))).status, 400);
  assert.equal((await handlers(db).POST(postRequest(input))).status, 201);
  assert.equal((await handlers(db).POST(postRequest(input))).status, 409);
});
