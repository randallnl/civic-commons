import test from 'node:test';
import assert from 'node:assert/strict';
import { organizationPositionContext as context, scoringPeriod, groupOrganizationPositions } from '../src/lib/organizationPositionContext.js';

test('endorsements use the recorded office and election, even when the statement mentions another office', () => {
  const result = context({ office: 'State Representative', district: 'Rockingham 16', electionYear: '2026', position: 'Endorsed', statement: 'Endorsed the Town Council chair, citing a 2025 rating.' });
  assert.equal(result.isRating, false);
  assert.equal(result.officeLabel, 'State Representative · Rockingham 16');
  assert.equal(result.periodLabel, '2026 election');
  assert.equal(result.term, '');
});

test('CPAC scorecard year remains distinct from the record election year', () => {
  const result = context({ office: 'State Representative', electionYear: '2026', position: 'CPAC scorecard rating: 93%', statement: 'The 2025 New Hampshire CPAC Scorecard gave this member 93%. This is not an electoral endorsement.' });
  assert.equal(result.periodLabel, '2025 scoring period');
  assert.equal(result.term, '2025–2026 term');
  assert.deepEqual(result.details.at(-1), { label: 'Record year', value: '2026' });
});

test('recognizes explicit scoring periods used in HRA, NHLA and TPAction records', () => {
  for (const statement of ["The July 4, 2026 scorecard rated this member at 100%.", 'NH Liberty Alliance 2026 Liberty Rating lists a grade of A.', 'Aligned based on a 2026 score of 94.05 and rating of Patriot.']) {
    const result = context({ office: 'State Senator', position: 'Aligned', statement });
    assert.equal(result.isRating, true);
    assert.equal(result.periodLabel, '2026 scoring period');
    assert.equal(result.term, '2025–2026 term');
  }
});

test('same alignment badge can represent either an endorsement or a rating', () => {
  assert.equal(context({ position: 'Free State Aligned', statement: 'NHLA endorsed this candidate in the 2026 election cycle.', electionYear: '2026' }).isRating, false);
  assert.equal(context({ position: 'Free State Aligned', statement: '2026 Liberty Rating gives a grade of A.' }).isRating, true);
});

test('missing periods stay unknown instead of borrowing election years, URLs or dates', () => {
  const result = context({ position: 'Scorecard rating: 80%', electionYear: '2026', date: '2026-07-04', statement: 'Published in 2025. Source: https://example.org/2024-rating.pdf' });
  assert.equal(result.periodLabel, 'Scoring period not recorded');
  assert.equal(result.term, '');
  assert.equal(result.officeLabel, 'Office not recorded');
});

test('a known scoring year never assigns a state term to a local or federal office', () => {
  for (const office of ['School Board', 'Town Councilor', 'US Representative', 'United States Senator']) {
    const result = context({ office, position: '2026 scorecard' });
    assert.equal(result.periodLabel, '2026 scoring period');
    assert.equal(result.term, '');
  }
  const local = context({ office: 'Town Councilor', district: 'Londonderry', electionYear: '2026', position: 'Endorsed' });
  assert.equal(local.periodLabel, '2026 election');
  assert.equal(local.term, '');
});

test('ranges establish a term only when all scoring years fall within one biennium', () => {
  assert.equal(context({ office: 'State House', position: '2025–2026 scorecard' }).term, '2025–2026 term');
  assert.equal(context({ office: 'State House', position: '2024–2026 scorecard' }).term, '');
  assert.equal(scoringPeriod({ position: '2026–2025 scorecard' }), null);
});

test('conflicting scoring periods are not silently resolved', () => {
  assert.equal(scoringPeriod({ position: '2026 rating', statement: 'Based on the 2025 scorecard.' }), null);
  assert.equal(scoringPeriod({ position: '2026 rating', statement: 'Based on the 2026 scorecard.' }).label, '2026');
});

test('plain election history does not establish an unrecorded term of service', () => {
  const result = context({ office: 'State Representative', position: 'Opposed', electionYear: '2024' });
  assert.equal(result.periodLabel, '2024 election');
  assert.equal(result.term, '');
  assert.equal(context({ position: 'Endorsed' }).periodLabel, 'Election not recorded');
});

test('groups election positions separately from ratings and combines both scoring years of a state term', () => {
  const records = [
    { id: 1, office: 'State Representative', position: '2025 scorecard', electionYear: '2026' },
    { id: 2, office: 'State Representative', position: 'Endorsed', electionYear: '2026' },
    { id: 3, office: 'State Senator', position: '2026 rating' },
    { id: 4, office: 'Town Councilor', position: 'Endorsed', electionYear: '2026' },
  ];
  const groups = groupOrganizationPositions(records, 2026);
  assert.deepEqual(groups.map(g => [g.label, g.open, g.entries.map(e => e.endorsement.id)]), [
    ['2026 election', true, [2, 4]], ['2025–2026 term', true, [3, 1]],
  ]);
  assert.equal(groups[0].entries[1].context.officeLabel, 'Town Councilor');
  assert.equal(records[0].id, 1, 'does not reorder the input');
});

test('newest groups lead and old groups collapse even when no current records exist', () => {
  const records = [
    { position: 'Endorsed', electionYear: '2022' },
    { position: 'Endorsed', electionYear: '2026' },
    { position: 'Endorsed', electionYear: '2028' },
    { position: '2023 rating', office: 'State Representative' },
  ];
  const groups = groupOrganizationPositions(records, 2026);
  assert.deepEqual(groups.map(g => [g.label, g.open]), [
    ['2028 election', true], ['2026 election', true], ['2023–2024 term', false], ['2022 election', false],
  ]);
  assert.equal(groupOrganizationPositions([records[0]], 2026)[0].open, false);
  assert.equal(groupOrganizationPositions([records[1]], 2027)[0].open, false);
});

test('unknown periods stay collapsed at the end without borrowing rating record years', () => {
  const records = [
    { id: 1, position: 'Scorecard rating', electionYear: '2028' },
    { id: 2, position: 'Endorsed' },
    { id: 3, position: 'Endorsed', electionYear: '2026' },
    { id: 4, position: 'Endorsed', electionYear: 'Unknown' },
  ];
  const groups = groupOrganizationPositions(records, 2026);
  assert.deepEqual(groups.map(g => [g.label, g.open]), [['2026 election', true], ['Period not recorded', false]]);
  assert.deepEqual(groups[1].entries.map(e => e.endorsement.id), [1, 2, 4]);
  assert.equal(groups.flatMap(g => g.entries).length, records.length);
});

test('local and multi-term ratings retain scoring-period groups rather than acquiring state terms', () => {
  const groups = groupOrganizationPositions([
    { position: '2026 rating', office: 'School Board' },
    { position: '2024–2025 rating', office: 'State Representative' },
    { position: '2025 rating', office: 'State Representative' },
  ], 2026);
  assert.deepEqual(groups.map(g => [g.label, g.open]), [
    ['2025–2026 term', true], ['2026 scoring period', true], ['2024–2025 scoring period', false],
  ]);
  assert.deepEqual(groupOrganizationPositions([], 2026), []);
});
