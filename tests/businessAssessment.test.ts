import test from 'node:test';
import assert from 'node:assert/strict';
import { assessBusiness, formatAssessmentBrief, QUESTIONS } from '../src/lib/businessAssessment';

test('does not score missing or out-of-range answers', () => {
  assert.equal(assessBusiness({}), null);
  assert.equal(assessBusiness({ positioning: 0, collateral: 1, leadgen: 2, followup: 3, automation: 4 }), null);
});
test('scores zero and prioritizes up to three gaps', () => {
  const result = assessBusiness({ positioning: 0, collateral: 0, leadgen: 0, followup: 0, automation: 0 })!;
  assert.equal(result.score, 0);
  assert.equal(result.priorities.length, 3);
  assert.equal(result.areas.length, QUESTIONS.length);
});
test('scores full readiness and does not invent gaps', () => {
  const result = assessBusiness({ positioning: 3, collateral: 3, leadgen: 3, followup: 3, automation: 3 })!;
  assert.equal(result.score, 100);
  assert.equal(result.priorities.length, 0);
});
test('ranks lowest readiness first and formats reviewable enquiry', () => {
  const result = assessBusiness({ positioning: 3, collateral: 2, leadgen: 0, followup: 1, automation: 3 })!;
  assert.equal(result.score, 60);
  assert.deepEqual(result.priorities.map(p => p.id), ['leadgen', 'followup', 'collateral']);
  const brief = formatAssessmentBrief('Manufacturing', 'Generate qualified leads', result);
  assert.match(brief, /Manufacturing/);
  assert.match(brief, /60\/100/);
  assert.match(brief, /B2B lead generation campaigns/);
});
