import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { filterLegislativeSearchResults, legislativeBodyFromOffice, normalizeLegislativeSearchFilters } from "../src/lib/legislativeSearch.js";

test("candidate directory keeps a results target before the first search", async () => {
  const page = await readFile(
    new URL("../src/pages/candidates/index.astro", import.meta.url),
    "utf8",
  );

  assert.match(page, /Start typing a candidate name or use another filter/);
  assert.match(page, /id="candidate-results"[\s\S]*data-results-region/);
});

test("shared legislative filters show progress and cancel stale requests", async () => {
  const filters = await readFile(
    new URL("../src/components/LegislativeSearchFilters.astro", import.meta.url),
    "utf8",
  );

  assert.match(filters, /data-legislative-results-loading/);
  assert.match(filters, /Updating search results…/);
  assert.match(filters, /activeController\?\.abort\(\)/);
  assert.match(filters, /signal: controller\.signal/);
  assert.match(filters, /error\?\.name === "AbortError"/);
  assert.match(filters, /resultsRegion\.setAttribute\("aria-busy", loading \? "true" : "false"\)/);
});

test("My Legislator uses a House and Senate office dropdown and accepts existing links", async () => {
  const filters = await readFile(new URL("../src/components/LegislativeSearchFilters.astro", import.meta.url), "utf8");
  assert.match(filters, /<select name="office"[^>]*data-fuzzy-field="body">/);
  assert.match(filters, /<option value="House"[^>]*>House<\/option>/);
  assert.match(filters, /<option value="Senate"[^>]*>Senate<\/option>/);

  const records = [{ body: "H" }, { body: "S" }];
  assert.deepEqual(filterLegislativeSearchResults(records, { office: "House" }), [records[0]]);
  assert.deepEqual(filterLegislativeSearchResults(records, { office: "Senate" }), [records[1]]);
  assert.deepEqual(filterLegislativeSearchResults(records, { office: "" }), records);
  for (const [query, body] of [["office=State+Representative", "house"], ["office=State+Senate", "senate"], ["body=house", "house"]]) {
    const { office } = normalizeLegislativeSearchFilters(new URLSearchParams(query));
    assert.equal(legislativeBodyFromOffice(office), body);
  }
});
