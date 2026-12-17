import assert from "node:assert/strict";
import test from "node:test";
import { newestWorkspaceEntries, pendingCommunityReviewEntries, publicWorkspaceReviewEntry, volunteerWorkspaceReviewEntry, workspaceHref, workspaceReviewEntries, workspaceView } from "../src/lib/sharedWorkspace.js";

test("workspace views are shared without granting access to hidden sections", () => {
  const contributor = { canContribute: true, canReview: false };
  const moderator = { canContribute: false, canReview: true };
  const both = { canContribute: true, canReview: true };
  for (const view of ["town", "work"]) {
    assert.equal(workspaceView(view, contributor), view);
    assert.equal(workspaceView(view, both), view);
    assert.equal(workspaceView(view, moderator), "overview");
  }
  assert.equal(workspaceView("review", contributor), "overview");
  assert.equal(workspaceView("review", both), "review");
  assert.equal(workspaceView("review", moderator), "review");
  assert.equal(workspaceView("unknown", both), "overview");
});

test("legacy town links use the shared town view without forwarding other switches", () => {
  assert.equal(workspaceHref(), "/workspace");
  assert.equal(workspaceHref("town", 5), "/workspace?view=town&town=5");
  const url = new URL(workspaceHref("town", "5&view=review"), "https://example.test");
  assert.equal(url.searchParams.get("view"), "town");
  assert.deepEqual(url.searchParams.getAll("town"), ["5&view=review"]);
});

test("review inbox merges pending work without own submissions or duplicates", () => {
  const rows = workspaceReviewEntries({
    updates: [
      { id: 1, status: "pending", owner: "other@example.test", updated_at: "2026-12-12", display_name: "Person A" },
      { id: 2, status: "pending", owner: "REVIEWER@example.test", updated_at: "2026-12-13" },
      { id: 3, status: "pending", owner: "other@example.test", duplicate_of: 1 },
      { id: 4, status: "draft", owner: "other@example.test" },
    ],
    profiles: [
      { id: 5, status: "pending", submitted_by: "other@example.test", created_at: "2026-12-13", display_name: "Person B" },
      { id: 6, status: "pending", submitted_by: "reviewer@example.test" },
    ],
    meetings: [
      { id: 7, status: "pending", submitted_by: "other@example.test", created_at: "2026-12-14", title: "Meeting decision" },
      { id: 8, status: "pending", submitted_by: "reviewer@example.test" },
      { id: 9, status: "published", submitted_by: "other@example.test" },
    ],
  }, "reviewer@example.test");
  assert.deepEqual(rows.map(row => [row.title, row.href]), [
    ["Meeting decision", "/volunteer/meeting-submissions/7"],
    ["Person B", "/admin/local-changes/5"],
    ["Person A", "/volunteer/evidence/1"],
  ]);
  assert.equal(rows[2].editHref,"/volunteer/evidence/1?edit=1#edit-update");
});

test("public queue cards show bounded excerpts and link to the existing editor without copying email", () => {
  const row = publicWorkspaceReviewEntry({id:28,entityName:"Town update",comment:"x".repeat(700),email:"private@example.test"});
  assert.equal(row.excerpt.length,501);
  assert.equal(row.editHref,"/admin/moderation#community-update-28-edit");
  assert.equal(row.email,undefined);
});

test("volunteer and public submissions share a community queue without conflating matching IDs", () => {
  const publicUpdate = {id:15,entityName:"Public post",createdAt:"2026-12-13"};
  const volunteer = {id:15,display_name:"Volunteer post",status:"pending",owner:"other@example.test",updated_at:"2026-12-14"};
  const cards = pendingCommunityReviewEntries({
    updates:[volunteer,{...volunteer,id:16,owner:"reviewer@example.test"}],publicUpdates:[publicUpdate],
  }, "reviewer@example.test");
  assert.deepEqual(cards.map(card => [card.type,card.submissionSource,card.title]), [
    ["Community update","Volunteer submission","Volunteer post"],
    ["Community update","Public submission","Public post"],
  ]);
  assert.notEqual(cards[0].editHref,cards[1].editHref);
  assert.equal(publicWorkspaceReviewEntry(publicUpdate,true).editHref,"/admin/moderation?publishedUpdate=15#community-update-15-edit");
  assert.equal(volunteerWorkspaceReviewEntry(volunteer,"other@example.test",true).editHref,"");
});

test("shared lists are bounded and leave their inputs unchanged", () => {
  const rows = Array.from({ length: 30 }, (_, i) => ({ href: `/evidence/${i}`, date: String(100 + i) }));
  const latest = newestWorkspaceEntries(rows);
  assert.equal(latest.length, 24);
  assert.equal(latest[0].href, "/evidence/29");
  assert.equal(rows[0].href, "/evidence/0");
});
