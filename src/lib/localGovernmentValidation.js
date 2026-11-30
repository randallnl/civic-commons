import { z } from "zod";

const id = z.number().int().positive();
const label = z.string().trim().min(1).max(200);
const slug = z.string().trim().min(1).max(160).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const date = z.iso.date();
const optionalDate = date.nullable().default(null);
const optionalText = z.string().trim().max(2000).nullable().default(null);
const source = {
  sourceUrl: z.url({ protocol: /^https?$/ }).max(2048),
  sourceNote: optionalText,
};

const schemas = {
  community: z.object({
    slug, name: label, state: z.string().regex(/^[A-Z]{2}$/),
    county: label.nullable().default(null), ...source,
  }),
  "governing-body": z.object({
    communityId: id, slug, name: label,
    jurisdictionType: z.enum(["municipal", "school_district"]), ...source,
  }),
  office: z.object({
    governingBodyId: id, slug, title: label,
    selectionMethod: z.enum(["elected", "appointed"]), ...source,
  }),
  election: z.object({
    governingBodyId: id, slug, name: label, electionDate: date,
    electionType: z.enum(["regular", "special", "primary", "runoff"]), ...source,
  }),
  contest: z.object({
    governingBodyId: id, electionId: id, officeId: id, slug, name: label,
    seatsAvailable: id, termKind: z.enum(["full", "unexpired"]),
    termStart: optionalDate, termEnd: optionalDate, ...source,
  }),
  "office-role": z.object({
    personId: id, officeId: id, seatLabel: label.nullable().default(null),
    status: z.enum(["upcoming", "current", "former"]),
    entryMethod: z.enum(["elected", "appointed"]),
    termKind: z.enum(["full", "unexpired"]),
    termStart: optionalDate, termEnd: optionalDate,
    serviceStart: optionalDate, serviceEnd: optionalDate,
    termEndMonth: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/).nullable().default(null),
    verifiedOn: optionalDate, ...source,
  }),
  "candidate-role": z.object({
    personId: id, contestId: id,
    status: z.enum(["announced", "filed", "withdrawn", "disqualified", "elected", "not_elected"]),
    votesReceived: z.number().int().nonnegative().nullable().default(null), verifiedOn: optionalDate, ...source,
  }),
  vacancy: z.object({
    officeId: id, seatLabel: label.nullable().default(null), positionsVacant: id,
    vacantFrom: date, vacantUntil: optionalDate, ...source,
  }),
};

export class LocalGovernmentError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.name = "LocalGovernmentError";
    this.status = status;
  }
}

export function parseLocalGovernmentRecord(resource, input) {
  const schema = Object.hasOwn(schemas, resource) ? schemas[resource] : null;
  if (!schema) throw new LocalGovernmentError("Choose a valid local-government record type.");
  const result = schema.extend({ id: id.optional() }).strict().safeParse(input);
  if (!result.success) {
    throw new LocalGovernmentError(result.error.issues.map((issue) =>
      `${issue.path.join(".") || "record"}: ${issue.message}`).join("; "));
  }
  const data = result.data;
  for (const [start, end] of [["termStart", "termEnd"], ["serviceStart", "serviceEnd"], ["vacantFrom", "vacantUntil"]]) {
    if (data[start] && data[end] && data[end] < data[start]) {
      throw new LocalGovernmentError(`${end} must be on or after ${start}.`);
    }
  }
  if (resource === "office-role") {
    if ((data.status === "former") !== (data.serviceEnd !== null)) {
      throw new LocalGovernmentError("Former service requires an end date; current and upcoming service must not have an actual end date.");
    }
    if (data.termStart && data.serviceStart && data.serviceStart < data.termStart) {
      throw new LocalGovernmentError("Service cannot start before the recorded term starts.");
    }
    if (data.termEnd && data.termEndMonth && !data.termEnd.startsWith(data.termEndMonth)) {
      throw new LocalGovernmentError("The term-end date and month must agree.");
    }
  }
  return data;
}

export function parseLocalPersonId(value) {
  const parsed = id.safeParse(value);
  if (!parsed.success) throw new LocalGovernmentError("Choose an existing canonical person ID.");
  return parsed.data;
}
