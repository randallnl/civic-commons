const COUNTY_IMAGE_FILES = {
  belknap: "belmont nh.jpg",
  carroll: "north conway.jpg",
  cheshire: "keene.jpeg",
  coos: "berlin.webp",
  grafton: "bath nh.jpg",
  hillsborough: "manchester nh.webp",
  merrimack: "concord nh.webp",
  rockingham: "exeter nh.png",
  strafford: "rochester.jpg",
  sullivan: "claremont.webp",
};

const TOWN_IMAGE_FILES = {
  milford: "community/milford-nh-downtown-oval-73b9adcb.png",
};

export function communityImageUrl(community = {}) {
  const townFilename = townImageFilename(community);
  if (townFilename) return assetUrl(townFilename);

  return countyImageUrl(countyForCommunity(community));
}

export function countyImageUrl(county = "") {
  const filename = COUNTY_IMAGE_FILES[normalizeCounty(county)];
  if (!filename) return "";

  return assetUrl(filename);
}

function assetUrl(filename = "") {
  return `/api/organization-assets/${filename
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/")}`;
}

function townImageFilename(community = {}) {
  const values = [
    community.name,
    community.town,
    community.townName,
    community.town_name,
    community.slug,
    community.townsRepresented,
    community.towns,
    community.towns_represented,
  ].flat();

  for (const value of values) {
    const filename = TOWN_IMAGE_FILES[normalizeTown(value)];
    if (filename) return filename;
  }

  return "";
}

export function countyForCommunity(community = {}) {
  return firstCounty([
    community.county,
    community.countyName,
    community.county_name,
    community.county_slug,
    community.slug,
    community.label,
    ...(community.districts || []),
    ...(community.communities || []),
    ...(community.relatedDistricts || []),
    ...(community.representatives || []),
    ...(community.reps || []),
    ...(community.legislators || []),
  ]);
}

function firstCounty(values = []) {
  for (const value of values.flat()) {
    const county = extractCounty(value);
    if (county) return county;
  }

  return "";
}

function extractCounty(value = "") {
  if (!value) return "";

  if (typeof value === "object") {
    return firstCounty([
      value.county,
      value.countyName,
      value.county_name,
      value.county_slug,
      value.slug,
      value.label,
      value.district_label,
      value.districtLabel,
    ]);
  }

  const normalized = normalizeCounty(value);
  if (COUNTY_IMAGE_FILES[normalized]) return titleCounty(normalized);

  const match = String(value)
    .toLowerCase()
    .match(/(belknap|carroll|cheshire|coos|grafton|hillsborough|merrimack|rockingham|strafford|sullivan)/);

  return match ? titleCounty(match[1]) : "";
}

function normalizeCounty(value = "") {
  return String(value)
    .toLowerCase()
    .replace(/\bcounty\b/g, "")
    .replace(/[^a-z]+/g, " ")
    .trim()
    .split(/\s+/)[0] || "";
}

function normalizeTown(value = "") {
  return String(value)
    .toLowerCase()
    .replace(/\b(?:town of|new hampshire|nh)\b/g, "")
    .replace(/[^a-z]+/g, " ")
    .trim();
}

function titleCounty(value = "") {
  return `${value.slice(0, 1).toUpperCase()}${value.slice(1)}`;
}
