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
const excerpt = (value = "") => {
  const text = String(value || "").trim();
  return text.length > 500 ? `${text.slice(0, 500).trimEnd()}…` : text;
};

export function publicWorkspaceReviewEntry(update, published = false) {
  const href = `/admin/moderation${published ? `?publishedUpdate=${update.id}` : ""}#community-update-${update.id}`;
  return {
    href, editHref: `${href}-edit`, type: "Community update", submissionSource: "Public submission",
    title: update.entityName || update.entityKey || "Community update",
    contributor: update.displayName, date: published ? update.reviewed_at || update.createdAt : update.createdAt,
    dateLabel: published ? "Published" : "Submitted",
    excerpt: excerpt(update.comment), source: update.linkUrl, photo: update.photoUrl,
    photoCount: update.photoUrls?.length,
  };
}

export function workspaceReviewEntries({ updates = [], profiles = [], meetings = [] }, email) {
  return newestWorkspaceEntries([
    ...updates.filter(row => row.status === "pending" && !row.duplicate_of && notOwn(row.owner, email)).map(row => volunteerWorkspaceReviewEntry(row, email)),
    ...profiles.filter(row => row.status === "pending" && notOwn(row.submitted_by, email)).map(row => ({
      href: `/admin/local-changes/${row.id}`, title: row.display_name, type: "Profile or role change", date: row.created_at, excerpt: excerpt(row.excerpt),
    })),
    ...meetings.filter(row => row.status === "pending" && notOwn(row.submitted_by, email)).map(row => ({
      href: `/volunteer/meeting-submissions/${row.id}`, title: row.title || "Meeting decision", type: "Meeting decision", context: row.body_name, date: row.created_at,
      eventDate: row.meeting_date, excerpt: excerpt(row.excerpt), source: row.source_url,
    })),
  ]);
}

export function pendingCommunityReviewEntries({updates=[],publicUpdates=[]},email) {
  return newestWorkspaceEntries([
    ...workspaceReviewEntries({updates},email),
    ...publicUpdates.map(update => publicWorkspaceReviewEntry(update)),
  ],36);
}

export function volunteerWorkspaceReviewEntry(row, email, published = false) {
  return {
      href: `/volunteer/evidence/${row.id}`, title: row.display_name || row.title, type: "Community update", submissionSource: "Volunteer submission",
      context: [row.community_name,row.role_label].filter(Boolean).join(" · "),
      contributor: row.contributor, date: published ? row.published_at : row.updated_at, dateLabel: published ? "Published" : "Updated", eventDate: row.event_date,
      excerpt: excerpt(row.excerpt || row.title), source: row.source_url,
      photo: /^[a-f0-9-]{36}$/.test(row.photo_id || "") ? `/api/evidence-files/${row.photo_id}?inline=1` : "",
      photoCount: row.photo_count, themes: row.themes_json ? JSON.parse(row.themes_json) : [],
      previewHref: `/volunteer/evidence/${row.id}/preview?version=${row.version}${published ? "&published=1" : ""}`,
      editHref: notOwn(row.owner, email) ? `/volunteer/evidence/${row.id}?edit=${published ? "published" : "1"}#edit-update` : "",
  };
}

export function newestWorkspaceEntries(entries, limit = 24) {
  return [...entries].sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")) || a.href.localeCompare(b.href)).slice(0, limit);
}
