# Mapa nehnuteľností

Statická webová aplikácia (bez servera) na GitHub Pages: ponuky nehnuteľností na mape Slovenska.

- **Ponuky** – mapa s cenovými štítkami (zoskupovanie bodov), zoznam ponúk vo výreze mapy, zoradenie, detail v okne.
- **Cenová mapa €/m²** – priemerná cena za m² v mriežke, ktorá sa zjemňuje s priblížením (pozemky sa počítajú zvlášť).
- **Oficiálne ceny** – priemerné ponukové ceny bývania €/m² po krajoch z NBS (posledný štvrťrok + medziročná zmena), každú noc sa aktualizujú (`scripts/import-nbs.js`). Zdroj: Národná banka Slovenska; hranice krajov © ÚGKK SR (ZBGIS), CC BY 4.0, cez [drakh/slovakia-gps-data](https://github.com/drakh/slovakia-gps-data).
- Filtre: predaj/prenájom, typ, izby, cena, plocha, mesto/ulica.
- Stav (poloha, zoom, filtre, režim) je v URL – odkaz sa dá zdieľať.
- Funguje aj na mobile (tlačidlo Zoznam/Mapa).

## Dáta

`data/listings.json` obsahuje **ukážkové (vymyslené) ponuky** vygenerované skriptom `node scripts/generate.js`.
Vlastné ponuky stačí zapísať do `data/listings.json` v rovnakom formáte:

```json
{"id":1,"title":"3-izbový byt","deal":"predaj","type":"byt","rooms":3,"area":84,"price":331000,
 "city":"Bratislava","street":"Hlavná 1","lat":48.1498,"lon":17.1119,
 "url":"https://…","image":"https://…","agency":"RK Example"}
```

`deal`: `predaj` | `prenajom` · `type`: `byt` | `dom` | `pozemok` · cena pri prenájme je mesačná · `url`, `image`, `agency` sú voliteľné.

## XML feedy realitných kancelárií

Skutočné ponuky sa načítajú z XML feedov, ktoré kancelárie posielajú na realitné portály. GitHub Action
`.github/workflows/import-feeds.yml` ich každú noc stiahne a prepíše `data/listings.json`. Ručne sa dá spustiť
cez **Actions → Import XML feedov a cien NBS → Run workflow**.

1. Dohodnite sa s kanceláriou, že vám poskytne URL svojho XML exportu (bežná funkcia realitných softvérov).
2. Pridajte feed do `feeds.json`. Každá kancelária má iný formát, preto feed nesie mapovanie polí:
   - `items` – cesta k jednotlivým ponukám v XML (napr. `export.property`),
   - `fields` – odkiaľ vziať každé pole (bodka = vnorený tag, `@_id` = atribút `id`),
   - `values` – preklad hodnôt na `predaj`/`prenajom` a `byt`/`dom`/`pozemok`.

   Hotový príklad je v `examples/feeds.example.json` pre feed `examples/sample-feed.xml`.
3. Ak URL feedov nemajú byť verejné, vložte celý obsah `feeds.json` do secretu repozitára `FEEDS_JSON`
   (Settings → Secrets and variables → Actions) a v `feeds.json` nechajte `{ "feeds": [] }`.

Ponuky bez GPS súradníc, s neznámym typom, bez ceny alebo plochy sa preskočia a vypíšu v logu akcie.
Odkazy a fotky sa prijmú len ako `http(s)`. Kým je `feeds.json` prázdny, ostávajú ukážkové dáta.

Lokálne: `npm ci`, `npm test`, `npm run import`.

## Spustenie lokálne

```bash
python3 -m http.server 8000
```

a otvoriť http://localhost:8000.

## GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)` → Save.

Mapové podklady © OpenStreetMap, knižnice Leaflet a Leaflet.markercluster (v priečinku `vendor/`).
