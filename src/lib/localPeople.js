import { z } from "zod";
import { camelRow, localToday, searchName } from "./localDirectory.js";
import { LocalGovernmentError } from "./localGovernmentValidation.js";

const optionalUrl = z.union([z.literal(""), z.url({ protocol: /^https?$/ }).max(2048)]).default("");
const profileSchema = z.object({
  personId: z.number().int().positive().optional(),
  displayName: z.string().trim().min(2).max(160),
  firstName: z.string().trim().max(100).default(""), lastName: z.string().trim().max(100).default(""),
  bio: z.string().trim().max(5000).default(""), bioSourceUrl: optionalUrl,
  email: z.union([z.literal(""), z.email()]).default(""), phone: z.string().trim().max(100).default(""),
  websiteUrl: optionalUrl, photoUrl: optionalUrl,
  sourceUrl: z.url({ protocol: /^https?$/ }).max(2048), verifiedOn: z.iso.date(),
  searchedName: z.string().default(""), distinctPersonReason: z.string().trim().max(1000).default(""),
}).strict();

export async function findLocalPersonMatches(db, query) {
  const tokens = searchName(query).split(" ").filter(Boolean);
  if (!tokens.length) return [];
  const last = tokens.at(-1);
  const result = await db.prepare(`SELECT id, display_name, firstname, lastname, name_aliases, slug,
    gc_personid, filer_entity_number, is_current_legislator, is_2026_candidate,
    profile_bio, profile_bio_source_url, profile_verified_on, profile_source_url,
    email, phone, website_url, photo_url
    FROM d1_people WHERE lower(display_name) LIKE ? OR lower(COALESCE(name_aliases, '')) LIKE ?
    ORDER BY display_name COLLATE NOCASE LIMIT 100`).bind(`%${last}%`, `%${last}%`).all();
  return result.results.map(camelRow).sort((a, b) =>
    Number(searchName(b.displayName) === searchName(query)) - Number(searchName(a.displayName) === searchName(query))).slice(0, 20);
}

export function parseLocalPersonProfile(input) {
  const parsed = profileSchema.safeParse(input);
  if (!parsed.success) throw new LocalGovernmentError(parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
  const p = parsed.data;
  if (p.verifiedOn > localToday()) throw new LocalGovernmentError("The verification date cannot be in the future.");
  if (p.bio && !p.bioSourceUrl) throw new LocalGovernmentError("Add a source for the biography.");
  return p;
}

export async function saveLocalPerson(db, input) {
  const p = parseLocalPersonProfile(input);
  let personId = p.personId;
  if (!personId) {
    if (searchName(p.searchedName) !== searchName(p.displayName)) throw new LocalGovernmentError("Search for the person's full name before creating a profile.");
    const matches = await findLocalPersonMatches(db, p.displayName);
    if (matches.length && p.distinctPersonReason.length < 15) {
      const error = new LocalGovernmentError("Possible existing profiles found. Select one, or explain why this is a different person.", 409);
      error.matches = matches;
      throw error;
    }
    const base = searchName(p.displayName).replaceAll(" ", "-");
    if (!base) throw new LocalGovernmentError("Provide a name that can be used in a profile URL.");
    const slug = matches.length ? `${base}-${crypto.randomUUID().slice(0, 8)}` : base;
    try {
      const row = await db.prepare(`INSERT INTO d1_people (display_name, firstname, lastname, slug, profile_bio, profile_bio_source_url,
          email, phone, website_url, photo_url, profile_source_url, profile_verified_on, source)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`)
        .bind(p.displayName, p.firstName, p.lastName, slug, p.bio, p.bioSourceUrl, p.email, p.phone, p.websiteUrl, p.photoUrl,
          p.sourceUrl, p.verifiedOn, p.distinctPersonReason ? `local-intake: ${p.distinctPersonReason}` : "local-intake").first();
      personId = row.id;
    } catch (error) {
      if (/UNIQUE constraint/.test(error.message)) throw new LocalGovernmentError("A matching profile was just created. Search again and use that person.", 409);
      throw error;
    }
  } else {
    const result = await db.prepare(`UPDATE d1_people SET display_name = ?, firstname = ?, lastname = ?, profile_bio = ?, profile_bio_source_url = ?,
      email = ?, phone = ?, website_url = ?, photo_url = ?, profile_source_url = ?, profile_verified_on = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? RETURNING id`)
      .bind(p.displayName, p.firstName, p.lastName, p.bio, p.bioSourceUrl, p.email, p.phone, p.websiteUrl, p.photoUrl, p.sourceUrl, p.verifiedOn, personId).first();
    if (!result) throw new LocalGovernmentError("Person not found.", 404);
  }
  const row = await db.prepare("SELECT id, display_name, slug FROM d1_people WHERE id = ?").bind(personId).first();
  return camelRow(row);
}
