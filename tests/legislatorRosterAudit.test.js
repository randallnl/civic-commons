import test from "node:test";
import assert from "node:assert/strict";
import { auditLegislatorRoster } from "../src/lib/legislatorRosterAudit.js";

const source = (personid, employeeno, district, legislativebody = "H") =>
  ({ personid, employeeno, district, legislativebody, countycode: "08", firstname: "Test", lastname: String(personid) });
const person = (id, gc_personid, employeeno, is_current_legislator) =>
  ({ id, gc_personid, employeeno, is_current_legislator, slug: `test-${id}` });
const role = (person_id, district, session_year, legislativebody = "H") =>
  ({ person_id, district, session_year, legislativebody, countycode: 8 });

test("roster review distinguishes arrivals, departures, district changes and seat discrepancies", () => {
  const result = auditLegislatorRoster(
    [source(11, 101, "01"), source(12, 102, 2), source(13, 103, 2), source(15, 105, 3, "S")],
    [person(1, 11, 101, 1), person(2, 12, 102, 1), person(3, 13, 103, 0), person(4, 14, 104, 1)],
    [role(1, 4, 2025), role(1, 1, 2026), role(2, 1, 2026)],
    [{ body: "H", county: 8, district: 1, seats: 2 }, { body: "H", county: 8, district: 2, seats: 1 }, { body: "S", county: 0, district: 3 }],
  );
  assert.deepEqual(result.counts, { H: 3, S: 1, other: 0 });
  assert.equal(result.unchanged, 1);
  assert.deepEqual(result.departures.map(p => p.id), [4]);
  assert.match(result.review.find(r => r.id === 12).issues.join(), /Current role differs/);
  assert.match(result.review.find(r => r.id === 13).issues.join(), /Not currently marked/);
  assert.match(result.review.find(r => r.id === 15).issues.join(), /No profile matched/);
  assert.deepEqual(result.seatChecks, [
    { district: "H:8:1", seats: 2, listed: 1 }, { district: "H:8:2", seats: 1, listed: 2 },
  ]);
});

test("roster review flags conflicting or duplicate identifiers without suggesting clean departures", () => {
  const result = auditLegislatorRoster(
    [source(11, 102, 1), source(13, 102, 99)],
    [person(1, 11, 101, 1), person(2, 12, 102, 1)], [],
    [{ body: "H", county: 8, district: 1, seats: 1 }],
  );
  assert.equal(result.departures.length, 0);
  assert.equal(result.review[0].slug, "");
  assert.ok(result.review.every(row => row.issues.includes("Conflicting profile identifiers")));
  assert.ok(result.review.every(row => row.issues.includes("Duplicate source identifier")));
  assert.ok(result.review[1].issues.includes("District not in site mapping"));
});
