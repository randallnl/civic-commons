import { filterLegislativeRecordsByWard, normalizeWardNumber, wardOptionsFor } from "./legislativeSearch.js";

export const POSTCARD_VOTE_YEAR = 2026;

// Pinned to specific floor motions. An earlier passage vote and a later vote
// on a veto or Senate changes are not interchangeable.
export const POSTCARD_BILLS = [
  { code: "CACR25", title: "Constitutional protection for the right to marry", calls: [
    { body: "H", sequence: 215, motion: "Reject the proposed amendment", note: "A Nay opposed rejecting the amendment; it was not a final vote to adopt it." },
  ] },
  { code: "HB1442", title: "Classification by sex in certain facilities and programs", calls: [
    { body: "H", sequence: 316, motion: "Override the governor’s veto" },
    { body: "S", sequence: 54, motion: "Pass the bill with an amendment" },
  ] },
  { code: "SB552", title: "Classification by sex in certain circumstances", calls: [
    { body: "H", sequence: 327, motion: "Override the governor’s veto" },
    { body: "S", sequence: 77, motion: "Override the governor’s veto" },
  ] },
  { code: "HB1165", title: "Gender designation on state-issued identification", calls: [],
    note: "The House Transportation Committee voted 11–5 to recommend rejecting the bill. The General Court lists no floor roll call.",
    source: "https://gc.nh.gov/bill_status/billinfo.aspx?id=1653&inflect=2" },
  { code: "HB1564", title: "Removing references to gender identity from state law", calls: [],
    note: "The House rejected the bill by voice vote. Individual votes weren’t recorded in a floor roll call.",
    source: "https://gc.nh.gov/bill_status/billinfo.aspx?id=1617&inflect=2" },
  { code: "HB1792", title: "Prohibiting certain instruction on discrimination", calls: [
    { body: "H", sequence: 285, motion: "Agree to the Senate’s changes" },
    { body: "H", sequence: 89, motion: "Pass the bill" },
    { body: "S", sequence: 64, motion: "Adopt a floor amendment", note: "This roll call was on the amendment, not final passage." },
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
      district: clean(vote.district), current: Boolean(rep), label: clean(vote.vote_label) || "Unknown" });
  }
  return rows.sort((a, b) => a.name.localeCompare(b.name));
}
