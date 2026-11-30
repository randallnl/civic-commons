import { localCandidateGroup, localDateLabel, localRoleStatus, localToday } from './localDirectory.js';
import { stateTermLabel } from './voteRoleContext.js';

export function stateOfficeLabel(role) {
  const body = String(role.legislativebody || '').toLowerCase();
  return body === 'h' || body.includes('house') ? 'State Representative'
    : body === 's' || body.includes('senate') ? 'State Senator' : role.legislativebody || 'State legislator';
}

export const stateCandidacyStatuses = { active: 'Active candidacy', inactive: 'Inactive', archived: 'Archived', lost_primary: 'Lost primary', lost_general: 'Lost general election', withdrawn: 'Withdrawn', won_general: 'Elected' };

// Group the same person's roles by their present relevance, across both levels of government.
export function profileRoleGroups(profile, today = localToday()) {
  const groups = {
    current: { title: 'Current offices', roles: [] },
    candidates: { title: 'Active candidacies', roles: [] },
    incoming: { title: 'Incoming offices', roles: [] },
    former: { title: 'Past offices', roles: [] },
    history: { title: 'Past candidacies', roles: [] },
  };
  const stateOffices = profile?.stateElectedRoles || [];
  const latestSession = Math.max(0, ...stateOffices.map(r => Number(r.sessionYear) || 0));
  for (const role of stateOffices) {
    const current = Number(profile?.person?.isCurrentLegislator) === 1 && Number(role.active) === 1 && Number(role.sessionYear) === latestSession;
    groups[current ? 'current' : 'former'].roles.push({ role, kind: 'state-office', scope: 'State', title: stateOfficeLabel(role), context: role.district ? `District ${role.district}` : '', meta: `${stateTermLabel(role.sessionYear)} · ${role.sessionYear} session`, status: current ? 'Current official' : 'Past service' });
  }
  for (const role of profile?.stateCandidateRoles || []) {
    const current = role.status === 'active' && !role.electionOutcome && Number(role.electionYear) >= Number(today.slice(0, 4));
    const status = stateCandidacyStatuses[role.electionOutcome || role.status] || 'Status not recorded';
    groups[current ? 'candidates' : 'history'].roles.push({ role, kind: 'state-candidate', scope: 'State', title: role.office || role.officeType || 'State candidacy', context: role.district ? `District ${role.district}` : '', meta: `${role.electionYear} election`, status: !current && status === 'Active candidacy' ? 'Result not recorded' : status });
  }
  for (const role of profile?.localOfficeRoles || []) {
    const incoming = role.status === 'upcoming' || (role.status === 'current' && role.serviceStart > today);
    const group = incoming ? 'incoming' : role.status === 'current' ? 'current' : 'former';
    const end = role.termEnd || role.termEndMonth;
    groups[group].roles.push({ role, kind: 'local-office', scope: 'Local', title: role.officeTitle, context: role.communityName, meta: role.status === 'former' && role.serviceEnd ? `Service ended ${localDateLabel(role.serviceEnd)}` : end ? `Term ends ${localDateLabel(end)}` : 'Term end not recorded', status: incoming ? 'Incoming official' : localRoleStatus(role, today) });
  }
  for (const role of profile?.localCandidateRoles || []) {
    const group = localCandidateGroup(role, today) === 'candidates' ? 'candidates' : 'history';
    groups[group].roles.push({ role, kind: 'local-candidate', scope: 'Local', title: role.officeTitle, context: role.communityName, meta: `${localDateLabel(role.electionDate)} election`, status: localRoleStatus(role, today) });
  }
  for (const group of Object.values(groups)) group.roles.sort((a, b) =>
    String(b.role.electionDate || b.role.electionYear || b.role.sessionYear || b.role.serviceEnd || b.role.termEnd || b.role.termEndMonth || '').localeCompare(String(a.role.electionDate || a.role.electionYear || a.role.sessionYear || a.role.serviceEnd || a.role.termEnd || a.role.termEndMonth || '')) || a.title.localeCompare(b.title));
  return { active: [groups.current, groups.candidates, groups.incoming].filter(g => g.roles.length), history: [groups.former, groups.history].filter(g => g.roles.length) };
}
