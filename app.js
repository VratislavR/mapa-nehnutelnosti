const form = document.getElementById('filters');
const listEl = document.getElementById('list');
const statsEl = document.getElementById('stats');
const sortEl = document.getElementById('sort');
const fmt = n => n.toLocaleString('sk-SK') + ' €';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shortPrice = (l) => l.deal === 'prenajom' ? `${l.price} €` : l.price >= 1e6 ? `${(l.price / 1e6).toFixed(2)} M€` : `${Math.round(l.price / 1000)} k€`;

// State lives in the URL hash so a view can be shared: #lat=..&lon=..&zoom=..&deal=..
const hash = new URLSearchParams(location.hash.slice(1));
for (const el of form.elements) if (el.name && hash.has(el.name)) el.value = hash.get(el.name);
if (hash.has('sort')) sortEl.value = hash.get('sort');

const map = L.map('map').setView([+hash.get('lat') || 48.55, +hash.get('lon') || 19.4], +hash.get('zoom') || 8);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);
const cluster = L.markerClusterGroup({ maxClusterRadius: 50 }).addTo(map);

let all = [], filtered = [];
let mode = ['pins', 'stats', 'official'].includes(hash.get('mode')) ? hash.get('mode') : 'pins';
const statsLayer = L.layerGroup();
// 7 colour steps from cheap (green) to expensive (red), as relative quantiles of the visible cells
const COLORS = ['#1a9850', '#91cf60', '#d9ef8b', '#fee08b', '#fc8d59', '#e34a33', '#b30000'];
const legend = L.control({ position: 'bottomright' });
legend.onAdd = () => L.DomUtil.create('div', 'legend');
const markers = new Map();

function matches(l, f) {
  const q = f.q.trim().toLowerCase();
  return l.deal === f.deal && (!f.type || l.type === f.type)
    && (!f.rooms || (f.rooms === '4' ? l.rooms >= 4 : l.rooms === +f.rooms))
    && (!f.pmin || l.price >= +f.pmin) && (!f.pmax || l.price <= +f.pmax)
    && (!f.amin || l.area >= +f.amin) && (!f.amax || l.area <= +f.amax)
    && (!q || `${l.city} ${l.street}`.toLowerCase().includes(q));
}

const addr = l => esc([l.street, l.city].filter(Boolean).join(', '));

function popup(l) {
  return `${l.image ? `<img class="photo" src="${esc(l.image)}" alt="" loading="lazy">` : ''}
    <b>${esc(l.title)}</b><br>${addr(l)}<br>
    ${l.area} m²${l.rooms ? ` · ${l.rooms} izb.` : ''}<br>
    <b>${fmt(l.price)}</b>${l.deal === 'prenajom' ? ' / mes.' : ` · ${fmt(Math.round(l.price / l.area))}/m²`}
    ${l.agency ? `<br><small>${esc(l.agency)}</small>` : ''}
    ${l.url ? `<br><a href="${esc(l.url)}" target="_blank" rel="noopener">Zobraziť inzerát ↗</a>` : ''}`;
}

function applyFilters() {
  const f = Object.fromEntries(new FormData(form));
  filtered = all.filter(l => matches(l, f));
  cluster.clearLayers();
  cluster.addLayers(filtered.map(l => markers.get(String(l.id))));
  renderStats();
  renderList();
}

function renderList() {
  const b = map.getBounds();
  const key = sortEl.value.replace('-', ''), dir = sortEl.value.startsWith('-') ? -1 : 1;
  const val = l => key === 'ppm' ? l.price / l.area : l[key];
  const visible = filtered.filter(l => b.contains([l.lat, l.lon])).sort((a, c) => dir * (val(a) - val(c)));
  const avg = visible.length ? Math.round(visible.reduce((s, l) => s + l.price / l.area, 0) / visible.length) : 0;
  statsEl.textContent = `${visible.length} z ${filtered.length} ponúk vo výreze` + (avg ? ` · priemer ${fmt(avg)}/m²` : '');
  listEl.innerHTML = visible.slice(0, 200).map(l => `
    <li data-id="${esc(l.id)}" tabindex="0">
      <span class="badge ${l.type}">${l.type}</span>
      <b>${esc(l.title)}</b> · ${l.area} m²
      <div class="addr">${addr(l)}${l.agency ? ` · ${esc(l.agency)}` : ''}</div>
      <div class="price">${fmt(l.price)}${l.deal === 'prenajom' ? ' / mes.' : ` <small>${fmt(Math.round(l.price / l.area))}/m²</small>`}</div>
    </li>`).join('') + (visible.length > 200 ? '<li class="more">…priblížte mapu pre ďalšie ponuky</li>' : '');
  saveHash();
}

// Quantile colour scale over a list of values: q(i) = lower bound of colour step i.
function scale(values) {
  const v = [...values].sort((a, b) => a - b);
  const q = i => v[Math.floor(i * (v.length - 1) / COLORS.length)] ?? 0;
  return { q, color: x => COLORS[Math.max(0, COLORS.findLastIndex((_, i) => x >= q(i)))] };
}
const legendScale = q => COLORS.map((c, i) => `<i style="background:${c}"></i>od ${fmt(Math.round(q(i)))}`).join('<br>');

// Official prices: NBS (asking, by okres) or ŠÚ SR (transactions, by kraj), from data/official-prices.json.
const officialLayer = L.layerGroup();
let officialSrc = hash.get('src') || 'nbs', official, geo = {};
async function renderOfficial() {
  if (mode !== 'official') return officialLayer.clearLayers();
  official ??= await fetch('data/official-prices.json').then(r => r.json());
  if (!official[officialSrc]) officialSrc = 'nbs';
  const ds = official[officialSrc], level = ds.level;
  geo[level] ??= await fetch(`data/${level}.geojson`).then(r => r.json());
  if (mode !== 'official') return;
  const values = ds.values || {}, { q, color } = scale(Object.values(values));
  officialLayer.clearLayers();
  L.geoJSON(geo[level], {
    style: f => ({ color: '#fff', weight: 1, fillColor: values[f.properties.name] ? color(values[f.properties.name]) : '#cbd5e1', fillOpacity: 0.7 }),
    onEachFeature: (f, layer) => {
      const v = values[f.properties.name], ch = ds.change?.[f.properties.name];
      layer.bindTooltip(v ? Math.round(v).toLocaleString('sk-SK') : '', { direction: 'center', permanent: !!v, className: 'cell-label' });
      layer.bindPopup(`<b>${esc(f.properties.name)} kraj</b><br>${v ? fmt(Math.round(v)) + '/m²' : 'bez údajov'}` +
        (ch != null ? `<br>${ch >= 0 ? '+' : ''}${(ch * 100).toLocaleString('sk-SK', { maximumFractionDigits: 1 })} % medziročne` : ''));
    },
  }).addTo(officialLayer);
  const el = legend.getContainer();
  const many = Object.keys(official).length > 1;
  el.innerHTML = (many ? `<select id="src" aria-label="Zdroj oficiálnych cien">${Object.entries(official).map(([k, d]) =>
      `<option value="${k}"${k === officialSrc ? ' selected' : ''}>${esc(d.label)}</option>`).join('')}</select>` : `<b>${esc(ds.label)}</b>`) + `<br>
    ${Object.keys(values).length ? `<b>${esc(ds.period)}</b><br>${legendScale(q)}` : '<i class="none"></i>Dáta zatiaľ nie sú stiahnuté'}
    <br><small>Zdroj: <a href="${esc(ds.source_url)}" target="_blank" rel="noopener">${esc(ds.source)}</a> · hranice © ÚGKK SR, CC BY 4.0</small>`;
  if (many) el.querySelector('#src').onchange = e => { officialSrc = e.target.value; renderOfficial(); saveHash(); };
  L.DomEvent.disableClickPropagation(el);
}

// Price map: average €/m² in a grid whose cell size follows the zoom level.
function renderStats() {
  statsLayer.clearLayers();
  if (mode !== 'stats') return;
  const size = 0.8 / 2 ** (map.getZoom() - 8), cells = new Map();
  // land €/m² is ~10× lower than flats/houses, so mixing them would make the map meaningless
  const type = form.elements.type.value;
  for (const l of filtered.filter(l => type === 'pozemok' || l.type !== 'pozemok')) {
    const k = `${Math.floor(l.lat / size)},${Math.floor(l.lon / (size * 1.5))}`;
    const c = cells.get(k) || cells.set(k, { sum: 0, n: 0 }).get(k);
    c.sum += l.price / l.area; c.n++;
  }
  const { q, color } = scale([...cells.values()].map(c => c.sum / c.n));
  for (const [k, c] of cells) {
    const [y, x] = k.split(',').map(Number), avg = c.sum / c.n;
    const bounds = [[y * size, x * size * 1.5], [(y + 1) * size, (x + 1) * size * 1.5]];
    L.rectangle(bounds, { color: '#fff', weight: 1, fillColor: color(avg), fillOpacity: 0.65 })
      .bindTooltip(Math.round(avg).toLocaleString('sk-SK'), { direction: 'center', permanent: true, className: 'cell-label' })
      .bindPopup(`<b>${fmt(Math.round(avg))}/m²</b><br>priemer z ${c.n} ponúk`)
      .addTo(statsLayer);
  }
  const el = legend.getContainer();
  if (el) el.innerHTML = '<b>Priemer €/m²</b>' + (type === 'pozemok' ? '' : ' <small>(bez pozemkov)</small>') + '<br>' + legendScale(q);
}

function setMode(m) {
  mode = m;
  for (const b of document.querySelectorAll('#mode button')) b.setAttribute('aria-pressed', b.dataset.mode === m);
  for (const layer of [cluster, statsLayer, officialLayer]) map.removeLayer(layer);
  legend.remove();
  ({ pins: cluster, stats: statsLayer, official: officialLayer })[m].addTo(map);
  if (m !== 'pins') legend.addTo(map);
  renderStats(); renderOfficial(); saveHash();
}

// Links to the same search on other portals. Only realitymap.sk has a known URL format for map position;
// its deal_type=predaj and property_type=house come from a real URL, other values are not verified so they are left out.
const PORTALS = [
  ['nehnutelnosti.sk', 'https://www.nehnutelnosti.sk/'],
  ['topreality.sk', 'https://www.topreality.sk/mapa-nehnutelnosti.html'],
  ['overnehnutelnost.sk', 'https://www.overnehnutelnost.sk/mapa-nehnutelnosti-bratislava.html'],
  ['reality.bazos.sk', 'https://reality.bazos.sk/'],
  ['babyty.sk', 'https://www.babyty.sk/'],
  ['nomerio.com', 'https://nomerio.com/sk'],
  ['realstats.sk', 'https://realstats.sk/mapa'],
  ['realityradar.eu', 'https://realityradar.eu/cenova-mapa-slovenska'],
];
function renderPortals() {
  const c = map.getCenter(), f = form.elements;
  const rm = new URLSearchParams({ lat: c.lat.toFixed(5), lon: c.lng.toFixed(5), zoom: map.getZoom() });
  if (f.deal.value === 'predaj') rm.set('deal_type', 'predaj');
  if (f.type.value === 'dom') rm.set('property_type', 'house');
  const links = [['realitymap.sk (tento výrez)', 'https://realitymap.sk/map?' + rm], ...PORTALS];
  document.getElementById('portals').innerHTML = '<b>Hľadať aj na:</b> ' +
    links.map(([name, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}</a>`).join(' · ');
}

function saveHash() {
  renderPortals();
  const c = map.getCenter();
  const p = new URLSearchParams({ lat: c.lat.toFixed(5), lon: c.lng.toFixed(5), zoom: map.getZoom(), sort: sortEl.value, mode });
  if (mode === 'official') p.set('src', officialSrc);
  for (const [k, v] of new FormData(form)) if (v) p.set(k, v);
  history.replaceState(null, '', '#' + p);
}

function openListing(id) {
  const m = markers.get(id);
  cluster.zoomToShowLayer(m, () => m.openPopup());
  document.body.classList.remove('show-list');
  toggle.textContent = 'Zoznam';
}

listEl.addEventListener('click', e => { const li = e.target.closest('li[data-id]'); if (li) openListing(li.dataset.id); });
listEl.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset.id) openListing(e.target.dataset.id); });
form.addEventListener('input', applyFilters);
form.addEventListener('reset', () => setTimeout(applyFilters));
sortEl.addEventListener('change', renderList);
map.on('moveend', renderList);
map.on('zoomend', renderStats);
document.getElementById('mode').addEventListener('click', e => e.target.dataset.mode && setMode(e.target.dataset.mode));
L.DomEvent.disableClickPropagation(document.getElementById('mode'));
const toggle = document.getElementById('toggle');
toggle.addEventListener('click', () => { toggle.textContent = document.body.classList.toggle('show-list') ? 'Mapa' : 'Zoznam'; });

fetch('data/listings.json').then(r => r.json()).then(data => {
  all = data;
  for (const l of all) {
    const icon = L.divIcon({ className: `pin ${l.type}`, html: shortPrice(l), iconSize: null });
    markers.set(String(l.id), L.marker([l.lat, l.lon], { icon, title: l.title }).bindPopup(popup(l)));
  }
  applyFilters();
  setMode(mode);
}).catch(err => { statsEl.textContent = 'Nepodarilo sa načítať ponuky: ' + err.message; });
