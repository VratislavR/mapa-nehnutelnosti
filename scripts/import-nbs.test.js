const test = require('node:test');
const assert = require('node:assert');
const { toDataset } = require('./import-nbs');

const row = (year, quarter, v) => ({ year, quarter, total: v, BA: v, TT: v, NR: v, TN: v, ZA: v, BB: v, KE: v, PO: v });

test('latest quarter and year-on-year change', () => {
  const ds = toDataset([row('2025', '3Q', 2000), row('2026', '2Q', 2100), row('2026', '3Q', 2200), row('2026', '', 9999)]);
  assert.equal(ds.period, '3. štvrťrok 2026');
  assert.equal(ds.values['Bratislavský'], 2200);
  assert.ok(Math.abs(ds.change['Košický'] - 0.1) < 1e-9);
});

test('rejects broken data', () => {
  assert.equal(toDataset([]), null);
  assert.equal(toDataset([{ ...row('2026', '1Q', 2000), BA: 'x' }]), null);
});
