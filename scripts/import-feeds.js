// Imports real-estate agency XML feeds listed in feeds.json into data/listings.json.
// Usage: node scripts/import-feeds.js            (feed list can also come from the FEEDS_JSON env var / secret)
const fs = require('fs');
const path = require('path');
const { XMLParser } = require('fast-xml-parser');

const ROOT = path.join(__dirname, '..');
const DEALS = ['predaj', 'prenajom'];
const TYPES = ['byt', 'dom', 'pozemok'];
const FIELDS = ['id', 'title', 'deal', 'type', 'rooms', 'area', 'price', 'city', 'street', 'lat', 'lon', 'url', 'image', 'agency'];

// Read a dotted path like "gps.lat" or "@_id" from a parsed XML node.
const get = (node, p) => p.split('.').reduce((v, k) => (v == null ? v : Array.isArray(v) ? v[0]?.[k] : v[k]), node);
const text = v => (v == null ? '' : typeof v === 'object' ? String(v['#text'] ?? '') : String(v)).trim();
const num = v => { const n = Number(text(v).replace(/\s/g, '').replace(',', '.')); return Number.isFinite(n) ? n : NaN; };
const httpUrl = v => { try { const u = new URL(text(v)); return /^https?:$/.test(u.protocol) ? u.href : ''; } catch { return ''; } };

// Turns one parsed XML item into a listing, or returns an error string. Feed data is untrusted: validate everything.
function toListing(item, feed) {
  const f = { ...Object.fromEntries(FIELDS.map(k => [k, k])), ...feed.fields };
  const raw = k => get(item, f[k]);
  const mapVal = (k, allowed) => { const v = text(raw(k)).toLowerCase(); const m = feed.values?.[k]?.[v] ?? v; return allowed.includes(m) ? m : null; };
  const l = {
    id: `${feed.name}:${text(raw('id'))}`,
    title: text(raw('title')).slice(0, 120),
    deal: mapVal('deal', DEALS),
    type: mapVal('type', TYPES),
    rooms: Math.round(num(raw('rooms'))) || 0,
    area: num(raw('area')),
    price: num(raw('price')),
    city: text(raw('city')).slice(0, 80),
    street: text(raw('street')).slice(0, 120),
    lat: num(raw('lat')),
    lon: num(raw('lon')),
    url: httpUrl(raw('url')),
    image: httpUrl(raw('image')),
    agency: text(raw('agency')).slice(0, 80) || feed.name,
  };
  if (!text(raw('id'))) return 'chýba id';
  if (!l.deal) return `neznámy typ ponuky "${text(raw('deal'))}"`;
  if (!l.type) return `neznámy typ nehnuteľnosti "${text(raw('type'))}"`;
  if (!(l.area > 0) || !(l.price > 0)) return 'chýba plocha alebo cena';
  // shortcut: items without GPS are skipped (no geocoding); add a geocoder if agencies send only addresses.
  if (!(l.lat > 47.5 && l.lat < 49.7 && l.lon > 16.7 && l.lon < 22.7)) return 'chýbajú/zlé GPS súradnice (mimo Slovenska)';
  if (!l.title) l.title = l.type === 'byt' && l.rooms ? `${l.rooms}-izbový byt` : { byt: 'Byt', dom: 'Rodinný dom', pozemok: 'Pozemok' }[l.type];
  return l;
}

function parseFeed(xml, feed) {
  const doc = new XMLParser({ ignoreAttributes: false, parseTagValue: false }).parse(xml);
  let items = get(doc, feed.items || 'listings.listing') ?? [];
  if (!Array.isArray(items)) items = [items];
  const listings = [], errors = [];
  items.forEach((item, i) => { const r = toListing(item, feed); typeof r === 'string' ? errors.push(`#${i + 1}: ${r}`) : listings.push(r); });
  return { listings, errors };
}

async function load(src) {
  if (!/^https?:\/\//.test(src)) return fs.readFileSync(path.join(ROOT, src), 'utf8');
  const res = await fetch(src, { signal: AbortSignal.timeout(60000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

async function main() {
  const { feeds = [] } = JSON.parse(process.env.FEEDS_JSON || fs.readFileSync(path.join(ROOT, 'feeds.json'), 'utf8'));
  if (!feeds.length) return console.log('feeds.json neobsahuje žiadne feedy – data/listings.json ostáva bez zmeny.');
  const all = []; let failed = 0;
  for (const feed of feeds) {
    try {
      const { listings, errors } = parseFeed(await load(feed.url), feed);
      console.log(`${feed.name}: ${listings.length} ponúk, ${errors.length} preskočených`);
      errors.slice(0, 20).forEach(e => console.log('   ', e));
      all.push(...listings);
    } catch (e) { failed++; console.error(`${feed.name}: CHYBA ${e.message}`); }
  }
  // Never overwrite good data with nothing when every feed is down.
  if (!all.length) { console.error('Žiadne platné ponuky – súbor sa neprepisuje.'); process.exit(1); }
  fs.writeFileSync(path.join(ROOT, 'data/listings.json'), JSON.stringify(all));
  console.log(`Spolu ${all.length} ponúk zapísaných.`);
  if (failed) process.exitCode = 1;
}

if (require.main === module) main();
module.exports = { parseFeed };
