import { DEFAULT_CIVIC_API_BASE, civicApiFetch } from "./civicApi";
import { parseList, parseRepresentative } from "./schemas";

export function repsApiBase() {
  return import.meta.env.REP_LOOKUP_API_BASE || DEFAULT_CIVIC_API_BASE;
}

export async function getRepresentatives({
  apiBase = repsApiBase(),
  q = "",
  body = "",
  chamber = "",
  county = "",
  district = "",
  include = "",
  voteLimit = "",
  limit = 200,
  offset = 0,
  runtimeEnv,
} = {}) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (body) params.set("body", body);
  if (chamber) params.set("chamber", chamber);
  if (county) params.set("county", county);
  if (district) params.set("district", district);
  if (include) params.set("include", include);
  if (voteLimit) params.set("voteLimit", String(voteLimit));
  if (limit) params.set("limit", String(limit));
  if (offset) params.set("offset", String(offset));

  const query = params.toString();
  const response = await civicApiFetch(`${apiBase}/reps${query ? `?${query}` : ""}`, {
    runtimeEnv,
  });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error("Representative directory is unavailable.");
  }

  if (data.error || data.message || data.status === "error") {
    throw new Error("Representative directory is unavailable.");
  }

  return {
    ...data,
    representatives: parseList(
      data.representatives ||
      data.reps ||
      data.people ||
      data.results ||
      [],
      parseRepresentative,
    ),
  };
}

export async function getRepresentative(slugOrId, {
  apiBase = repsApiBase(),
  voteLimit = "",
  term = "",
  body = "",
  runtimeEnv,
} = {}) {
  const params = new URLSearchParams();
  if (voteLimit) params.set("voteLimit", String(voteLimit));
  if (term) params.set("term", String(term));
  if (body) params.set("body", body);
  const query = params.toString();

  const response = await civicApiFetch(`${apiBase}/reps/${encodeURIComponent(slugOrId)}${query ? `?${query}` : ""}`, {
    runtimeEnv,
  });

  if (!response.ok) {
    throw new Error(`Unable to load representative: ${response.status}`);
  }

  const data = await response.json();
  const representative = data.representative || data.rep || data.person;

  return {
    ...data,
    representative: representative
      ? parseRepresentative({
          ...representative,
          voteHistory: data.voteHistory || representative.voteHistory || [],
        })
      : representative,
  };
}

export function repName(rep = {}) {
  return rep.name || [rep.firstname, rep.lastname].filter(Boolean).join(" ");
}

export function repSlug(rep = {}) {
  const value = rep.slug || repName(rep);
  return String(value)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[''`’‘]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
