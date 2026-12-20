// Generates demo listings into data/listings.json: node scripts/generate.js
// shortcut: random positions around city centres (some may land in fields/rivers); replace with real data when you have it.
const fs = require('fs');
let seed = 42; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pick = a => a[Math.floor(rnd() * a.length)];
const cities = [ // name, lat, lon, spread (deg), predaj €/m2 byt, count
  ['Bratislava', 48.1486, 17.1077, 0.07, 4200, 160], ['Trnava', 48.3774, 17.5872, 0.03, 2600, 40],
  ['Senec', 48.2196, 17.4003, 0.02, 3000, 25], ['Pezinok', 48.2892, 17.2666, 0.02, 2900, 25],
  ['Nitra', 48.3069, 18.0864, 0.03, 2300, 35], ['Žilina', 49.2231, 18.7394, 0.03, 2500, 35],
  ['Banská Bystrica', 48.7363, 19.1462, 0.03, 2300, 30], ['Košice', 48.7164, 21.2611, 0.04, 2400, 50],
  ['Prešov', 48.9984, 21.2339, 0.03, 2100, 30], ['Trenčín', 48.8945, 18.0444, 0.03, 2400, 25],
  ['Dunajská Streda', 47.9934, 17.6189, 0.02, 2000, 15], ['Šamorín', 48.0300, 17.3100, 0.02, 2600, 15],
];
const streets = ['Hlavná', 'Štúrova', 'Hviezdoslavova', 'Mierová', 'Záhradná', 'Školská', 'Krátka', 'Lesná', 'Poľná', 'Dlhá', 'Nová', 'Slnečná'];
const out = []; let id = 1;
for (const [city, lat, lon, spread, m2, n] of cities) for (let i = 0; i < n; i++) {
  const type = pick(['byt', 'byt', 'byt', 'dom', 'dom', 'pozemok']);
  const deal = type !== 'pozemok' && rnd() < 0.3 ? 'prenajom' : 'predaj';
  const rooms = type === 'byt' ? 1 + Math.floor(rnd() * 4) : type === 'dom' ? 3 + Math.floor(rnd() * 4) : 0;
  const area = Math.round(type === 'byt' ? 25 + rooms * 18 + rnd() * 20 : type === 'dom' ? 90 + rnd() * 160 : 400 + rnd() * 1200);
  const base = type === 'pozemok' ? m2 * 0.08 : type === 'dom' ? m2 * 0.9 : m2;
  let price = area * base * (0.75 + rnd() * 0.5);
  if (deal === 'prenajom') price = area * base * 0.0045 * (0.8 + rnd() * 0.4);
  price = deal === 'prenajom' ? Math.round(price / 10) * 10 : Math.round(price / 1000) * 1000;
  const title = type === 'byt' ? `${rooms}-izbový byt` : type === 'dom' ? `Rodinný dom, ${rooms} ${rooms >= 5 ? "izieb" : "izby"}` : 'Stavebný pozemok';
  out.push({ id: id++, title, deal, type, rooms, area, price, city, street: `${pick(streets)} ${1 + Math.floor(rnd() * 80)}`,
    lat: +(lat + (rnd() - 0.5) * spread * 1.4).toFixed(5), lon: +(lon + (rnd() - 0.5) * spread * 2).toFixed(5) });
}
fs.writeFileSync(__dirname + '/../data/listings.json', JSON.stringify(out));
console.log(out.length, 'listings');
