import assert from "node:assert/strict";
import test from "node:test";
import { communityLegislatorLinks } from "../src/lib/communityLegislatorLinks.js";
import { filterLegislativeSearchResults, normalizeLegislativeSearchFilters } from "../src/lib/legislativeSearch.js";

const parseLink = ({ href }) => {
  const url = new URL(href, "https://example.test");
  assert.equal(url.pathname, "/my-state-rep");
  assert.equal(url.hash, "#rep-results");
  return normalizeLegislativeSearchFilters(url.searchParams);
};

test("county and town links preserve geography when narrowing by chamber", () => {
  const county = communityLegislatorLinks({ kind: "county", name: "Belknap" }).map(parseLink);
  assert.deepEqual(county.map(({ county, office }) => [county, office]), [
    ["Belknap", ""], ["Belknap", "State Representative"], ["Belknap", "State Senate"],
  ]);
  const town = communityLegislatorLinks({ kind: "town", name: "New London", county: "Merrimack" }).map(parseLink);
  assert.deepEqual(town.map(({ town, county, office }) => [town, county, office]), [
    ["New London", "", ""], ["New London", "", "State Representative"], ["New London", "", "State Senate"],
  ]);
});

test("district links distinguish the chamber and scope House seats by county", () => {
  const [houseLink, senateLink, countyLink] = communityLegislatorLinks({
    kind: "house", county: "Belknap", district: 2, senateDistricts: [2, "2"],
  });
  const records = [
    { name: "Belknap representative", body: "H", county: "Belknap", district: "2" },
    { name: "Carroll representative", body: "H", county: "Carroll", district: "2" },
    { name: "Senator", body: "S", counties_represented: "Belknap, Carroll, Grafton", district: "2" },
  ];
  assert.deepEqual(filterLegislativeSearchResults(records, parseLink(houseLink)), [records[0]]);
  assert.deepEqual(filterLegislativeSearchResults(records, parseLink(senateLink)), [records[2]]);
  assert.deepEqual(filterLegislativeSearchResults(records, parseLink(countyLink)), [records[0], records[2]]);
  assert.deepEqual(communityLegislatorLinks({ kind: "senate", district: 2 }), [senateLink]);
});
