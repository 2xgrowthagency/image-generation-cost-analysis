import test from 'node:test';
import assert from 'node:assert/strict';
import { calculate, defaults, routes } from '../calculator.mjs';
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 0.000001, `${actual} != ${expected}`);

test('default cash comparison includes funding fee, operating costs and build payback', () => {
  const r = calculate(defaults);
  close(routes.balanced.rate, 0.05488);
  close(r.hfCash, 500);
  close(r.apiBase, 279.4);
  close(r.purchaseFee, 15.367);
  close(r.apiCash, 294.767);
  close(r.netSaving, 80.233);
  close(r.firstYear, -1437.204);
  close(r.payback, 2400 / 80.233);
});
test('retained video subscription cancels from savings but remains in totals', () => {
  const a = calculate(defaults), b = calculate({ ...defaults, retainedPlan: 999 });
  close(a.netSaving, b.netSaving);
  close(b.hfTotal - a.hfTotal, 870);
  close(b.hybridTotal - a.hybridTotal, 870);
});
test('spare included credits are not falsely valued as avoidable cash spend', () => {
  const r = calculate({ ...defaults, spareCredits: 12000 });
  close(r.creditDemand, 10000); close(r.hfCash, 0);
  close(r.netSaving, -419.767); assert.equal(r.payback, null); assert.equal(r.grossPercent, null);
});
test('unlimited coverage is capped; migrating zero-cost coverage can add cost', () => {
  const r = calculate({ ...defaults, freeAttempts: 99999 });
  close(r.hfCash, 0); close(r.creditDemand, 0); close(r.netSaving, -419.767);
});
test('free attempts then spare credits are deducted in the correct order', () => {
  const r = calculate({ ...defaults, freeAttempts: 1000, spareCredits: 1200 });
  close(r.creditDemand, 8000); close(r.overflowCredits, 6800); close(r.hfCash, 340);
});
test('more rejected API generations erode savings and remove payback', () => {
  const r = calculate({ ...defaults, apiAttempts: 4 });
  close(r.apiCash, 589.534); close(r.netSaving, -214.534); assert.equal(r.payback, null);
});
test('funding minimum applies to a small purchase, but not zero inference', () => {
  close(calculate({ ...defaults, assets: 1 }).purchaseFee, 0.8);
  const r = calculate({ ...defaults, assets: 0 });
  close(r.purchaseFee, 0); close(r.hfCash, 0); close(r.apiCash, 0); close(r.netSaving, -125);
});
test('same-model premium route is not incorrectly reported as a saving', () => {
  const r = calculate({ ...defaults, route: 'pro' });
  close(r.apiCash, 714.235); assert.ok(r.netSaving < 0);
});
test('exact break-even has no payback and adjacent volumes keep their signs', () => {
  const at = assets => calculate({
    ...defaults, assets, hfAttempts: 1, apiAttempts: 1, route: 'seedream',
    allowance: 0.01, hosting: 4, maintenance: 0,
  });
  const below = at(95), even = at(96), above = at(97);
  close(below.netSaving, -0.05);
  assert.equal(below.payback, null);
  assert.equal(even.netSaving, 0);
  assert.equal(even.netPercent, 0);
  assert.equal(even.payback, null);
  assert.equal(even.firstYear, -defaults.build);
  close(above.netSaving, 0.05);
  close(above.payback, defaults.build / 0.05);
});
test('free attempts do not amplify fractional rounding at break-even', () => {
  const r = calculate({
    ...defaults, assets: 101, hfAttempts: 1.1, freeAttempts: 111, hfCredits: 500,
    creditPrice: 0.117, apiAttempts: 1, route: 'seedream', allowance: 0.01,
    hosting: 0, maintenance: 0,
  });
  assert.equal(r.creditDemand, 50);
  assert.equal(r.netSaving, 0);
  assert.equal(r.payback, null);
});
test('real sub-cent gains and losses survive the break-even check', () => {
  const at = allowance => calculate({
    ...defaults, assets: 1, hfAttempts: 1, apiAttempts: 1, hfCredits: 10,
    creditPrice: 0.1, route: 'seedream', allowance, hosting: 0, maintenance: 0,
  });
  const gain = at(0.159), loss = at(0.161);
  close(gain.netSaving, 0.001);
  assert.ok(gain.payback > 0);
  close(loss.netSaving, -0.001);
  assert.equal(loss.payback, null);
});
