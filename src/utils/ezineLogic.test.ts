import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APA_REFERENCES,
  STAKEHOLDER_ROLES,
  STUDENT_SCENARIOS,
} from '../data/ezineContent';
import {
  calculateScrollProgress,
  calculateSpreadProgress,
  clampSpreadIndex,
  filterReferences,
  filterStakeholders,
  formatSpreadCounter,
  getNextSpreadIndex,
  getPrevSpreadIndex,
  getScenarioStepSummary,
  togglePledgeId,
} from './ezineLogic';
import { buildPdfIssuePayload } from './pdfStructure';

test('filterReferences filters by category and search query accurately', () => {
  const peerReviewed = filterReferences(APA_REFERENCES, 'peer-reviewed', '');
  assert.ok(peerReviewed.length >= 4);
  assert.ok(peerReviewed.every((item) => item.category === 'peer-reviewed'));

  const moghimiSearch = filterReferences(APA_REFERENCES, 'all', 'moghimi');
  assert.equal(moghimiSearch.length, 1);
  assert.equal(moghimiSearch[0].id, 'moghimi-2023');

  const combined = filterReferences(APA_REFERENCES, 'government-law', 'bill 166');
  assert.equal(combined.length, 0);
  const bill166 = filterReferences(APA_REFERENCES, 'government-law', 'Strengthening Accountability');
  assert.equal(bill166.length, 1);
});

test('filterStakeholders returns all or matching role slice', () => {
  const all = filterStakeholders(STAKEHOLDER_ROLES, 'All');
  assert.equal(all.length, STAKEHOLDER_ROLES.length);

  const enable = filterStakeholders(STAKEHOLDER_ROLES, 'Enable');
  assert.equal(enable.length, 1);
  assert.equal(enable[0].actor, 'Government of Ontario');
});

test('togglePledgeId adds and removes commitment IDs cleanly', () => {
  let active = togglePledgeId([], 'political');
  assert.deepEqual(active, ['political']);

  active = togglePledgeId(active, 'financial');
  assert.deepEqual(active, ['political', 'financial']);

  active = togglePledgeId(active, 'political');
  assert.deepEqual(active, ['financial']);
});

test('calculateScrollProgress clamps between 0 and 100', () => {
  assert.equal(calculateScrollProgress(0, 2000, 1000), 0);
  assert.equal(calculateScrollProgress(500, 2000, 1000), 50);
  assert.equal(calculateScrollProgress(1500, 2000, 1000), 100);
  assert.equal(calculateScrollProgress(100, 800, 1000), 0);
});

test('getScenarioStepSummary reports accurate step counts for both modes', () => {
  const first = STUDENT_SCENARIOS[0];
  const statusQuo = getScenarioStepSummary(first, 'status-quo');
  const pathway = getScenarioStepSummary(first, 'pathway');

  assert.equal(statusQuo.count, first.statusQuoSteps.length);
  assert.equal(pathway.count, 5);
});

test('spread navigation helpers clamp, step, and format 10 issue pages cleanly', () => {
  assert.equal(clampSpreadIndex(-2, 10), 0);
  assert.equal(clampSpreadIndex(15, 10), 9);
  assert.equal(getNextSpreadIndex(0, 10), 1);
  assert.equal(getNextSpreadIndex(9, 10), 9);
  assert.equal(getPrevSpreadIndex(0, 10), 0);
  assert.equal(getPrevSpreadIndex(4, 10), 3);
  assert.equal(calculateSpreadProgress(0, 10), 10);
  assert.equal(calculateSpreadProgress(9, 10), 100);
  assert.equal(formatSpreadCounter(0, 10), '01 / 10');
  assert.equal(formatSpreadCounter(9, 10), '10 / 10');
});

test('buildPdfIssuePayload includes all rubric-aligned genres, visual citations, and clean APA references', () => {
  const payload = buildPdfIssuePayload(['political', 'financial']);
  assert.equal(payload.filename, 'The_Campus_Care_Gap_Group2_EZine.pdf');
  assert.equal(payload.toc.length, 9);
  assert.equal(payload.newsDispatch.length, 2);
  assert.equal(payload.interviews.length, 2);
  assert.equal(payload.rightsInfo.length, 3);
  assert.equal(payload.visualCitations.length, 5);
  assert.equal(payload.barriers.length, 6);
  assert.equal(payload.pathwaySteps.length, 5);
  assert.equal(payload.references.length, APA_REFERENCES.length);
  assert.ok(payload.references.every((ref) => !ref.citation.includes('et al.')));
  assert.ok(payload.sections[0].blocks.some((b) => b.includes('Political & Policy')));
});
