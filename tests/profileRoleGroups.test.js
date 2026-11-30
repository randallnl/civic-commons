import test from 'node:test';
import assert from 'node:assert/strict';
import { profileRoleGroups } from '../src/lib/profileRoleGroups.js';

test('current state and local offices share a group while reelection stays prominent', () => {
  const profile = { person: { isCurrentLegislator: 1 }, stateElectedRoles: [
    { id: 1, active: 1, sessionYear: 2026, legislativebody: 'H', district: '16' },
    { id: 2, active: 1, sessionYear: 2024, legislativebody: 'H', district: '16' },
  ], localOfficeRoles: [{ id: 3, status: 'current', officeTitle: 'Town Councilor', communityName: 'Londonderry', termEndMonth: '2029-03' }],
  localCandidateRoles: [{ id: 4, status: 'filed', officeTitle: 'Town Councilor', electionDate: '2027-03-09' }] };
  const groups = profileRoleGroups(profile, '2026-11-30');
  assert.deepEqual(groups.active.map(g => g.title), ['Current offices', 'Active candidacies']);
  assert.equal(groups.active[0].roles.length, 2);
  assert.deepEqual(groups.active[0].roles.map(r => r.scope).sort(), ['Local', 'State']);
  assert.ok(groups.active[0].roles.some(r => r.meta === 'Term ends March 2029'));
  assert.equal(groups.history[0].roles[0].role.id, 2);
});

test('completed state elections and stale local filings go to history, not active candidacies', () => {
  const groups = profileRoleGroups({ stateCandidateRoles: [
    { id: 1, status: 'active', electionYear: 2026, electionOutcome: 'won_general' },
    { id: 2, status: 'active', electionYear: 2026, electionOutcome: 'lost_general' },
    { id: 3, status: 'active', electionYear: 2024 },
    { id: 4, status: 'active', electionYear: 2028 },
    { id: 5, status: 'withdrawn', electionYear: 2028 },
  ], localCandidateRoles: [{ id: 6, status: 'filed', officeTitle: 'School Board Member', electionDate: '2026-03-10' }] }, '2026-11-30');
  assert.deepEqual(groups.active[0].roles.map(r => r.role.id), [4]);
  assert.equal(groups.history[0].roles.length, 5);
  assert.equal(groups.history[0].roles.find(r => r.role.id === 1).status, 'Elected');
  assert.equal(groups.history[0].roles.find(r => r.role.id === 3).status, 'Result not recorded');
});

test('incoming appointments, ended service, and former legislators remain distinct', () => {
  const groups = profileRoleGroups({ person: { isCurrentLegislator: 0 },
    stateElectedRoles: [{ id: 1, active: 1, sessionYear: 2024, legislativebody: 'S' }],
    localOfficeRoles: [
      { id: 2, status: 'current', serviceStart: '2027-01-01', entryMethod: 'appointed', officeTitle: 'Councilor' },
      { id: 3, status: 'upcoming', officeTitle: 'Board member' },
      { id: 4, status: 'former', serviceEnd: '2026-03-15', officeTitle: 'Councilor' },
    ] }, '2026-11-30');
  assert.deepEqual(groups.active.map(g => g.title), ['Incoming offices']);
  assert.equal(groups.active[0].roles.length, 2);
  assert.equal(groups.history[0].roles.length, 2);
  assert.ok(groups.history[0].roles.some(r => r.meta === 'Service ended March 15, 2026'));
});
