import { normalizeLegislativeSearchFilters } from "./legislativeSearch.js";

const house = "State Representative";
const senate = "State Senate";

function link(label, filters = {}) {
  const normalized = normalizeLegislativeSearchFilters(filters);
  const params = new URLSearchParams();
  for (const key of ["county", "town", "office", "district"]) {
    if (normalized[key]) params.set(key, normalized[key]);
  }
  return { label, href: `/my-state-rep${params.size ? `?${params}` : ""}#rep-results` };
}

export function communityLegislatorLinks({ kind, name = "", county = "", district = "", senateDistricts = [] } = {}) {
  if (kind === "county" || kind === "town") {
    const area = kind === "town" ? { town: name } : { county: county || name };
    if (!Object.values(area)[0]) return [];
    return [
      link("All state legislators", area),
      link("State House representatives", { ...area, office: house }),
      link("State senators", { ...area, office: senate }),
    ];
  }
  if (kind === "house" && county && district) {
    const related = [...new Set(senateDistricts.map(Number).filter((number) =>
      Number.isInteger(number) && number >= 1 && number <= 24
    ))].sort((a, b) => a - b);
    return [
      link(`House District ${district} representatives`, { county, district, office: house }),
      ...related.map((number) => link(`Senate District ${number} senator`, { district: number, office: senate })),
      link(`All state legislators for ${county} County`, { county }),
    ];
  }
  if (kind === "senate" && district) {
    return [link(`Senate District ${district} senator`, { district, office: senate })];
  }
  return [];
}
