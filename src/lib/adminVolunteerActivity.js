export const activityTypes = {
  evidence: "Evidence update",
  profile: "Profile or role update",
  meeting: "Meeting decision",
};

export const activityStatuses = {
  pending: "Pending review",
  needs_changes: "Needs changes",
  published: "Published",
  rejected: "Rejected",
  withdrawn: "Withdrawn",
};

const detailPaths = {
  evidence: "/volunteer/evidence/",
  profile: "/admin/local-changes/",
  meeting: "/volunteer/meeting-submissions/",
};

export function activityFilters(params) {
  const selected = (key, options) => {
    const value = params.get(key);
    return value && Object.hasOwn(options, value) ? value : "";
  };
  const cursor = params.get("before") || "";
  const [date, kind, id] = cursor.split("|");
  const before = /^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(date)
    && Object.hasOwn(activityTypes, kind) && /^[1-9]\d{0,14}$/.test(id)
    ? [date, kind, Number(id)] : null;
  const author = Number(params.get("volunteer"));
  return {
    kind: selected("type", activityTypes),
    status: selected("status", activityStatuses),
    author: Number.isSafeInteger(author) && author > 0 ? author : 0,
    before,
  };
}

const activity = `
  SELECT e.id, 'evidence' AS kind, e.owner AS author, e.status,
         COALESCE((SELECT h.occurred_at FROM volunteer_evidence_history h
           WHERE h.evidence_id = e.id AND h.status = 'pending' ORDER BY h.version DESC LIMIT 1), e.created_at) AS created_at,
         COALESCE(NULLIF(json_extract(e.draft_json, '$.title'), ''), p.display_name) AS title,
         c.name AS context
  FROM volunteer_evidence e
  JOIN d1_people p ON p.id = e.person_id
  JOIN local_communities c ON c.id = e.community_id
  WHERE e.status <> 'draft'
  UNION ALL
  SELECT s.id, 'profile', s.submitted_by, s.status, s.created_at, p.display_name,
         CASE s.kind WHEN 'profile' THEN 'Profile' WHEN 'office-role' THEN 'Office role' ELSE 'Candidate role' END
  FROM local_change_submissions s JOIN d1_people p ON p.id = s.person_id
  UNION ALL
  SELECT s.id, 'meeting', s.submitted_by, s.status, s.created_at,
         COALESCE(NULLIF(json_extract(s.proposed_json, '$.title'), ''), 'Meeting decision'), b.name
  FROM local_decision_submissions s
  LEFT JOIN local_governing_bodies b ON b.id = json_extract(s.proposed_json, '$.governingBodyId')
`;

export async function listVolunteerActivity(db, session, params) {
  if (session?.role !== "super_admin") {
    throw Object.assign(new Error("Administrator access required."), { status: 403 });
  }
  const filters = activityFilters(params);
  const limit = 30;
  const [page, authors] = await Promise.all([
    db.prepare(`
      WITH activity AS (${activity})
      SELECT a.id, a.kind, a.created_at, a.title, a.context, v.id AS volunteer_id,
             COALESCE(NULLIF(v.name, ''), v.email) AS volunteer,
             CASE a.status WHEN 'approved' THEN 'published' ELSE a.status END AS status
      FROM activity a JOIN volunteer_reviewers v ON v.email = a.author
      WHERE v.role <> 'super_admin'
        AND (?1 = 0 OR v.id = ?1)
        AND (?2 = '' OR a.kind = ?2)
        AND (?3 = '' OR a.status = ?3 OR (?3 = 'published' AND a.status = 'approved'))
        AND (?4 IS NULL OR (a.created_at, a.kind, a.id) < (?4, ?5, ?6))
      ORDER BY a.created_at DESC, a.kind DESC, a.id DESC LIMIT ?7
    `).bind(filters.author, filters.kind, filters.status,
      ...(filters.before || [null, null, null]), limit + 1).all(),
    db.prepare(`
      WITH activity AS (${activity})
      SELECT v.id, COALESCE(NULLIF(v.name, ''), v.email) AS name, COUNT(*) AS submissions
      FROM activity a JOIN volunteer_reviewers v ON v.email = a.author
      WHERE v.role <> 'super_admin'
      GROUP BY v.id ORDER BY name COLLATE NOCASE, v.id
    `).all(),
  ]);
  const rows = page.results.slice(0, limit).map(row => ({
    ...row,
    href: detailPaths[row.kind] + row.id,
  }));
  const last = rows.at(-1);
  return {
    rows, authors: authors.results,
    next: page.results.length > limit ? [last.created_at, last.kind, last.id].join("|") : "",
  };
}
