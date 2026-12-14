import { filterLegislativeRecordsByWard, normalizeWardNumber, wardOptionsFor } from "./legislativeSearch.js";

export const POSTCARD_VOTE_YEAR = 2026;

// One roll call per chamber on passage (including passage as amended) or
// rejection of the measure itself. Excludes vetoes and amendment-only votes.
export const POSTCARD_BILLS = [
  { code: "CACR25", title: "Constitutional protection for the right to marry", calls: [
    { body: "H", sequence: 215, motion: "Inexpedient to Legislate", note: "The motion to reject the proposed amendment passed, 176–162. A Yea supported rejecting it; a Nay opposed rejecting it, but was not a vote to adopt it." },
  ] },
  { code: "HB1442", title: "Classification by sex in certain facilities and programs", calls: [
    { body: "H", sequence: 121, motion: "Pass the bill with an amendment" },
    { body: "S", sequence: 54, motion: "Pass the bill with an amendment" },
  ] },
  { code: "SB552", title: "Classification by sex in certain circumstances", calls: [
    { body: "H", sequence: 266, motion: "Pass the bill" },
    { body: "S", sequence: 40, motion: "Pass the bill" },
  ] },
  { code: "HB1792", title: "Prohibiting certain instruction on discrimination", calls: [
    { body: "H", sequence: 89, motion: "Pass the bill", note: "The Senate recorded votes on an amendment, but not on passage of the bill itself." },
  ] },
];

function clean(value) { return String(value ?? "").trim(); }
const districtLabel = (value) => clean(value).toLowerCase().replace(/[^a-z0-9]+/g, "");
const bodyOf = (value) => ({ h: "H", house: "H", s: "S", senate: "S" })[clean(value).toLowerCase()];
const idKey = (body, id) => `${body}:${clean(id)}`;

export function postcardLookupScope(lookup) {
  const place = lookup?.search?.place || lookup?.civic?.place?.name || lookup?.normalizedInput?.city || "";
  const wardOptions = lookup?.search?.wardOptions || wardOptionsFor(place);
  const ward = normalizeWardNumber(lookup?.search?.wardNumber || lookup?.civic?.ward?.number || "");
  const needsWard = wardOptions.length > 0 && !wardOptions.some((option) => String(option) === ward);
  if (needsWard) return { place, wardOptions, ward, needsWard, reps: [], districts: [] };

  const districts = [...filterLegislativeRecordsByWard(lookup?.matchedDistricts || [], ward)];
  const senate = lookup?.civic?.senate;
  // An explicitly chosen ward’s district mapping takes priority over a civic
  // Senate division tied to the original street address.
  if (senate?.district && !districts.some((d) => d.body === "S")) {
    districts.push({ body: "S", district: senate.district, district_label: senate.districtLabel });
  }
  const senateDistricts = districts.filter((d) => d.body === "S").map((d) => Number(d.district));
  const reps = filterLegislativeRecordsByWard(lookup?.representatives || [], ward).filter((rep) =>
    bodyOf(rep.chamber) !== "S" || !senateDistricts.length || senateDistricts.includes(Number(rep.raw_district))
  );
  return { place, wardOptions, ward, needsWard, reps, districts };
}

export function postcardRollCallRows(data, call, districts, currentReps) {
  if (
    bodyOf(data?.rollCall?.legislativebody) !== call.body ||
    Number(data?.rollCall?.votesequencenumber) !== call.sequence ||
    Number(data?.rollCall?.sessionyear) !== POSTCARD_VOTE_YEAR ||
    clean(data?.rollCall?.condensedbillno).toUpperCase() !== call.code ||
    !Array.isArray(data?.votes) || !data.votes.length
  ) throw new Error("The expected roll call is unavailable.");

  const labels = new Set(districts.filter((d) => d.body === call.body)
    .map((d) => districtLabel(d.district_label)).filter(Boolean));
  const senateDistricts = new Set(districts.filter((d) => d.body === "S")
    .map((d) => Number(d.district)).filter(Boolean));
  const current = new Map();
  for (const rep of currentReps) {
    if (bodyOf(rep.chamber) !== call.body) continue;
    if (clean(rep.employeeno)) current.set(idKey(call.body, rep.employeeno), rep);
  }

  const seen = new Set();
  const rows = [];
  for (const vote of data.votes) {
    const key = idKey(call.body, vote.employeeno);
    if (!clean(vote.employeeno) || seen.has(key)) continue;
    const rep = current.get(key);
    const sameDistrict = bodyOf(vote.chamber) === call.body && (
      labels.has(districtLabel(vote.district)) ||
      (call.body === "S" && senateDistricts.has(Number(vote.raw_district)))
    );
    const name = clean(vote.name || rep?.name);
    if (!name || (!rep && !sameDistrict)) continue;
    seen.add(key);
    rows.push({ name, employee: clean(vote.employeeno), profile: clean(rep?.slug || vote.slug || rep?.personid || vote.personid),
      photo: clean(rep?.photo) || clean(vote.photo),
      district: clean(vote.district), current: Boolean(rep), label: clean(vote.vote_label) || "Unknown" });
  }
  return rows.sort((a, b) => a.name.localeCompare(b.name));
}
