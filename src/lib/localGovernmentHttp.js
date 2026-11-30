import { getLocalGovernmentRecords, getPersonGovernmentRoles, saveLocalGovernmentRecord } from "./localGovernment.js";
import { LocalGovernmentError } from "./localGovernmentValidation.js";
import { findLocalPersonMatches, saveLocalPerson } from "./localPeople.js";

// The initial infrastructure API uses existing source-data permissions.
// Volunteer submissions and publication controls are a later workflow.
export function createLocalGovernmentHandlers({ requireAdmin, canManage, getDb }) {
  async function handle(request, write) {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;
    if (!canManage(auth.session)) return json({ error: "Your admin role cannot manage local-government records." }, 403);
    try {
      const db = getDb();
      if (write) {
        const origin = request.headers.get("Origin");
        if (origin && origin !== new URL(request.url).origin) return json({ error: "Cross-origin updates are not allowed." }, 403);
        if (request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
          return json({ error: "Send local-government records as application/json." }, 415);
        }
        const body = await readJson(request);
        if (!body || typeof body !== "object" || Array.isArray(body)) throw new LocalGovernmentError("Send a record object.");
        const { entityType, ...data } = body;
        const record = entityType === "person" ? await saveLocalPerson(db, data) : await saveLocalGovernmentRecord(db, entityType, data);
        return json({ entityType, record }, data.id || data.personId && entityType === "person" ? 200 : 201);
      }
      const params = new URL(request.url).searchParams;
      if (params.has("peopleQuery")) return json({ people: await findLocalPersonMatches(db, (params.get("peopleQuery") || "").slice(0, 160)) });
      if (params.has("personId")) {
        const result = await getPersonGovernmentRoles(db, Number(params.get("personId")));
        return result ? json(result) : json({ error: "Person not found." }, 404);
      }
      const entityType = params.get("entityType") || "community";
      const limit = params.has("limit") ? Number(params.get("limit")) : 100;
      const offset = params.has("offset") ? Number(params.get("offset")) : 0;
      const records = await getLocalGovernmentRecords(db, entityType, {
        communitySlug: params.get("community") || "londonderry-nh", limit, offset,
      });
      return json({ entityType, records, limit, offset });
    } catch (error) {
      if (error instanceof LocalGovernmentError) return json({ error: error.message, ...(error.matches ? { matches: error.matches } : {}) }, error.status);
      console.error("Unable to process local-government record:", error);
      return json({ error: "Local-government records are temporarily unavailable. Please try again shortly." }, 500);
    }
  }
  return {
    GET: ({ request }) => handle(request, false),
    POST: ({ request }) => handle(request, true),
  };
}

async function readJson(request) {
  const maxBytes = 16_384;
  if (Number(request.headers.get("Content-Length")) > maxBytes) throw new LocalGovernmentError("Record exceeds 16 KB.", 413);
  if (!request.body) throw new LocalGovernmentError("Send a record object.");
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let length = 0;
  let body = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > maxBytes) {
        await reader.cancel();
        throw new LocalGovernmentError("Record exceeds 16 KB.", 413);
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
  } finally {
    reader.releaseLock();
  }
  try { return JSON.parse(body); }
  catch { throw new LocalGovernmentError("Send valid JSON."); }
}

function json(body, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}
