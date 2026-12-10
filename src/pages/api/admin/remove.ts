export const prerender = false;

import { adminDb, canUseSourceDataTools, forbiddenAdminResponse, requireAdmin } from "../../../lib/adminAuth";
import { ensureUnifiedPeopleTables } from "../../../lib/unifiedPeople";

export async function POST({ request }) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;
  if (!canUseSourceDataTools(auth.session)) return forbiddenAdminResponse();

  let redirectTo = "/admin";
  try {
    const form = await request.formData();
    const entityType = String(form.get("entityType") || "").trim();
    const entityKey = String(form.get("entityKey") || "").trim();
    const confirmed = String(form.get("confirmRemove") || "") === "yes";
    redirectTo = safeRedirectPath(form.get("redirectTo")) || "/admin";

    if (!["candidate", "representative"].includes(entityType)) {
      throw new Error("Choose a candidate or legislator profile.");
    }
    if (!entityKey) throw new Error("Profile identifier is required.");
    if (!confirmed) throw new Error("Confirm the removal before submitting.");

    const result = await removeSourceProfile(entityType, entityKey);
    const destination = entityType === "candidate" ? "/candidates" : "/people";

    return redirectWithMessage(
      destination,
      `${result.label} removed from public results. ${result.changed} source row${result.changed === 1 ? "" : "s"} changed.`,
    );
  } catch (error) {
    return redirectWithError(redirectTo, error?.message || "Unable to remove profile.");
  }
}

async function removeSourceProfile(entityType, entityKey) {
  const db = adminDb();
  if (!db) throw new Error("D1 database binding is not configured.");
  const key = String(entityKey);

  if (entityType === "candidate") {
    await ensureUnifiedPeopleTables(db);
    const person = await db
      .prepare(
        `SELECT id, filer_entity_number
         FROM d1_people
         WHERE filer_entity_number = ?
            OR slug = ?
            OR CAST(id AS TEXT) = ?
         LIMIT 1`,
      )
      .bind(key, key, key)
      .first();
    const candidate = await db
      .prepare(
        `SELECT filer_entity_number
         FROM candidates
         WHERE filer_entity_number = ? OR slug = ?
         LIMIT 1`,
      )
      .bind(key, key)
      .first();
    const candidateFiler =
      candidate?.filer_entity_number || person?.filer_entity_number || key;

    const sourceChanged = await runSourceUpdate(
      db,
      `DELETE FROM candidates
       WHERE filer_entity_number = ? OR slug = ?`,
      [candidateFiler, key],
    );

    const roleChanged = await runSourceUpdate(
      db,
      `DELETE FROM d1_person_candidate_roles
       WHERE filer_entity_number = ?
          OR (? IS NOT NULL AND person_id = ?)`,
      [candidateFiler, person?.id ?? null, person?.id ?? null],
    );
    const personChanged = await runSourceUpdate(
      db,
      `UPDATE d1_people
       SET is_2026_candidate = 0,
           updated_at = CURRENT_TIMESTAMP
       WHERE filer_entity_number = ?
          OR slug = ?
          OR CAST(id AS TEXT) = ?`,
      [candidateFiler, key, key],
    );
    const changed = sourceChanged + roleChanged + personChanged;
    if (!changed) throw new Error("No matching candidate profile was removed.");
    return { changed, label: "Candidate" };
  }

  await ensureUnifiedPeopleTables(db);
  const personid = /^\d+$/.test(key) ? Number(key) : null;
  const person = await db.prepare(
    `SELECT id, gc_personid FROM d1_people WHERE ${personid ? "gc_personid = ?" : "slug = ? COLLATE NOCASE"}`,
  ).bind(personid || key).first();
  if (!person) throw new Error("No matching legislator profile was found.");

  const statements = [
    db.prepare(`UPDATE d1_person_legislator_roles SET active=0, updated_at=CURRENT_TIMESTAMP
      WHERE person_id=? AND active=1 AND legislativebody IN ('H','S')`).bind(person.id),
    db.prepare(`UPDATE d1_people SET is_current_legislator=0, updated_at=CURRENT_TIMESTAMP
      WHERE id=? AND is_current_legislator=1`).bind(person.id),
  ];
  if (person.gc_personid) {
    statements.push(db.prepare(`UPDATE d1_legislators SET active=0 WHERE personid=? AND active=1`).bind(person.gc_personid));
  }
  const results = await db.batch(statements);
  const changed = results.reduce((sum, result) => sum + (result.meta?.changes ?? 0), 0);
  if (!changed) throw new Error("No active legislator role was found.");
  return { changed, label: "Legislator" };
}

async function runSourceUpdate(db, sql, params) {
  const result = await db.prepare(sql).bind(...params).run();
  return result.meta?.changes ?? result.changes ?? 0;
}

function safeRedirectPath(value) {
  const path = String(value || "").trim();
  if (!path.startsWith("/") || path.startsWith("//")) return "";
  return path;
}

function redirectWithMessage(path, message) {
  const url = new URL(path, "https://nhdeservesbetter.com");
  url.searchParams.set("message", message);
  return new Response(null, {
    status: 303,
    headers: {
      Location: url.pathname + url.search,
    },
  });
}

function redirectWithError(path, message) {
  const url = new URL(path, "https://nhdeservesbetter.com");
  url.searchParams.set("error", message);
  return new Response(null, {
    status: 303,
    headers: {
      Location: url.pathname + url.search,
    },
  });
}
