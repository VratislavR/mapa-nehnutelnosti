# Mapa nehnuteľností

Statická webová aplikácia (bez servera) na GitHub Pages: ponuky nehnuteľností na mape Slovenska.

- **Ponuky** – mapa s cenovými štítkami (zoskupovanie bodov), zoznam ponúk vo výreze mapy, zoradenie, detail v okne.
- **Cenová mapa €/m²** – priemerná cena za m² v mriežke, ktorá sa zjemňuje s priblížením (pozemky sa počítajú zvlášť).
- Filtre: predaj/prenájom, typ, izby, cena, plocha, mesto/ulica.
- Stav (poloha, zoom, filtre, režim) je v URL – odkaz sa dá zdieľať.
- Funguje aj na mobile (tlačidlo Zoznam/Mapa).

## Dáta

`data/listings.json` obsahuje **ukážkové (vymyslené) ponuky** vygenerované skriptom `node scripts/generate.js`.
Vlastné ponuky stačí zapísať do `data/listings.json` v rovnakom formáte:

```json
{"id":1,"title":"3-izbový byt","deal":"predaj","type":"byt","rooms":3,"area":84,"price":331000,
 "city":"Bratislava","street":"Hlavná 1","lat":48.1498,"lon":17.1119}
```

`deal`: `predaj` | `prenajom` · `type`: `byt` | `dom` | `pozemok` · cena pri prenájme je mesačná.

## Spustenie lokálne

```bash
python3 -m http.server 8000
```

a otvoriť http://localhost:8000.

## GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)` → Save.

Mapové podklady © OpenStreetMap, knižnice Leaflet a Leaflet.markercluster (v priečinku `vendor/`).
