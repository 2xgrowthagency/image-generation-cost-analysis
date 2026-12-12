import test from 'node:test';
import assert from 'node:assert/strict';
import { defaults } from '../calculator.mjs';

test('scenario display and CSV', async t => {
  const fields = new FormData();
  for (const [key, value] of Object.entries(defaults)) fields.set(key, value);
  const elements = new Map();
  const element = () => Object.assign(new EventTarget(), {
    style: {}, classList: { toggle() {} }, append() {}, click() {},
  });
  function get(id) {
    if (!elements.has(id)) elements.set(id, element());
    return elements.get(id);
  }
  const form = get('scenario');
  form.querySelectorAll = () => [];
  form.checkValidity = () => true;
  globalThis.document = { querySelector: selector => get(selector.slice(1)), getElementById: get, createElement: element };
  t.after(() => { delete globalThis.document; });
  t.mock.method(globalThis, 'FormData', function () { return fields; });
  let download;
  t.mock.method(URL, 'createObjectURL', blob => { download = blob; return 'blob:example'; });
  await import('../app.mjs');

  function update(values) {
    for (const [key, value] of Object.entries(values)) fields.set(key, value);
    form.dispatchEvent(new Event('input'));
  }
  const counts = () => get('capacity').textContent.match(/[\d,]+(?:\.\d+)?/g);
  async function csv() {
    download = undefined;
    get('download').dispatchEvent(new Event('click'));
    return download.text();
  }

  await t.test('integer counts keep their grouping without trailing zeros', () => {
    assert.deepEqual(counts(), ['5,000', '5,000', '2,500', '10,000', '10,000']);
  });
  await t.test('break-even shows no payback and exports an empty period', async () => {
    update({ assets: 96, hfAttempts: 1, apiAttempts: 1, route: 'seedream', allowance: 0.01, hosting: 4, maintenance: 0 });
    assert.equal(get('payback').textContent, 'No payback');
    const rows = await csv();
    assert.match(rows, /^"netSaving","0"$/m);
    assert.match(rows, /^"netPercent","0"$/m);
    assert.match(rows, /^"payback",""$/m);
  });
  await t.test('fractional attempts and credits remain visible', async () => {
    update({ ...defaults, assets: 1, hfAttempts: 1, apiAttempts: 1, hfCredits: 0.125 });
    assert.deepEqual(counts(), ['1', '1', '1', '0.125', '0.125']);
    assert.match(await csv(), /^"overflowCredits","0\.125"$/m);
    update({ hfAttempts: 1.1, apiAttempts: 1.2, freeAttempts: 1 });
    assert.deepEqual(counts(), ['1.1', '1.2', '1', '0.0125', '0.0125']);
    assert.match(await csv(), /^"overflowCredits","0\.0125"$/m);
  });
});
