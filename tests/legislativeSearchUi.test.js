import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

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
