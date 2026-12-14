import { parse } from "parse5";

export const HOUSE_MAIL_SOURCE = "https://www.gc.nh.gov/house/committees/links.aspx?id=11&x=3";
export const SENATE_MAIL_SOURCE = "https://www.gc.nh.gov/senate/members/senate_roster.aspx";

// Verified against the 170th General Court's public Senate roster on 2026-12-14.
// Production cannot reliably fetch that site, so rendering must not depend on it.
const senateRoster = [
  [1, "David Rochefort", "david.rochefort", "421J", true],
  [2, "Kurt Webber", "kurt.webber", "107"],
  [3, "Mark McConkey", "mark.mcconkey", "421H", true],
  [4, "David Watters", "david.watters", "106"],
  [5, "Suzanne Prentiss", "suzanne.prentiss", "115"],
  [6, "James Gray", "james.gray", "421I", true],
  [7, "Rebecca Harned", "rebecca.harned", "421B", true],
  [8, "Jim Creighton", "jim.creighton", "421L", true, ["James Creighton"]],
  [9, "Matthew McLaughlin", "matthew.mclaughlin", "421C", true],
  [10, "Donovan Fenton", "donovan.fenton", "302A"],
  [11, "Shannon Chandley", "shannon.chandley", "117"],
  [12, "Carryl Roy", "carryl.roy", "421A", true],
  [13, "Laura Telerski", "laura.telerski", "305A"],
  [14, "Sharon Carson", "sharon.carson", "120"],
  [15, "Tara Reardon", "tara.reardon", "105"],
  [16, "Dian McCarthy", "dian.mccarthy", "124"],
  [17, "Howard Pearl", "howard.pearl", "421P", true],
  [18, "Leonard Bell", "leonard.bell", "107"],
  [19, "Regina Birdsell", "regina.birdsell", "302"],
  [20, "Pat Long", "pat.long", "303A", false, ["Patrick Long"]],
  [21, "Rebecca Perkins Kwoka", "rebecca.perkinskwoka", "301"],
  [22, "Daryl Abbas", "daryl.abbas", "421K", true],
  [23, "Bill Gannon", "william.gannon", "120", false, ["William Gannon"]],
  [24, "Debra Altschiller", "debra.altschiller", "304A"],
];
export const verifiedSenateOffices = new Map(senateRoster.map(([district, name, email, room, annex, aliases = []]) => [district, {
  name, email: `${email}@gc.nh.gov`, aliases,
  lines: [`State House${annex ? " Annex" : ""}, Room ${room}`, annex ? "25 Capitol Street" : "107 North Main Street", "Concord, NH 03301"],
  source: SENATE_MAIL_SOURCE,
}]));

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

export function officialPostcardMailing(rep, name, senateOffices = verifiedSenateOffices) {
  if (!name) return null;
  if (rep.chamber === "House") return {
    lines: [`Representative ${name}`, "State House – House Member Mail", "107 North Main Street", "Concord, NH 03301"],
    source: HOUSE_MAIL_SOURCE,
  };
  if (rep.chamber !== "Senate") return null;
  const office = senateOffices.get(Number(rep.raw_district));
  const email = clean(rep.email).toLowerCase();
  if (!office || (![office.name, ...(office.aliases || [])].some(alias => nameKey(alias) === nameKey(name)) && (!email || email !== office.email))) return null;
  return { lines: [`Senator ${office.name}`, ...office.lines], source: office.source };
}
