// Downloads NBS average housing prices (€/m², asking prices, by kraj) into data/official-prices.json.
// Source: https://nbs.sk/statisticke-udaje/vybrane-makroekonomicke-ukazovatele/ceny-nehnutelnosti-na-byvanie/ceny-nehnutelnosti-na-byvanie-podla-krajov/
// NBS terms allow reuse if NBS is credited and values are not altered (we only round them for display).
const fs = require('fs');
const path = require('path');

const KRAJE = { BA: 'Bratislavský', TT: 'Trnavský', NR: 'Nitriansky', TN: 'Trenčiansky', ZA: 'Žilinský', BB: 'Banskobystrický', KE: 'Košický', PO: 'Prešovský' };
const URL = 'https://nbs.sk/elastic/real_estate_price_by_region/_search';

// Picks the latest quarter and the same quarter a year earlier; returns null if the data looks wrong.
function toDataset(rows) {
  const q = rows.filter(r => /^[1-4]Q$/.test(r.quarter)).sort((a, b) => (a.year + a.quarter).localeCompare(b.year + b.quarter));
  const last = q.at(-1);
  if (!last) return null;
  const prev = q.find(r => +r.year === +last.year - 1 && r.quarter === last.quarter);
  const values = {}, change = {};
  for (const [code, name] of Object.entries(KRAJE)) {
    const v = Number(last[code]);
    if (!(v > 100 && v < 20000)) return null;
    values[name] = v;
    if (prev && Number(prev[code]) > 0) change[name] = v / Number(prev[code]) - 1;
  }
  return { period: `${last.quarter[0]}. štvrťrok ${last.year}`, values, change };
}

async function main() {
  const res = await fetch(URL, { method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ query: { match_all: {} }, size: 10000 }), signal: AbortSignal.timeout(60000) });
  if (!res.ok) throw new Error(`NBS HTTP ${res.status}`);
  const ds = toDataset((await res.json()).hits.hits.map(h => h._source));
  if (!ds) throw new Error('NBS: neočakávaný formát dát – súbor sa neprepisuje');
  const file = path.join(__dirname, '../data/official-prices.json');
  const all = JSON.parse(fs.readFileSync(file, 'utf8'));
  Object.assign(all.nbs, ds);
  fs.writeFileSync(file, JSON.stringify(all, null, 2) + '\n');
  console.log(`NBS: ${ds.period}, ${Object.keys(ds.values).length} krajov`);
}

if (require.main === module) main().catch(e => { console.error(e.message); process.exit(1); });
module.exports = { toDataset };
