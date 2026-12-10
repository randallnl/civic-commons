import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

// Exercise the server functions with counted bindings; the Worker/Astro modules
// themselves import cloudflare:workers, which is not available in Node's test runner.
function loadFunction(file, start, end, globals) {
  const source = readFileSync(new URL(`../src/lib/${file}.js`, import.meta.url), "utf8");
  const declaration = new RegExp(`(?:export )?(?:async )?function ${start}\\(`).exec(source);
  const next = new RegExp(`(?:export )?(?:async )?function ${end}\\(`).exec(source);
  assert(declaration && next && next.index > declaration.index);
  const body = source.slice(declaration.index, next.index).replace(/^export /, "");
  return new Function(...Object.keys(globals), `${body}; return ${start};`)(...Object.values(globals));
}

test("community article cache misses keep their article without any live preview fetch", async () => {
  let cacheReads = 0, liveFetches = 0;
  const enrich = loadFunction("articlePreviews", "enrichArticlesWithPreviews", "cachedPreview", {
    cachedPreview: (article) => article.preview || null,
    getCachedArticlePreviews: async (urls, options) => {
      cacheReads++;
      assert.deepEqual(urls, ["https://news.test/cached", "https://news.test/missing"]);
      assert.deepEqual(options, { ensureSchema: false });
      return new Map([[urls[0], { title: "Cached elsewhere" }]]);
    },
    getArticlePreview: async () => { liveFetches++; },
  });
  const articles = [
    { url: "https://news.test/inline", title: "Inline", preview: { title: "Already cached" } },
    { url: "https://news.test/cached", title: "Second article" },
    { url: "https://news.test/missing", title: "Still visible", summary: "Original summary" },
  ];
  const result = await enrich(articles, { fetchMissingPreviews: false, ensurePreviewSchema: false });
  assert.equal(cacheReads, 1);
  assert.equal(liveFetches, 0);
  assert.deepEqual(result.map(x => x.preview?.title || null), ["Already cached", "Cached elsewhere", null]);
  assert.equal(result[2].summary, "Original summary");
});

test("county Senate geography uses one query and skips detailed district lookups", async () => {
  let queryCount = 0, detailedLookups = 0;
  const rows = [{ id: 1 }, { id: 2 }];
  const handle = loadFunction("nhCivicsApiWorker", "handleCommunities", "handleCommunityDetail", {
    boundedNumber: (value, fallback) => value == null ? fallback : Number(value),
    communityDistrictGeography: (row) => ({ district: row.id }),
    buildCommunityResponse: async (_, row) => { detailedLookups++; return row; },
    json: (value) => value,
  });
  const db = { prepare() { queryCount++; return { bind() { return { all: async () => ({ results: rows }) }; } }; } };
  const response = await handle(new Request("https://example.test/communities?body=senate&view=geography"), { DB: db });
  assert.equal(queryCount, 1);
  assert.equal(detailedLookups, 0);
  assert.deepEqual(response.communities, [{ district: 1 }, { district: 2 }]);
  assert.equal(response.meta.articleLimit, 0);
  await handle(new Request("https://example.test/communities?body=senate"), { DB: db });
  assert.equal(detailedLookups, 2, "normal API callers should still get details");
});

test("recent updates batch duplicate subject lookups without losing attribution", async () => {
  const calls = [];
  const append = loadFunction("communityUpdates", "appendEntitySubjectMentions", "updateEntitySubjectQuery", {
    updateEntitySubjectQuery: (type, key) => [type, key],
    updateEntitySubjectFromRow: (row) => row,
  });
  const subject = { personId: 44, name: "Subject" };
  const tagged = { personId: 45, name: "Tagged person" };
  const db = { batch: async (queries) => {
    calls.push(queries);
    return [{ results: [subject] }, { results: [] }];
  } };
  const result = await append([
    { entityType: "representative", entityKey: "1", mentions: [tagged] },
    { entityType: "representative", entityKey: "1", mentions: [subject] },
    { entityType: "candidate", entityKey: "2", mentions: [] },
  ], db);
  assert.deepEqual(calls, [[["representative", "1"], ["candidate", "2"]]]);
  assert.deepEqual(result.map(item => item.mentions), [[subject, tagged], [subject], []]);
});
