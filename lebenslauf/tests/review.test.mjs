import test from 'node:test';
import assert from 'node:assert/strict';
import { createBlankResumeData, createSampleResumeData, sanitizeResumeData } from '../core.mjs';
import { auditResume, compareJobKeywords } from '../review.mjs';

test('the sample CV passes the six basic checks without treating optional sections as failures', () => {
  const review = auditResume(createSampleResumeData());
  assert.equal(review.ready, 6);
  assert.equal(review.total, 6);
  assert.equal(review.score, 100);
  assert.equal(review.tips.find(item => item.id === 'education').status, 'good');
  assert.equal(review.tips.find(item => item.id === 'dates').status, 'good');
});

test('the checklist points to missing basics without claiming to judge the person', () => {
  const review = auditResume(createBlankResumeData());
  assert.equal(review.score, 0);
  assert.deepEqual(review.checks.map(item => item.status), ['missing', 'missing', 'missing', 'missing', 'missing', 'missing']);
  assert.equal(review.tips.find(item => item.id === 'education').status, 'optional');
  assert.equal(review.tips.find(item => item.id === 'languages').status, 'optional');
});

test('date hints find reversed ranges and current roles with an end date', () => {
  const data = createBlankResumeData();
  data.experiences.push({ id: 'role-1', role: 'Designer', employer: '', location: '', start: '04/2024', end: '03/2023', current: false, highlights: '' });
  assert.equal(auditResume(data).tips.find(item => item.id === 'dates').status, 'warning');
  data.experiences[0].start = '04/2022';
  data.experiences[0].end = '07/2024';
  data.experiences[0].current = true;
  assert.equal(auditResume(data).tips.find(item => item.id === 'dates').status, 'warning');
});

test('job keywords compare only against CV content and leave the job text outside printable sections', () => {
  const data = createSampleResumeData();
  data.target.jobDescription = 'Wir suchen eine Senior Product Designerin mit Figma, Research und strategischem Storytelling. Figma und Research sind wichtig.';
  const result = compareJobKeywords(data);
  assert.ok(result.present.some(item => item.term === 'figma'));
  assert.ok(result.present.some(item => item.term === 'designerin'));
  assert.ok(result.missing.some(item => item.term === 'storytelling'));
  assert.ok(!result.terms.some(item => item.term === 'suchen'));
  assert.ok(!result.terms.some(item => item.term === 'wir'));
  assert.equal(result.wordCount, 17);

  const normalized = sanitizeResumeData(data);
  assert.equal(normalized.target.jobDescription, data.target.jobDescription);
  assert.equal(normalized.profile.summary.includes('Storytelling'), false);
});

test('keyword comparison is bounded and handles empty job text', () => {
  const data = createBlankResumeData();
  assert.deepEqual(compareJobKeywords(data), { terms: [], present: [], missing: [], wordCount: 0 });
  data.target.jobDescription = Array.from({ length: 70 }, (_, index) => `Kompetenz${index}`).join(' ');
  assert.equal(compareJobKeywords(data, 100).terms.length, 40);
});
