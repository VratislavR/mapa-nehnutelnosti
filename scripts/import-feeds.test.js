const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { parseFeed } = require('./import-feeds');

test('sample feed is mapped and validated', () => {
  const root = path.join(__dirname, '..');
  const feed = JSON.parse(fs.readFileSync(path.join(root, 'examples/feeds.example.json'))).feeds[0];
  const { listings, errors } = parseFeed(fs.readFileSync(path.join(root, feed.url), 'utf8'), feed);
  assert.equal(listings.length, 2);
  assert.deepEqual(listings[0], {
    id: 'Ukážková RK:A-101', title: 'Slnečný 2-izbový byt s balkónom', deal: 'predaj', type: 'byt', rooms: 2,
    area: 54.5, price: 189000, city: 'Bratislava', street: 'Šancová 12', lat: 48.1556, lon: 17.1163,
    url: 'https://www.example-rk.sk/ponuka/A-101', image: 'https://www.example-rk.sk/foto/A-101.jpg', agency: 'Ukážková RK',
  });
  assert.equal(listings[1].deal, 'prenajom');
  assert.equal(listings[1].url, '', 'javascript: link must be dropped');
  assert.equal(listings[1].title, 'Rodinný dom');
  assert.equal(errors.length, 2); // no GPS, unknown deal type
});
