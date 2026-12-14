import assert from "node:assert/strict";
import test from "node:test";
import { profileCommunityFeed } from "../src/lib/profileCommunityFeed.js";

test("community and volunteer updates interleave by date without ID collisions", () => {
  const feed = profileCommunityFeed([
    { id: 5, createdAt: "2026-12-14 10:00:00" },
    { id: 8, createdAt: "2026-12-12T10:00:00Z" },
    { id: 8, createdAt: "2026-12-12T10:00:00Z" },
  ], [
    { id: 5, published_at: "2026-12-13 10:00:00", evidence: { freeStateThemes: ["defund_public_entities"] } },
    { id: 9, evidence: { summary: "not yet public" } },
  ]);
  assert.deepEqual(feed.map(({ type, entry }) => `${type}:${entry.id}`), ["community:5", "volunteer:5", "community:8"]);
  assert.deepEqual(feed[1].entry.evidence.freeStateThemes, ["defund_public_entities"]);
});

test("one shared limit applies across both sources", () => {
  const feed = profileCommunityFeed([{ id: 5, createdAt: "2026-12-10" }], [
    { id: 1, published_at: "2026-12-14", evidence: {} },
    { id: 2, published_at: "2026-12-11", evidence: {} },
  ], 1);
  assert.equal(feed.length, 1);
  assert.equal(feed[0].entry.id, 1);
});
