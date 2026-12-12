import { calculate, defaults, routes } from './calculator.mjs';

const form = document.querySelector('#scenario');
for (const input of form.querySelectorAll('input')) input.required = true;
const money = (v, decimals = 2) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: decimals }).format(v);
// Tenths of an attempt × eighths of a credit can yield 0.0125 credits.
const count = new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 }).format;
const set = (id, value) => { document.getElementById(id).textContent = value; };
let current = { ...defaults };

function update() {
  const state = Object.fromEntries(new FormData(form));
  const error = document.getElementById('input-error');
  if (!form.checkValidity()) {
    error.hidden = false;
    error.textContent = 'Enter a valid number in each field. Results below are paused at the last valid scenario.';
    document.querySelector('#download').disabled = true;
    return;
  }
  for (const name of Object.keys(defaults)) if (name !== 'route') state[name] = Number(state[name]);
  error.hidden = true;
  document.querySelector('#download').disabled = false;
  current = state;
  const r = calculate(state);
  set('route-detail', `${routes[state.route].name}. Output-only base: ${money(routes[state.route].rate, 5)} per attempt; settings differ across the balanced mix.`);
  set('net', money(Math.abs(r.netSaving)));
  document.getElementById('net').classList.toggle('negative', r.netSaving < 0);
  set('net-description', r.netSaving >= 0 ? 'estimated net savings / month' : 'estimated additional cost / month');
  set('hf-cash', money(r.hfCash));
  set('api-base', money(r.apiBase));
  set('purchase-fee', money(r.purchaseFee));
  set('gross', `${money(r.grossSaving)}${r.grossPercent === null ? '' : ` (${r.grossPercent.toFixed(1)}%)`}`);
  set('overhead', money(r.overhead));
  set('net-ledger', money(r.netSaving));
  set('payback', r.payback === null ? 'No payback' : `${r.payback.toFixed(1)} months`);
  set('year-one', money(r.firstYear, 0));
  set('hf-total', money(r.hfTotal, 0));
  set('hybrid-total', money(r.hybridTotal, 0));
  const max = Math.max(r.hfTotal, r.hybridTotal, 1);
  document.getElementById('hf-bar').style.width = `${r.hfTotal / max * 100}%`;
  document.getElementById('hybrid-bar').style.width = `${r.hybridTotal / max * 100}%`;
  set('capacity', `${count(r.hfGenerations)} Higgsfield vs ${count(r.apiGenerations)} API attempts → ${count(state.assets)} usable assets. Avoided credit demand: ${count(r.creditDemand)} credits; estimated avoided top-up demand: ${count(r.overflowCredits)} credits.`);
  set('quality-note', state.apiAttempts > state.hfAttempts ? 'This scenario accounts for more API attempts to reach an approved result; routing savings may shrink or disappear.' : 'Equal or better API acceptance is an assumption until representative briefs are benchmarked.');
}

form.addEventListener('input', update);
form.addEventListener('change', update);
form.addEventListener('submit', event => event.preventDefault());
document.getElementById('reset-scenario').addEventListener('click', () => { form.reset(); update(); });
document.getElementById('print').addEventListener('click', () => window.print());
document.getElementById('download').addEventListener('click', () => {
  const result = calculate(current);
  const rows = [['field', 'value'], ['currency', 'USD'], ['price_checked', '2026-10-06'], ...Object.entries(current), ...Object.entries(result)];
  const csv = rows.map(row => row.map(value => `"${String(value ?? '').replaceAll('"', '""')}"`).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'image-cost-scenario.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

const volumeBody = document.getElementById('volumes');
for (const attempts of [1000, 5000, 10000, 25000]) {
  const r = calculate({ ...defaults, assets: attempts / defaults.hfAttempts });
  const tr = document.createElement('tr');
  const values = [count(attempts), money(r.hfCash, 0), money(r.apiCash, 0), money(r.grossSaving, 0), money(r.netSaving, 0), r.payback === null ? 'No payback' : `${r.payback.toFixed(1)} mo`];
  for (const [i, value] of values.entries()) { const cell = document.createElement(i === 0 ? 'th' : 'td'); if (i === 0) cell.scope = 'row'; cell.textContent = value; tr.append(cell); }
  volumeBody.append(tr);
}
update();
