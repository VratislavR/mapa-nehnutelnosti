# Slovenské mapové agregátory nehnuteľností (overnehnutelnost.sk, babyty.sk, nomerio.com, realitymap.sk a podobné SK/CZ služby)

> **Ako to vzniklo (prečítajte si ako prvé):** Stránky som nedokázal otvoriť. WebFetch skončil chybou `ENOTFOUND` pre overnehnutelnost.sk, babyty.sk, nomerio.com, realitymap.sk, techbox.sk aj uniza.sk, pretože tieto hosty nie sú povolené v sieťových nastaveniach session. Všetky tvrdenia nižšie pochádzajú z výňatkov a zhrnutí vyhľadávača (WebSearch) z uvedených URL, nie z celých strán, ktoré by som sám prečítal. Čísla sú vlastné tvrdenia prevádzkovateľov. Stav zodpovedá decembru 2026.

## 1. Kto prevádzkuje jednotlivé služby, odkiaľ berú dáta a ako často sa obnovujú

### Takeaway
Všetky štyri SK služby sú malé nezávislé projekty (hobby/študentské/startup). Dáta získavajú automatickým zberom verejných inzerátov z veľkých portálov (nehnutelnosti.sk, topreality.sk, reality.sk, bazos.sk). Žiadna z nich podľa nájdených zdrojov nemá dátové zmluvy ani XML feedy od kancelárií; realitymap.sk je jediná, ktorá uvádza, že sa kancelárie môžu „pridať“.

### Cited Findings
**babyty.sk („BA byty“)**
- Je to mapa bytov na predaj v Bratislave, ktoré sú inzerované na slovenských realitných portáloch. Každý inzerát sa zobrazí len raz, a ak je rovnaký inzerát na viacerých portáloch, mapa odkazuje len na jeden z nich. — [babyty.sk/about](https://babyty.sk/about)
- Ako zdroje uvádza nehnutelnosti.sk, reality.sk, bazos.sk a topreality.sk. Obsah sa obnovuje v priemere každé 2–3 dni. Kontakt: mapabytov@gmail.com. — [babyty.sk/about](https://babyty.sk/about)
- Na titulke uvádza približne 4 025 bytov a filtre podľa ceny, plochy a počtu izieb. — [babyty.sk](https://www.babyty.sk/)
- Prevádzkovateľa (firmu ani IČO) som v nájdených zdrojoch nenašiel.

**nomerio.com (predtým MapaBytov)**
- Začínal ako hobby web pod názvom „MapaBytov“, ktorý dlho pokrýval len bratislavské byty. — [techbox.sk](https://www.techbox.sk/zabudnite-na-nekonecne-scrollovanie-realitnych-portalov-je-tu-nomerio)
- Tvrdí, že má asi 2,3 mil. aktívnych aj historických inzerátov zo SK a CZ (byty, domy, pozemky, garáže, komerčné objekty). — [techbox.sk](https://www.techbox.sk/zabudnite-na-nekonecne-scrollovanie-realitnych-portalov-je-tu-nomerio); [nomerio.com/sk](https://nomerio.com/sk)
- Podľa vlastných stránok zbiera inzeráty „z celého slovenského internetu“, čistí ich pomocou AI a porovnáva s vlastným cenovým modelom. AI vyťahuje údaje z textu inzerátov a napája ich na geolokačnú službu, aby inzerát umiestnila na mapu. — [nomerio.com/sk](https://nomerio.com/sk); [techbox.sk](https://www.techbox.sk/zabudnite-na-nekonecne-scrollovanie-realitnych-portalov-je-tu-nomerio)
- Cieľom je stať sa „európskym Zillow“ pre región CEE (SK, CZ, PL, UA) a hľadať nehnuteľnosti predávané pod trhovou cenou. Firma hľadá investorov v ranej fáze. Podľa príspevku zakladateľa ju Slovak Business Agency vybrala do akcelerátora SOSA v USA. Tieto informácie pochádzajú z LinkedIn príspevkov zakladateľov a sú teda propagačné. — [LinkedIn – Jakub Zilincan](https://www.linkedin.com/in/jakubzilincan); [LinkedIn – Michal Juríček](https://www.linkedin.com/in/michal-jur%C3%AD%C4%8Dek-8845978b/)
- Zakladateľov ani firmu som z výňatkov jednoznačne neidentifikoval. Vo výsledkoch sa opakovane objavujú LinkedIn profily J. Zilincana a M. Juríčka, ich úlohu v projekte však z výňatkov nedokážem overiť.

**realitymap.sk**
- Podľa vlastného „O projekte“ denne prehľadáva a aktualizuje viac ako 80 000 ponúk z celého Slovenska od viac ako 1 200 realitných kancelárií. Iná stránka webu uvádza približne 89 000 ponúk. — [realitymap.sk/about](https://www.realitymap.sk/about)
- Cenové stránky čerpajú z „verejných inzerátov viac ako 1 200 kancelárií“. Kancelárie sa môžu na platformu pridať. — [realitymap.sk/ceny/prenajom/vsetky](https://realitymap.sk/ceny/prenajom/vsetky)
- Kontakt: realitymap@realitymap.sk. Má Facebook (založený pravdepodobne v r. 2023 podľa ID stránky), Instagram a blog. — [realitymap.sk](https://realitymap.sk/); [Facebook](https://www.facebook.com/p/realitymapsk-61551124477207/); [Instagram](https://www.instagram.com/realitymap_sk/)
- Prevádzkovateľa v nájdených výňatkoch nikde nemenujú.
- Pozor na zámenu: realitymapa.sk je iný, starší web. Podľa jeho oznamu ukončil prevádzku, pretože Google začal účtovať za používanie máp. — [realitymapa.sk](http://www.realitymapa.sk/)

**overnehnutelnost.sk**
- Je to študentský startup Tomáša Barčíka (UNIZA), finalistu University Student Startup Cup 2026, ktorý podporuje Centrum transferu technológií UNIZA. — [UNIZA tlačová správa](https://www.uniza.sk/index.php/verejnost/uniza-a-media/tlacove-spravy/6890-student-uniza-rozvija-vlastny-startup-ktory-pomoze-pri-analyze-nehnutelnosti); [my.sme.sk](https://my.sme.sk/zilina/c/student-uniza-rozvija-vlastny-startup-ktory-pomoze-pri-analyze-nehnutelnosti)
- Funkcia „Realitný radar“ je AI skener, ktorý priebežne sleduje nehnutelnosti.sk, TopReality a Bazoš a vracia inzeráty s cenou za m² a priamymi odkazmi na originál. — [overnehnutelnost.sk/skener.html](https://www.overnehnutelnost.sk/skener.html)
- Mapa podľa webu ukazuje „desiatky tisíc ponúk“; článok o cenách uvádza viac ako 90 000 aktívnych ponúk. — [overnehnutelnost.sk](https://www.overnehnutelnost.sk/); [clanok-ceny-bytov-2026](https://www.overnehnutelnost.sk/clanok-ceny-bytov-2026.html)
- Overenie pred kúpou využíva list vlastníctva a kataster (vrátane časti C – ťarchy), územné plány, geodáta, exekúcie a povodňové riziko. — [overnehnutelnost.sk/overenie.html](https://www.overnehnutelnost.sk/overenie.html)
- Projekt deklaruje, že je zadarmo a nie je financovaný realitnými kanceláriami. — [overnehnutelnost.sk](https://www.overnehnutelnost.sk/)

**Ďalšie SK agregátory, ktoré sa objavili vo výsledkoch**
- Reality Radar (realityradar.eu) tvrdí, že pokrýva približne 90 % SK trhu z nehnutelnosti.sk, reality.sk, TOPReality.sk a ďalších. Zverejňuje metodiku zberu dát a podľa podmienok je to platforma pre podnikateľov. — [realityradar.eu/metodologia](https://realityradar.eu/metodologia); [realityradar.eu/Terms](https://realityradar.eu/Terms)
- Reality-Scan.com sa opisuje ako „popredný slovenský agregátor“, ktorý automaticky zbiera, deduplikuje a analyzuje inzeráty. — [reality-scan.com](https://reality-scan.com/)
- Na Apify sú verejne dostupné hotové scrapery pre nehnutelnosti.sk (15 000+ inzerátov) aj topreality.sk. — [Apify nehnutelnosti scraper](https://apify.com/nogards95/nehnutelnosti-sk-scraper); [Apify topreality](https://apify.com/appealing_jingle/top-reality-scraper/api/python)
- TopReality patrí do skupiny Nehnuteľnosti.sk, takže dva z hlavných zdrojov majú rovnakého vlastníka. — [topreality.sk](https://www.topreality.sk/)

**CZ porovnanie**
- Realingo zbiera ponuky z ceskereality.cz, moravskereality.cz, hyperreality.cz, reality.bazos.cz a ďalších. Má bezplatnú cenovú mapu z inzerátov za posledných 12 mesiacov. — [geeklife.cz](https://www.geeklife.cz/cesky-realitni-agregator-ktery-chce-zjednodusit-hledani-bydleni-to-je-realingo/); [realingo.cz/cenova-mapa](https://www.realingo.cz/cenova-mapa)
- RealScout sleduje Sreality, Bezrealitky, iDNES a Bazoš (podľa neho približne 90 % trhu). Realitify ponúka agregáciu bez duplicít, index nájmov a strážneho psa. RealityMon ukazuje ponuky na mape (idnes, sreality, bezrealitky). — [realscout.cz](https://realscout.cz/agregator-realit); [realitify.cz](https://realitify.cz/); [realitymon.cz](https://www.realitymon.cz/)
- REAS (Atlas cen) je mapa predaných nehnuteľností napojená na Katastrálny úrad ČR, nie mapa ponúk. — [reas.cz/cenova-mapa](https://www.reas.cz/cenova-mapa)

### Inferences
- E-mail babyty.sk (mapabytov@gmail.com) a pôvodný názov Nomeria („MapaBytov“, hobby web len pre bratislavské byty) silno naznačujú, že babyty.sk je pôvodný alebo pozostalý projekt tímu, ktorý dnes robí Nomerio. Nie je to potvrdené.
- Vzorec trhu je jednoduchý: scrape niekoľkých portálov, deduplikácia, umiestnenie na mapu a odkaz na originál. Feedy od kancelárií má najviac realitymap.sk („kancelárie sa môžu pridať“), aj to je však nejasné.
- Obnova dát sa pohybuje od „denne“ (realitymap) cez „priebežne“ (overnehnutelnost radar) po 2–3 dni (babyty).

### Gaps
- Prevádzkujúce firmy a IČO (finstat/orsr) pre babyty.sk, nomerio.com a realitymap.sk som nenašiel; stránky sa nedali otvoriť.
- Dátumy spustenia nepoznám, okrem nepriameho náznaku pri realitymap (FB stránka približne z r. 2023) a overnehnutelnost (súťaž 2026). Dátum techbox článku o Nomeriu nepoznám.
- Overnehnutelnost.sk: podmienky ani GDPR stránka sa nenašli.

## 2. Odkaz na originál vs. plný obsah, funkcie a UX

### Takeaway
Bežný štandard je zobraziť na mape kľúčové údaje (cena, plocha, €/m², dni v ponuke, zmeny ceny) a pre detail poslať používateľa na pôvodný inzerát. Odlišovacie prvky sú cenová história, „dni v ponuke“, deduplikácia, cenové mapy podľa lokality a AI ohodnotenie.

### Cited Findings
- babyty: duplicitné inzeráty sa zlúčia a mapa odkazuje len na jeden zdrojový portál. Filtre: cena, plocha, izby. — [babyty.sk/about](https://babyty.sk/about); [babyty.sk](https://www.babyty.sk/)
- realitymap: každý riadok inzerátu odkazuje na pôvodný inzerát. Zobrazuje dni v ponuke a zmenu ceny (napr. „121 dní, −16 000 €, 433 000 €“). Ponúka porovnanie ceny s podobnými ponukami v okolí, cenovú mapu a 3-ročnú históriu (mesačne typická cena, €/m², počet ponúk) pre SR, okresy aj obce. Filtre: typ transakcie (predaj/prenájom) a typ nehnuteľnosti (byt/dom/všetky). Ponúka aj ocenenie bytu či domu. — [realitymap.sk/about](https://www.realitymap.sk/about); [realitymap.sk/nehnutelnosti/predaj/byty/rakusko](https://realitymap.sk/nehnutelnosti/predaj/byty/rakusko); [realitymap.sk](https://realitymap.sk/)
- realitymap má SEO štruktúru URL `/nehnutelnosti/{predaj|prenajom}/{byty|domy|vsetky|…}/{obec}` a `/ceny/{predaj|prenajom}/{byty|domy|pozemky|komercne|vsetky}/{lokalita}`. Parametre `deal_type`/`property_type` v URL mapy som v nájdených výňatkoch nevidel. — [realitymap.sk/ceny/predaj/byty/bratislava-iii-nove-mesto](https://realitymap.sk/ceny/predaj/byty/bratislava-iii-nove-mesto)
- nomerio: filtre podľa krajiny, mesta, typu ponuky, typu a stavu nehnuteľnosti. Detail ukazuje aktuálnu aj predchádzajúcu cenu, €/m², históriu zmien a graf trendu. Sekcia „Pre investorov“ odhaduje trhovú hodnotu a výnos z prenájmu či predaja. AI deduplikuje a normalizuje plochy a dispozície. Má SEO stránky s cenami podľa mestskej časti (obdobie 10/2025–10/2026). — [nomerio.com/sk/nehnutelnosti/bratislava-nove-mesto/byty](https://nomerio.com/sk/nehnutelnosti/bratislava-nove-mesto/byty); [nomerio.com/sk/mapa/sk/predaj/slovensko/byty](https://nomerio.com/sk/mapa/sk/predaj/slovensko/byty)
- nomerio má cenovú mapu pre SK aj CZ. URL `nomerio.com/register/map` naznačuje, že časť mapy je za registráciou. — [nomerio.com/register/map](https://nomerio.com/register/map); [nomerio.com/cz/mapa](https://nomerio.com/cz/mapa)
- overnehnutelnost: mapa ponúk s €/m² v jednom pohľade, radar s priamymi odkazmi na originál, AI odhad ceny, kontrola rizík, odhad nákladov na rekonštrukciu a overenie LV/ťarchy. — [overnehnutelnost.sk](https://www.overnehnutelnost.sk/); [overnehnutelnost.sk/skener.html](https://www.overnehnutelnost.sk/skener.html)

### Inferences
- Nikto z nich podľa výňatkov nepreberá plné popisy ani fotky; dominuje odkaz na originál. To je aj právne najbezpečnejší model, pretože minimalizuje prevzatie podstatnej časti databázy a autorských diel (fotiek a textov).
- Funkcie, ktoré sa oplatí okopírovať pre statickú mapu na GitHub Pages:
  - „dni v ponuke“ a zmena ceny
  - €/m² ako farba markera
  - deduplikácia naprieč portálmi s jedným odkazom na originál
  - SEO cenové stránky podľa lokality
  - porovnanie s okolím (medián €/m² v okruhu)
  - filtre predaj/prenájom a typ nehnuteľnosti v URL

### Gaps
- Či niektorá služba ponúka strážneho psa alebo e-mailové upozornenia, filter majiteľ vs. RK a clustering markerov, sa z výňatkov nedalo overiť (okrem CZ Realitify, ktorý strážneho psa má).

## 3. Monetizácia a právne spory

### Takeaway
SK mapové agregátory sú zatiaľ prevažne bezplatné. Náznaky monetizácie: registrácia a investorské funkcie (Nomerio), B2B platforma (Reality Radar), platené overenie nehnuteľnosti (OverNehnutelnost). Súdny spor o scraping SK realitných portálov som nenašiel.

### Cited Findings
- OverNehnutelnost: odhad ceny, kontrola rizík a inzeráty sú zadarmo. Report z overenia sa doručuje e-mailom a do sekcie „Moje reporty“; cenu reportu som nenašiel. — [overnehnutelnost.sk](https://www.overnehnutelnost.sk/); [overnehnutelnost.sk/overenie.html](https://www.overnehnutelnost.sk/overenie.html)
- Nomerio: registrácia pre mapu, investorská sekcia, hľadanie investorov a ambícia „európskeho Zillow“. — [nomerio.com/register/map](https://nomerio.com/register/map); [LinkedIn – Jakub Zilincan](https://www.linkedin.com/in/jakubzilincan)
- Reality Radar: podmienky ho definujú ako „platformu určenú podnikateľom“ so slovenskou súdnou príslušnosťou. — [realityradar.eu/Terms](https://realityradar.eu/Terms)
- Vyhľadávanie (agregátor + scraping + súd + nehnutelnosti.sk) nevrátilo žiadne rozhodnutie ani mediálny spor. — [realityradar.eu/porovnanie-realitnych-portalov](https://realityradar.eu/porovnanie-realitnych-portalov) (výsledok vyhľadávania bez súdnej veci)
- Odstrašujúci prípad nákladov na mapy: realitymapa.sk skončila kvôli spoplatneniu Google Maps. — [realitymapa.sk](http://www.realitymapa.sk/)

### Inferences
- Pre statickú aplikáciu na GitHub Pages: použiť OpenStreetMap/Leaflet namiesto Google Maps (pozri realitymapa.sk). Ukladať len fakty (cena, plocha, poloha, URL) a odkazovať na originál. Cesta cez XML feedy kancelárií so súhlasom je právne čistejšia ako scraping, keďže na to nikto zo SK konkurencie výslovne nestavia, a je to teda diferenciátor.

### Gaps
- Chýba právna analýza (sui generis právo k databázam podľa slovenského autorského zákona) a obchodné podmienky nehnutelnosti.sk/topreality.sk k automatizovanému zberu; vyhľadávanie ich nevrátilo.
- Chýbajú cenníky a návštevnosť jednotlivých služieb.
