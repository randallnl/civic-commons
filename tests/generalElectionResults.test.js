import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("2026 general-election import records called outcomes and preserves unresolved races", async () => {
  const [migration, summaryText, audit] = await Promise.all([
    readFile(new URL("../migrations/0047_2026_general_election_results.sql", import.meta.url), "utf8"),
    readFile(new URL("../output/audits/2026-11-09-general-election-results/2026-general-election-results-summary.json", import.meta.url), "utf8"),
    readFile(new URL("../output/audits/2026-11-09-general-election-results/2026-general-election-results-audit.csv", import.meta.url), "utf8"),
  ]);
  const summary = JSON.parse(summaryText);

  assert.equal(summary.calledRaces, 197);
  assert.equal(summary.unresolvedRaces, 30);
  assert.equal(summary.winnersMatched, 337);
  assert.equal(summary.defeatedMatched, 256);
  assert.equal(summary.unmatchedCalledCandidates, 0);
  assert.equal((migration.match(/election_outcome = 'won_general'/g) || []).length, 337);
  assert.equal((migration.match(/election_outcome = 'lost_general'/g) || []).length, 256);
  assert.match(audit, /Senate:14,Senate,14,[^\n]+,Pending,[^\n]+leave_pending/);
  assert.doesNotMatch(migration, /WHERE id = 320\b/);
});

test("candidate profiles expose and label general-election outcomes", async () => {
  const [api, profile, schema] = await Promise.all([
    readFile(new URL("../src/lib/nhCivicsApiWorker.js", import.meta.url), "utf8"),
    readFile(new URL("../src/pages/people/[slug].astro", import.meta.url), "utf8"),
    readFile(new URL("../src/db/schema.js", import.meta.url), "utf8"),
  ]);

  assert.match(api, /electionOutcome: candidate\.election_outcome/);
  assert.match(profile, /Won 2026 general election/);
  assert.match(profile, /Lost 2026 general election/);
  assert.match(schema, /electionOutcome: text\("election_outcome"\)/);
});
