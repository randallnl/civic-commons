import assert from "node:assert/strict";
import test from "node:test";
import { DatabaseSync } from "node:sqlite";
import { candidateUpdateIdentity, peopleWithCommunityUpdates, representativeUpdateIdentity } from "../src/lib/communityUpdateBadges.js";

function fixture(t) {
  const sqlite = new DatabaseSync(":memory:");
  t.after(() => sqlite.close());
  sqlite.exec(`
    CREATE TABLE community_updates(id INTEGER PRIMARY KEY, entity_type TEXT, entity_key TEXT, status TEXT);
    CREATE TABLE community_update_mentions(update_id INTEGER, person_id INTEGER);
    CREATE TABLE volunteer_evidence(person_id INTEGER, draft_json TEXT, published_json TEXT, published_at TEXT);
    INSERT INTO community_updates VALUES
      (1, 'representative', '44', 'approved'), (2, 'bill', 'HB123', 'approved'),
      (3, 'candidate', '45', 'pending'), (4, 'representative', '46', 'rejected'),
      (5, 'candidate', '47', 'approved'), (6, 'bill', 'HB124', 'pending');
    INSERT INTO community_update_mentions VALUES (2, 101), (2, 101), (6, 102);
    INSERT INTO volunteer_evidence VALUES (202, '{}', NULL, NULL), (203, '{}', '{}', '2026-12-14 14:00:00');
  `);
  let queries = 0;
  const db = { prepare: (sql) => { queries++; return { bind: (...args) => ({ all: async () => ({ results: sqlite.prepare(sql).all(...args) }) }) }; } };
  return { db, queryCount: () => queries };
}

test("badges cover direct and tagged approved updates only, without mixing identity types", async (t) => {
  const { db, queryCount } = fixture(t);
  const results = [
    { personid: 44 }, { personId: 101 }, { personId: 102 }, { personid: 46 },
    { filerEntityNumber: 44 }, { filerEntityNumber: 45 }, { filerEntityNumber: 47 },
    { filerEntityNumber: 48, legislatorPersonId: 44 },
    { personId: 202 }, { personId: 203 },
  ];
  const flagged = await peopleWithCommunityUpdates(db, results, (p) => p.filerEntityNumber
    ? candidateUpdateIdentity(p, "sample-slug") : representativeUpdateIdentity(p));
  assert.deepEqual([...flagged], [results[0], results[1], results[6], results[7], results[9]]);
  assert.equal(queryCount(), 1);
});

test("large result sets still use one bound value and one query", async (t) => {
  const { db, queryCount } = fixture(t);
  const people = Array.from({ length: 600 }, (_, i) => ({ personid: i + 1 }));
  assert.deepEqual([...await peopleWithCommunityUpdates(db, people, representativeUpdateIdentity)], [people[43]]);
  assert.equal(queryCount(), 1);
});

test("optional missing update storage does not break profile cards", async () => {
  const db = { prepare: () => { throw new Error("D1_ERROR: no such table: community_updates"); } };
  assert.equal((await peopleWithCommunityUpdates(db, [{ personid: 44 }], representativeUpdateIdentity)).size, 0);
});
