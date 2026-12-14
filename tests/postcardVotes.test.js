import assert from "node:assert/strict";
import test from "node:test";
import { POSTCARD_BILLS, postcardLookupScope, postcardRollCallRows } from "../src/lib/postcardVotes.js";

const house1 = { body: "H", district: 1, district_label: "Hillsborough 1", communities_represented: "Manchester Ward 1" };
const house2 = { body: "H", district: 2, district_label: "Hillsborough 2", communities_represented: "Manchester Ward 2" };
const senate = { body: "S", district: 18 };
const call = { code: "CACR25", body: "H", sequence: 215 };

function record(votes, override = {}) {
  return { rollCall: { legislativebody: "H", votesequencenumber: 215, sessionyear: 2026, condensedbillno: "CACR25", ...override }, votes };
}

test("a town-only search in a warded city waits for a ward, then narrows House results", () => {
  const lookup = { search: { place: "Manchester" }, matchedDistricts: [house1, house2, senate], representatives: [
    { name: "Ward One", chamber: "House", location_text: "Manchester Ward 1" },
    { name: "Ward Two", chamber: "House", location_text: "Manchester Ward 2" },
    { name: "Senator", chamber: "Senate", raw_district: "18" },
  ] };
  const before = postcardLookupScope(lookup);
  assert.equal(before.needsWard, true);
  assert.deepEqual(before.reps, []);
  assert.deepEqual(before.districts, []);
  const after = postcardLookupScope({ ...lookup, search: { ...lookup.search, wardNumber: "2" } });
  assert.equal(after.needsWard, false);
  assert.deepEqual(after.districts, [house2, senate]);
  assert.deepEqual(after.reps.map((rep) => rep.name), ["Ward Two", "Senator"]);
});

test("an unwarded town keeps local and floterial districts and allows a Civic Senate fallback", () => {
  const floterial = { body: "H", district: 15, is_floterial_district: 1 };
  const scope = postcardLookupScope({ search: { place: "Milford" }, matchedDistricts: [house1, floterial], civic: { senate: { district: 11, districtLabel: "District 11" } } });
  assert.equal(scope.needsWard, false);
  assert.deepEqual(scope.districts, [house1, floterial, { body: "S", district: 11, district_label: "District 11" }]);
});

test("votes match stable identities or the exact historical district, never names or House numbers alone", () => {
  const rows = postcardRollCallRows(record([
    { employeeno: 5, chamber: "House", district: "Hillsborough 1", name: "Former Member", vote_label: "Nay", photo: "/former.jpg" },
    { employeeno: 8, chamber: "House", district: "Hillsborough 1", name: "Incumbent", vote_label: "Absent", photo: "/old.jpg" },
    { employeeno: 8, chamber: "House", district: "Hillsborough 1", name: "Incumbent", vote_label: "Absent" },
    { employeeno: 12, chamber: "House", district: "Cheshire 1", name: "New Member", vote_label: "Yea" },
    { employeeno: 14, chamber: "Senate", district: "Hillsborough 1", name: "Wrong Chamber", vote_label: "Yea" },
  ]), call, [house1], [
    { employeeno: "8", chamber: "House", slug: "incumbent", name: "Incumbent", photo: "/current.jpg" },
    { employeeno: "20", chamber: "House", name: "New Member" },
  ]);
  assert.deepEqual(rows.map(({ name, label, current }) => [name, label, current]), [
    ["Former Member", "Nay", false], ["Incumbent", "Absent", true],
  ]);
  assert.deepEqual(rows.map(({ photo }) => photo), ["/former.jpg", "/current.jpg"]);
});

test("a wrong or empty roll call is an unavailable record, not an absent vote", () => {
  assert.throws(() => postcardRollCallRows(record([{ employeeno: 1 }], { legislativebody: "S" }), call, [], []), /unavailable/);
  assert.throws(() => postcardRollCallRows(record([]), call, [], []), /unavailable/);
});

test("each event roll call is a verified passage or rejection motion, not a veto or amendment-only vote", () => {
  assert.deepEqual(POSTCARD_BILLS.map(({ code, calls }) => [code, calls.map(({ body, sequence }) => `${body}:${sequence}`)]), [
    ["CACR25", ["H:215"]],
    ["HB1442", ["H:121", "S:54"]],
    ["SB552", ["H:266", "S:40"]],
    ["HB1792", ["H:89"]],
  ]);
});
