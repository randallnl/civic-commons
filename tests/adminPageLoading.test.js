import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const page = readFileSync(new URL("../src/pages/admin.astro", import.meta.url), "utf8");

test("admin renders only section-specific detail loads", () => {
  assert.match(page, /loadModeration = userCanModerateContent && showModerationPanels/);
  for (const loader of ["CommunityUpdates", "SuggestedUpdates", "ArticleSubmissions", "ProfileUpdateSubmissions", "OrganizationEndorsements"]) {
    assert.match(page, new RegExp(`loadModeration \\? getPending${loader}\\(`));
    assert.match(page, new RegExp(`countPending${loader}\\(`));
  }
  assert.match(page, /if \(pendingCommunityUpdates.length\) pendingCommunityUpdateCards = await/);
  assert.match(page, /if \(pendingArticleSubmissions.length\) peopleOptions = await/);
  assert.match(page, /loadWhen\(loadProfileTools,[^\n]+\n\s+profileGaps = await getProfileGaps/);
  assert.match(page, /loadWhen\(loadBillTools \|\| loadOrganizationTools,[^\n]+\n\s+const billData = await getBills/);
  assert.doesNotMatch(page, /workflowSummary\(/);
});
