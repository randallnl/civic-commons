import assert from "node:assert/strict";
import test from "node:test";
import { communityUpdateProfileLinks } from "../src/lib/communityUpdateProfiles.js";

test("community update attribution keeps named profiles in order without duplicating links", () => {
  assert.deepEqual(communityUpdateProfileLinks([
    { name: " Bill Gannon ", path: "/people/bill-gannon" },
    { name: "William Gannon", path: "/people/bill-gannon/" },
    { name: "Tagged Person", path: "/people/tagged-person" },
    { name: "Unmatched" },
    { name: "External source", path: "https://example.test/people/name" },
    { name: "Empty path", path: "/people/" },
    { name: "", path: "/people/unknown" },
  ]), [
    { name: "Bill Gannon", path: "/people/bill-gannon" },
    { name: "Tagged Person", path: "/people/tagged-person" },
  ]);
  assert.deepEqual(communityUpdateProfileLinks(), []);
});
