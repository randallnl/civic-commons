import { stateTermLabel, stateTermStart } from './voteRoleContext.js';

const clean = (value) => String(value || '').trim();

// These legacy records mix election years and scorecard years in electionYear.
// Only explicit scoring-period language can establish a rating's period. Do not
// infer it from the record date, URLs, or the person's current office.
export function scoringPeriod(record = {}) {
  const text = [record.position, record.statement].map(clean).join(' ').replace(/https?:\/\/\S+/gi, '');
  const year = '(?:19|20|21)\\d{2}';
  const period = `(${year})(?:\\s*[-–—]\\s*(${year}))?`;
  const patterns = [
    new RegExp(`\\b${period}\\s+(?:(?:New Hampshire|NH|CPAC|Liberty)\\s+)*(?:scorecard|rating|score)\\b`, 'gi'),
    new RegExp(`\\b(?:scorecard|rating|score)\\s+(?:for\\s+)?${period}\\b`, 'gi'),
  ];
  const periods = new Map();
  for (const pattern of patterns) {
    for (const match of text.matchAll(pattern)) {
      const start = Number(match[1]), end = Number(match[2] || match[1]);
      if (end < start) return null;
      periods.set(`${start}-${end}`, { start, end, label: start === end ? String(start) : `${start}–${end}` });
    }
  }
  return periods.size === 1 ? [...periods.values()][0] : null;
}

export function organizationPositionContext(record = {}) {
  const position = clean(record.position), statement = clean(record.statement);
  const ratingLanguage = /\b(?:scorecard|rating|scored|score)\b/i;
  const electionLanguage = /\b(?:endorse(?:d|ment|ments|s)?|oppos(?:e|ed|es|ition)|support(?:s|ed)?)\b/i;
  // An explicit endorsement can cite a score as its rationale; it remains an
  // election position. Neutral badges (e.g. "Free State Aligned") need the text.
  const isRating = ratingLanguage.test(position) ||
    (!electionLanguage.test(position) && ratingLanguage.test(statement));
  const office = clean(record.office) || 'Office not recorded';
  const district = clean(record.district);
  const officeLabel = [office, district && (/^\d+$/.test(district) ? `District ${district}` : district)].filter(Boolean).join(' · ');
  const recordYear = clean(record.electionYear);
  const period = isRating ? scoringPeriod(record) : null;
  const stateLegislativeOffice = /^(?:(?:NH|New Hampshire)\s+)?State\s+(?:Representative|Senator|House|Senate)\b/i.test(office);
  const term = period && stateLegislativeOffice && stateTermStart(period.start) === stateTermStart(period.end)
    ? stateTermLabel(period.start) : '';
  const periodLabel = isRating
    ? (period ? `${period.label} scoring period` : 'Scoring period not recorded')
    : (recordYear ? `${recordYear} election` : 'Election not recorded');
  const details = [
    { label: 'Office', value: office },
    ...(district ? [{ label: 'District', value: district }] : []),
    { label: isRating ? 'Scoring period' : 'Election', value: isRating ? period?.label || 'Not recorded' : recordYear || 'Not recorded' },
    ...(term ? [{ label: 'Legislative term', value: term }] : []),
    ...(isRating && recordYear && recordYear !== period?.label ? [{ label: 'Record year', value: recordYear }] : []),
  ];
  return { isRating, officeLabel, periodLabel, period, term, details };
}

export function groupOrganizationPositions(records = [], currentYear = Number(new Intl.DateTimeFormat('en-US', { year: 'numeric', timeZone: 'America/New_York' }).format(new Date()))) {
  const groups = new Map();
  for (const endorsement of records) {
    const context = organizationPositionContext(endorsement);
    const electionYear = /^(?:19|20|21)\d{2}$/.test(clean(endorsement.electionYear)) ? Number(endorsement.electionYear) : null;
    let key = 'unknown', label = 'Period not recorded', endYear = 0, type = 'unknown';
    if (context.isRating && context.period) {
      type = 'rating';
      endYear = context.term ? stateTermStart(context.period.start) + 1 : context.period.end;
      label = context.term || context.periodLabel;
      key = `rating-${label}`;
    } else if (!context.isRating && electionYear) {
      type = 'election';
      endYear = electionYear;
      label = `${electionYear} election`;
      key = `election-${electionYear}`;
    }
    if (!groups.has(key)) {
      // Only current/upcoming periods open automatically. Historical-only
      // profiles must not present their latest old records as current.
      groups.set(key, { key, label, type, endYear, open: endYear >= currentYear, entries: [] });
    }
    groups.get(key).entries.push({ endorsement, context });
  }
  return [...groups.values()].sort((a, b) => b.endYear - a.endYear || a.key.localeCompare(b.key)).map(group => ({
    ...group,
    entries: group.entries.sort((a, b) => (b.context.period?.end || 0) - (a.context.period?.end || 0)),
  }));
}
