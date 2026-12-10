const number = value => /^\d+$/.test(String(value ?? "").trim()) && Number.isSafeInteger(Number(value)) && Number(value) > 0
  ? Number(value) : null;
const key = (chamber, county, district) =>
  [chamber, chamber === "H" ? number(county) : "", number(district)].join(":");

function indexBy(rows, field) {
  const index = new Map();
  for (const row of rows) {
    const id = number(row[field]);
    if (id) index.set(id, [...(index.get(id) || []), row]);
  }
  return index;
}

export function auditLegislatorRoster(source, people, roles, districts) {
  const gc = indexBy(people, "gc_personid");
  const employee = indexBy(people, "employeeno");
  const sourceGc = indexBy(source, "personid");
  const sourceEmployee = indexBy(source, "employeeno");
  const districtKeys = new Set(districts.map(d => key(d.body, d.county, d.district)));
  const current = new Set(people.filter(p => Number(p.is_current_legislator) === 1).map(p => p.id));
  const activeRoles = new Map();
  for (const role of roles) {
    const list = activeRoles.get(role.person_id) || [];
    list.push(role);
    activeRoles.set(role.person_id, list);
  }
  const matched = new Set(), review = [], unchanged = [];
  const counts = { H: 0, S: 0, other: 0 };
  const occupancy = new Map();
  for (const row of source) {
    const chamber = String(row.legislativebody || "").trim().toUpperCase();
    const district = key(chamber, row.countycode, row.district);
    counts[chamber === "H" || chamber === "S" ? chamber : "other"]++;
    occupancy.set(district, (occupancy.get(district) || 0) + 1);
    const id = number(row.personid), emp = number(row.employeeno);
    const gcMatches = gc.get(id) || [], empMatches = employee.get(emp) || [];
    const matches = [...new Set([...gcMatches, ...empMatches])];
    // Mark every possible match as seen so a conflicting identifier is never
    // presented as a clean departure elsewhere in the report.
    for (const person of matches) matched.add(person.id);
    const person = matches.length === 1 ? matches[0] : null;
    const issues = [];
    if (!id || !emp) issues.push("Missing General Court identifier");
    if (sourceGc.get(id)?.length > 1 || sourceEmployee.get(emp)?.length > 1) issues.push("Duplicate source identifier");
    if (!districtKeys.has(district)) issues.push("District not in site mapping");
    if (matches.length > 1 ||
        (person && ((number(person.gc_personid) && number(person.gc_personid) !== id) ||
                    (number(person.employeeno) && number(person.employeeno) !== emp)))) {
      issues.push("Conflicting profile identifiers");
    }
    if (!matches.length) issues.push("No profile matched by General Court ID or employee number");
    if (person && !current.has(person.id)) issues.push("Not currently marked as a legislator");
    if (person && current.has(person.id)) {
      const assignments = activeRoles.get(person.id) || [];
      const latest = Math.max(...assignments.map(role => Number(role.session_year)));
      const currentRoles = assignments.filter(role => Number(role.session_year) === latest);
      if (currentRoles.length !== 1 || key(currentRoles[0].legislativebody, currentRoles[0].countycode, currentRoles[0].district) !== district) {
        issues.push("Current role differs or is missing");
      }
    }
    const item = { name: [row.firstname, row.lastname].filter(Boolean).join(" ") || "Unnamed member",
      id, employee: emp, district, slug: person?.slug || "", issues };
    (issues.length ? review : unchanged).push(item);
  }
  const departures = people.filter(p => current.has(p.id) && !matched.has(p.id));
  const seatChecks = districts.map(d => {
    const district = key(d.body, d.county, d.district);
    const seats = d.body === "S" ? 1 : number(d.seats);
    return { district, seats, listed: occupancy.get(district) || 0 };
  }).filter(row => row.seats != null && row.listed !== row.seats);
  return { counts, review, unchanged: unchanged.length, departures, seatChecks };
}

export async function loadLegislatorRosterAudit(db) {
  const [source, people, roles, districts] = await db.batch([
    db.prepare(`SELECT personid, employeeno, firstname, lastname, legislativebody, countycode, district
      FROM d1_legislators WHERE active = 1 ORDER BY legislativebody, lastname, firstname, personid`),
    db.prepare(`SELECT id, gc_personid, employeeno, display_name, slug, is_current_legislator
      FROM d1_people ORDER BY display_name, id`),
    db.prepare(`SELECT person_id, legislativebody, countycode, district, session_year
      FROM d1_person_legislator_roles WHERE active = 1`),
    db.prepare(`SELECT body, county, district, seats FROM d1_district_mapping WHERE body IN ('H','S') ORDER BY body, county, district`),
  ]);
  return auditLegislatorRoster(source.results, people.results, roles.results, districts.results);
}
