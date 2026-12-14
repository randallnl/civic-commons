export const workspaceHome = "/workspace";

export function workspaceView(value, { canContribute, canReview }) {
  if (value === "town" && canContribute) return "town";
  if (value === "work" && canContribute) return "work";
  if (value === "review" && canReview) return "review";
  return "overview";
}

export function workspaceHref(view, town) {
  const params = new URLSearchParams();
  if (view && view !== "overview") params.set("view", view);
  if (town) params.set("town", String(town));
  return `${workspaceHome}${params.size ? `?${params}` : ""}`;
}

const notOwn = (owner, email) => String(owner || "").trim().toLowerCase() !== String(email || "").trim().toLowerCase();

export function workspaceReviewEntries({ updates = [], profiles = [], meetings = [] }, email) {
  return newestWorkspaceEntries([
    ...updates.filter(row => row.status === "pending" && !row.duplicate_of && notOwn(row.owner, email)).map(row => ({
      href: `/volunteer/evidence/${row.id}`, title: row.title || row.display_name, type: "Person update", context: row.community_name, date: row.updated_at,
    })),
    ...profiles.filter(row => row.status === "pending" && notOwn(row.submitted_by, email)).map(row => ({
      href: `/admin/local-changes/${row.id}`, title: row.display_name, type: "Profile or role change", date: row.created_at,
    })),
    ...meetings.filter(row => row.status === "pending" && notOwn(row.submitted_by, email)).map(row => ({
      href: `/volunteer/meeting-submissions/${row.id}`, title: row.title || "Meeting decision", type: "Meeting decision", context: row.body_name, date: row.created_at,
    })),
  ]);
}

export function newestWorkspaceEntries(entries, limit = 24) {
  return [...entries].sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")) || a.href.localeCompare(b.href)).slice(0, limit);
}
