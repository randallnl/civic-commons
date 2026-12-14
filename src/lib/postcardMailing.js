import { parse } from "parse5";

export const HOUSE_MAIL_SOURCE = "https://www.gc.nh.gov/house/committees/links.aspx?id=11&x=3";
export const SENATE_MAIL_SOURCE = "https://www.gc.nh.gov/senate/members/senate_roster.aspx";

const clean = (value) => String(value ?? "").replace(/\s+/g, " ").trim();
const nameKey = (value) => clean(value).normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const attr = (node, name) => node.attrs?.find((item) => item.name === name)?.value || "";
const hasClass = (node, value) => attr(node, "class").split(/\s+/).includes(value);
const text = (node) => node.value ?? (node.tagName === "br" ? " " : (node.childNodes || []).map(text).join(""));

function* descendants(node) {
  yield node;
  for (const child of node.childNodes || []) yield* descendants(child);
}

export function parseSenateMailingDirectory(html) {
  const offices = new Map();
  for (const card of descendants(parse(html))) {
    if (!hasClass(card, "card")) continue;
    const nodes = [...descendants(card)];
    const heading = nodes.find((node) => node.tagName === "h5" && hasClass(node, "card-header"));
    const member = heading && clean(text(heading)).match(/^District\s+(\d{1,2})\s*[-–]\s*Senator\s+(.+)$/i);
    const district = Number(member?.[1]);
    if (!member || district < 1 || district > 24 || offices.has(district)) continue;
    const columns = nodes.filter((node) => hasClass(node, "col-md-5"));
    const address = columns[0] && clean(text(columns[0])).match(/^(State House(?: Annex)?|Legislative Office Building),?\s+Room\s+([\da-z-]+)\s+(\d+\s+[^,]+?\s+(?:Street|Avenue|Road))\s*,?\s+Concord\s*,?\s+NH\s+(03301(?:-\d{4})?)\b/i);
    if (!address) continue;
    const [, building, room, printedStreet, zip] = address;
    // Only known legislative campus addresses; never reuse personal address fields.
    const knownStreets = {
      "state house": "107 North Main Street",
      "state house annex": "25 Capitol Street",
      "legislative office building": "33 North State Street",
    };
    const buildingKey = building.toLowerCase();
    const street = knownStreets[buildingKey];
    // Some roster entries mistype the street as North State even though they
    // name the State House. Keep the roster's room and the verified building address.
    // https://gc.nh.gov/Senate/clerk/clerk.aspx
    const streetMatches = street?.toLowerCase() === printedStreet.toLowerCase();
    if (!streetMatches && !(buildingKey === "state house" && /^107 North State Street$/i.test(printedStreet))) continue;
    const email = columns[1] && [...descendants(columns[1])].map((node) => attr(node, "href"))
      .find((href) => /^mailto:[^@\s]+@(?:gc\.nh\.gov|leg\.state\.nh\.us)$/i.test(href));
    offices.set(district, {
      name: member[2], email: email?.slice(7).toLowerCase() || "",
      lines: [`${building}, Room ${room}`, street, `Concord, NH ${zip}`],
      source: SENATE_MAIL_SOURCE,
    });
  }
  return offices;
}

let directory;
let expiresAt = 0;

export async function loadSenateMailingDirectory() {
  if (directory && Date.now() < expiresAt) return directory;
  try {
    const response = await fetch(SENATE_MAIL_SOURCE, { signal: AbortSignal.timeout(2500) });
    if (!response.ok) throw new Error("Senate directory unavailable");
    const offices = parseSenateMailingDirectory(await response.text());
    if (!offices.size) throw new Error("No official office addresses found");
    directory = offices;
    expiresAt = Date.now() + 60 * 60 * 1000;
  } catch {
    if (Date.now() >= expiresAt) {
      directory = new Map();
      expiresAt = Date.now() + 60 * 1000;
    }
  }
  return directory;
}

export function officialPostcardMailing(rep, name, senateOffices) {
  if (!name) return null;
  if (rep.chamber === "House") return {
    lines: [`Representative ${name}`, "State House – House Member Mail", "107 North Main Street", "Concord, NH 03301"],
    source: HOUSE_MAIL_SOURCE,
  };
  if (rep.chamber !== "Senate") return null;
  const office = senateOffices.get(Number(rep.raw_district));
  const email = clean(rep.email).toLowerCase();
  if (!office || (nameKey(office.name) !== nameKey(name) && (!email || email !== office.email))) return null;
  return { lines: [`Senator ${office.name}`, ...office.lines], source: office.source };
}
