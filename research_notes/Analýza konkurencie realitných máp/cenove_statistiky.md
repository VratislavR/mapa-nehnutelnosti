# Cenové štatistiky nehnuteľností na Slovensku – weby konkurencie a oficiálne dáta (stav k 12/2026)

> **Obmedzenie prístupu:** Z tejto session sa nedalo pripojiť priamo na realstats.sk, realityradar.eu, nbs.sk, statistics.sk, skgeodesy.sk ani ec.europa.eu (sieť ich nepovolila, DNS ENOTFOUND). Všetky zistenia sú z výsledkov vyhľadávania, z ktorých väčšina sú tlačové správy (TASR/teraz.sk, SITA, startitup) a dokumenty NBS v PDF. Nič, čo je tu uvedené o realstats.sk a realityradar.eu, sa nepodarilo overiť. Overiť to treba ručne v prehliadači.

## 1. Odkiaľ berú čísla realstats.sk a realityradar.eu (a nehnutelnosti.sk, NARKS)?

### Takeaway
Pre realstats.sk ani realityradar.eu sa nenašla žiadna stránka, ktorú by vyhľadávač indexoval. Ich zdroj dát, granularita aj obchodný model teda zostávajú neoverené. Vo verejnom priestore sa slovenské „cenové mapy“ opierajú o ponukové (inzerované) ceny z portálov: United Classifieds (nehnutelnosti.sk) a NARKS (reality.sk). Najpravdepodobnejšie je, že nové weby buď scrapujú inzeráty, alebo preberajú agregáty NBS či ŠÚ SR. Je to však len odhad.

### Cited Findings
- Vyhľadávanie „realstats.sk“ nevrátilo nijakú stránku z tejto domény. Našiel sa iba nesúvisiaci WordPress plugin „realstats“, ktorý je uzavretý od 2022. — [WordPress plugin realstats](https://et.wordpress.org/plugins/realstats/advanced/)
- Vyhľadávanie „realityradar.eu cenová mapa Slovenska“ nevrátilo nijakú stránku z domény realityradar.eu. — (výsledky vyhľadávania bez zhody; napr. [startitup – Za 1 byt v Bratislave kúpiš 6 v Poltári](https://www.startitup.sk/za-1-byt-v-bratislave-kupis-6-bytov-v-poltari-realitny-trh-rozdeluje-slovensko/))
- Iný slovenský nástroj, mapakvality.sk, propaguje iba osobný LinkedIn profil. Nie je to overené. — [LinkedIn Filip Toth](https://sk.linkedin.com/in/filip-toth-0ba78b50)
- **nehnutelnosti.sk (United Classifieds):** cenové analýzy portálu vychádzajú „z údajov aplikácie Trhové reporty portálu Nehnuteľnosti.sk, ktoré sme spracovali v spolupráci so Slovenskou akadémiou vied“. Ide o dáta z inzerátov, teda o ponukové ceny. — [nehnutelnosti.sk – Rodinné domy 2025](https://www.nehnutelnosti.sk/magazin-o-byvani/3450-rodinne-domy-2025-bratislava-s-rekordnym-rastom-v-polovici-krajov-ceny-domov-klesali)
- Analýzy nehnutelnosti.sk uvádzajú údaje aj pre jednotlivé mestá a typy bytov (napr. priemerný 2-izbový byt v Trenčíne ~142 000 €). — [nehnutelnosti.sk – Trh s bytmi si drží tempo](https://www.nehnutelnosti.sk/magazin-o-byvani/3690-trh-s-bytmi-si-drzi-tempo-tahunmi-su-trencin-kosice-a-nove-projekty-v-ziline)
- Tatra banka upozorňuje, že ide o ponukové ceny a že „realizované ceny … sa môžu od nich líšiť“. Priemerná ponuková cena za Q2 2026: 3 041 €/m², byty 3 430 €/m², rodinné domy 2 163 €/m². — [Tatra banka – Kde ceny rastú a kde klesajú](https://www.tatrabanka.sk/sk/blog/ekonomicke-analyzy/kde-ceny-nehnutelnosti-rastu-a-kde-klesaju/)
- **NARKS:** prevádzkuje portál Reality.sk. Jeho databáza má vyše milióna záznamov ponúk a obsahuje aj zozbierané realizované ceny. MF SR si tieto dáta od NARKS zmluvne zabezpečilo. — [CRZ zmluva MF SR – NARKS](https://www.crz.gov.sk//data/att/937265_dokument1.pdf)
- NARKS so spoločnosťou Datalan v roku 2006 spustil „Cenovú mapu nehnuteľností“ (CMN). NBS ju neskôr používala ako zdroj. — [NBS Biatec 2/2018 (Čár)](https://nbs.sk/_img/Documents/_PUBLIK_NBS_FSR/Biatec/Rok2018/02-2018/Biatec_18_2_05Car.pdf); [NBS MU 08_01](https://nbs.sk/_img/Documents/PUBLIK/MU/08_01.PDF)
- Realizačné ceny v staršej databáze NARKS pochádzajú z obchodov uzavretých cez realitné kancelárie, ktorých údaje vstupujú do cenovej mapy NARKS. — [TASR/teraz.sk – ŠÚ SR medziročný rast cien](https://www.teraz.sk/ekonomika/su-sr-medzirocny-rast-cien-nehnute/552721-clanok.html)
- Na porovnanie: český cenovamapa.eu prevádzkuje Gekon s Reality.cz. Slovenska sa netýka. — (z výsledkov vyhľadávania; [tn.nova.cz – cenová mapa](https://tn.nova.cz/zpravy/bydleni/cenova-mapa-domu-bytu-a-pozemku-funguje-uz-pul-roku.html))

### Inferences
- Okresné a obecné €/m² mapy na súkromných weboch takmer určite stoja na inzerovaných cenách. Verejne dostupné okresné dáta sú buď inzertné (NBS z United Classifieds), alebo vlastné scrapy. Transakčné dáta (ŠÚ SR) sa verejne zverejňujú iba po kraje.
- Obchodný model týchto webov sa určiť nedá. Pri realitných portáloch slúžia štatistiky zvyčajne ako lead-gen pre predávajúcich, napríklad cez odhad ceny. Pri nehnutelnosti.sk sú „Trhové reporty“ samostatná aplikácia. Či je platená, sa nepodarilo overiť.

### Gaps
- realstats.sk a realityradar.eu: granularita, metodika, história, zdroj, obchodný model. Nič z toho sa nedá zistiť bez priameho prístupu, ktorý bol z tejto session zablokovaný. Treba ich otvoriť ručne a pozrieť sekciu „O nás“, metodiku a pätičku (napr. „zdroj: NBS“ alebo „podľa inzerátov“).
- Nenašla sa verejná okresná tabuľka NARKS ani jej aktuálny stav.
- Či sú Trhové reporty na nehnutelnosti.sk platené a v akej granularite (okres/obec/ulica), sa neoverilo.

## 2. Ktoré oficiálne SK datasety cien existujú na úrovni okresov, v akom formáte a pod akou licenciou?

### Takeaway
Okresnú granularitu verejne ponúka prakticky iba **NBS – „Ceny nehnuteľností na bývanie“**. Ide o štvrťročné ponukové ceny v €/m² po krajoch a okresoch. Od Q1 2022 ich NBS počíta z databázy United Classifieds, predtým z NARKS. Nepodarilo sa overiť presný súbor XLSX ani licenčné podmienky NBS. ŠÚ SR (DATAcube → STATdata) publikuje transakčný HPI z katastra, ale len za SR a kraje. Eurostat prc_hpi_q je len na úrovni štátu.

### Cited Findings
**NBS – Ceny nehnuteľností na bývanie**
- Sekcia NBS: `https://nbs.sk/statisticke-udaje/vybrane-makroekonomicke-ukazovatele/ceny-nehnutelnosti-na-byvanie/` (vrátane „RRE dashboard“ a poznámky „makroekonomický model“). — [NBS – makroekonomický model](https://nbs.sk/statisticke-udaje/vybrane-makroekonomicke-ukazovatele/ceny-nehnutelnosti-na-byvanie/rre-dashboard/makroekonomicky-model)
- „Od 1. štvrťroku 2022 prebieha výpočet cien nehnuteľností na základe údajov z databázy od spoločnosti United Classifieds.“ Predtým zdrojom boli NARKS a Reality.sk. — [NBS Rýchly komentár (pdf)](https://nbs.sk/dokument/a57b06d7-60f8-4a49-8d0a-2440ae0636c8/stiahnut/?force=true); [NBS RK 2020-02](https://www.nbs.sk/_img/Documents/_komentare/2020/1079_rk_cen_20200204_rev.pdf)
- Ide o ponukové ceny. Napríklad v Q4 2022 „ponukové ceny … klesli o 1,94 %“. — [TASR – ponukové ceny](https://www.teraz.sk/ekonomika/ponukove-ceny-nehnutelnosti-v-3-stv/834064-clanok.html); [NBS dokument](https://nbs.sk/dokument/7d40ff1b-499e-4a53-b4e0-ef3ce341b406/stiahnut/?force=true)
- Výsledky sú členené po krajoch a v komentároch NBS sa menujú aj okresy (napr. Ilava, Myjava, Martin, Liptovský Mikuláš, Banská Bystrica). Okresné dáta teda existujú. — [TASR – NBS rast cien](https://www.teraz.sk/najnovsie/nbs-rast-cien-nehnutelnosti-zostava/960328-clanok.html)
- Posledné hodnoty: Q4 2025 priemer 2 906 €/m², +12 % za rok 2025. Q1 2026 ~3 005 €/m², +3,4 % q/q a +11,3 % y/y. — [TASR – NBS: bývanie v roku 2025 zdraželo o 12 %](https://www.teraz.sk/ekonomika/nbs-byvanie-v-roku-2025-zdrazelo-o-12/938100-clanok.html); [TASR – NBS rast cien](https://www.teraz.sk/najnovsie/nbs-rast-cien-nehnutelnosti-zostava/960328-clanok.html)
- Periodicita je štvrťročná. Vychádza „Rýchly komentár“ k cenám nehnuteľností (séria rk_cen od 2017). — [NBS RK 2017-10](https://www.nbs.sk/_img/Documents/_komentare/2017/754_rk_cen_20171031.pdf); [NBS RK 2021-02](https://www.nbs.sk/_img/documents/_komentare/2021/1223_rk_cen_20210202.pdf)
- Licencia ani podmienky opätovného použitia štatistík NBS sa vo výsledkoch nenašli. — (gap, viď nižšie)

**ŠÚ SR – index cien nehnuteľností na bývanie (HPI) a realizačné ceny**
- HPI je štvrťročný ukazovateľ zmien transakčných cien bytov a domov, ktoré kupujú domácnosti, vrátane pozemku. Zahŕňa nové aj existujúce nehnuteľnosti. ŠÚ SR ho zverejňuje v online databáze zvyčajne 60 dní po skončení štvrťroka. — [Eurostat metadata HPI SK](https://ec.europa.eu/eurostat/cache/metadata/EN/prc_hpi_inx_esmshpi_sk.htm); [Statista](https://www.statista.com/statistics/329775/house-price-index-in-slovakia/)
- Od Q2 2021 ŠÚ SR spracúva ceny z kompletnej databázy katastra. Staršie roky stoja na inej metodike: „Cenová mapa nehnuteľností vybraných realitných kancelárií“. — [startitup – Realizačné ceny zaznamenali rekord](https://www.startitup.sk/zvrat-v-realitach-realizacne-ceny-nehnutelnosti-zaznamenali-rekord/)
- Od Q2 2022 ŠÚ SR „rozšíril výstupy o realizačných cenách nehnuteľností aj na úroveň jednotlivých krajov“. Napríklad BA kraj ~3 190 €/m², KE kraj ~2 102 €/m² (rok v článku nie je uvedený). — [SITA – Ceny bytov a domov rástli rýchlejšie ako mzdy](https://sita.sk/vrealitach/ceny-bytov-a-domov-rastli-rychlejsie-ako-priemerne-mzdy-tykalo-sa-to-vsetkych-regionov-slovenska/); [SITA – ceny spomalili rast](https://sita.sk/vrealitach/ceny-nehnutelnosti-na-byvanie-pocas-leta-spomalili-rast-medzirocne-boli-vyssie-o-145-informuje-statisticky-urad/)
- Q3 2025: ceny +13,4 % y/y a +4,9 % q/q (existujúce +5,5 %, nové +1,9 %). — [TASR – Byty a domy v 3. štvrťroku](https://www.teraz.sk/ekonomika/byty-a-domy-v-3-stvrtroku-medzirocne/923864-clanok.html)
- Všetky dáta portálu vrátane databáz DATAcube a STATdata sú bezplatné. API vracia JSON-stat, CSV, XML, XLSX a ODS. Otvorené dáta ŠÚ SR sú zalistované aj na data.gov.sk. — [ŠÚ SR – Databázy](https://slovak.statistics.sk/wps/portal/ext/Databases/!ut/p/z0/FcxLCsIwEADQE5mZZIrRpQgNihVCaayzkdRPHWzTokWvry7f5gFDDZziW9o4yZBi9_OR56eV977chYAumBw3pB3uqwoxt1BeE2yBpenV59wrVAtDiEg6y-ySrKZ_YZ7FumiBxzjdZ5JuA9QXid0Lxoc7fAHB0b6j/); [ŠÚ SR API help](https://data.statistics.sk/api/html/help-en.html); [ŠÚ SR Open data](https://slovak.statistics.sk/wps/portal/ext/Databases/Open_data/!ut/p/z0/04_Sj9CPykssy0xPLMnMz0vMAfIjo8ziw3wCLJycDB0NDEJ9LA0cg1yMDS28zIycgw31g1Pz9AuyHRUBvgInTQ!!)
- **Dôležité:** podľa stránky ŠÚ SR sa DATAcube po 15. 9. 2026 už neaktualizuje a celý sa presúva do novej databázy STATdata. Automatické sťahovanie treba napojiť na STATdata. — [ŠÚ SR – DATAcube](https://slovak.statistics.sk/wps/portal/ext/Databases/DATAcube_sk/!ut/p/z0/04_Sj9CPykssy0xPLMnMz0vMAfIjo8ziw3wCLJycDB0N_AMDzAwcPb39TIItPQ2Mgo31g1Pz9AuyHRUBbDwNJA!!) (podľa súhrnu z vyhľadávania, priamo neotvorené)
- Kód tabuľky v DATAcube (napr. „sp3001qs“) sa nepodarilo potvrdiť. — gap

**Eurostat**
- prc_hpi_q = House price index (2015 = 100), štvrťročne, za SR len na úrovni štátu. Zdroj pre SR je ŠÚ SR. — [Eurostat metadata prc_hpi_inx](https://ec.europa.eu/eurostat/cache/metadata/en/prc_hpi_inx_esms.htm); [Statistics Explained HPI](https://ec.europa.eu/eurostat/statistics-explained/index.php/Housing_price_statistics_-_house_price_index); [prc_hpi_q mirror](https://fgeerolf.com/data/eurostat/prc_hpi_q.html)
- Podmienky Eurostatu: redakčný obsah je pod CC BY 4.0 a štatistické dáta sa smú ďalej používať aj komerčne pri uvedení zdroja (rozhodnutie Komisie z 12. 12. 2011). Zdrojom je kópia copyright noticu v balíku giscoR, nie priamo stránka Eurostatu. — [giscoR COPYRIGHTS](https://packages.oit.ncsu.edu/cran/web/packages/giscoR/COPYRIGHTS)

### Inferences
- Pre okresný choropleth €/m² v statickej appke na GitHub Pages je jediným oficiálnym kandidátom NBS, a to s ponukovými cenami. Transakčné ceny z ŠÚ SR stačia len na krajský choropleth alebo na národný a krajský graf vývoja.
- NBS publikuje dáta odvodené z komerčnej databázy United Classifieds. Pred zverejnením okresných čísel treba overiť podmienky NBS (pätička nbs.sk), prípadne si vyžiadať súhlas. Bezpečné minimum je uvádzať „Zdroj: NBS (United Classifieds)“.
- Prakticky: CSV alebo JSON stiahnuť v build kroku (napr. GitHub Action) a commitnúť ako statický súbor. Netreba sa spoliehať na CORS cudzích API. Pri ŠÚ SR treba počítať s presunom DATAcube → STATdata.
- data.gov.sk slúži ako katalóg. Dataset s cenami nehnuteľností po okresoch sa tam nenašiel.

### Gaps
- Presný názov a URL súboru NBS s okresnými dátami (XLSX/CSV) a licencia NBS. nbs.sk bol z tejto session nedostupný.
- Presný kód tabuľky HPI v DATAcube/STATdata a explicitná licencia ŠÚ SR (CC BY?). Overené je iba, že dáta sú „bezplatné“.
- Či je na data.gov.sk nejaký dataset cien nehnuteľností. Priamo sa nehľadalo, lebo doména nebola dostupná.

## 3. Sú na Slovensku dostupné transakčné ceny (na rozdiel od ČR)?

### Takeaway
Na úrovni jednotlivých obchodov nie. Nenašiel sa žiadny verejný register ani open dataset kúpnych cien z katastra (ÚGKK/ZBGIS). Kataster síce kúpnu zmluvu s cenou dostane, no verejne sa transakčné ceny zverejňujú iba agregované cez ŠÚ SR: HPI a €/m² za SR a kraje, z katastra od Q2 2021. V ČR je to iné: ČÚZK/ČSÚ a MF ČR (cenová mapa) idú ďalej.

### Cited Findings
- Kúpna zmluva musí obsahovať nehnuteľnosť a kúpnu cenu. Kataster je verejný register, slúži aj na daňové a oceňovacie účely a výpis z neho si môže vyžiadať ktokoľvek. — [slovensko.sk – prevod nehnuteľnosti](https://www.slovensko.sk/sk/zivotne-situacie/zivotna-situacia/_postup-pri-prevode-nehnutelnos/); [slovensko.sk – kataster](https://www.slovensko.sk/sk/zivotne-situacie/zivotna-situacia/_kataster-nehnutelnosti)
- ŠÚ SR spracúva ceny „z komplexnej databázy katastra“ od Q2 2021. Ide o ceny z podpísaných kúpnych zmlúv, teda skutočné predajné ceny, nie ponukové. — [startitup – Realizačné ceny](https://www.startitup.sk/zvrat-v-realitach-realizacne-ceny-nehnutelnosti-zaznamenali-rekord/)
- Krajské realizačné ceny zverejňuje ŠÚ SR od Q2 2022. — [SITA](https://sita.sk/vrealitach/ceny-bytov-a-domov-rastli-rychlejsie-ako-priemerne-mzdy-tykalo-sa-to-vsetkych-regionov-slovenska/)
- Zákon o katastri č. 162/1995 Z. z. je na slov-lex. Ustanovenie, ktoré by zverejňovanie cien povoľovalo alebo zakazovalo, sa vo výsledkoch nenašlo. — [slov-lex 162/1995](https://static.slov-lex.sk/pdf/SK/ZZ/1995/162/ZZ_1995_162_20240401.pdf)
- Sekundárny blog tvrdí, že zverejňovanie cien poľnohospodárskej a lesnej pôdy je zakázané. Neoverené. — [ddadsstornala.sk](https://ddadsstornala.sk/aktuality/zoznam-vlastnikov-kataster-regicter-e/)
- Historicky boli „realizované ceny“ NARKS z obchodov cez RK v databáze Reality.sk, teda zo vzorky a neboli voľne dostupné. — [CRZ zmluva MF SR – NARKS](https://www.crz.gov.sk//data/att/937265_dokument1.pdf)
- Geoportál ÚGKK má sekciu „Cadastre – Download“ (open data katastra). Či obsahuje ceny, sa neoverilo. Všetky indície (vektorové mapy, parcely) naznačujú, že nie. — [skgeodesy.sk – Cadastre Download](https://www.skgeodesy.sk/geoportal-en/cadastre/download)

### Inferences
- Okresná alebo obecná mapa transakčných cien sa v SR z otvorených dát poskladať nedá. Ostávajú ponukové ceny (NBS a United Classifieds, prípadne vlastný zber z XML feedov kancelárií) a transakčné agregáty po krajoch (ŠÚ SR).
- Ak konkurent tvrdí, že má „realizované ceny“ po okresoch alebo uliciach, ide buď o vlastnú databázu RK (napr. NARKS), alebo o odhad. Z verejných zdrojov to nepochádza.

### Gaps
- Nenašlo sa výslovné vyjadrenie ÚGKK, že kúpne ceny nezverejňuje, ani právny základ. Platí to len ako implicitný záver z absencie datasetu a z toho, že ŠÚ SR publikuje iba agregáty.
- Neoverilo sa, či ŠÚ SR poskytuje okresné realizačné ceny na objednávku (napr. platenou službou).

## 4. Najlepší zdroj GeoJSON hraníc krajov, okresov a obcí a jeho licencia

### Takeaway
Primárny zdroj je ÚGKK/GKÚ: ZBGIS „Hranice územného a správneho usporiadania SR“ (kraje, okresy, obce, k. ú.) pod licenciou **CC BY 4.0**. Stiahnuť sa dá cez geoportal.sk (SHP/GPKG/GDB) a cez WFS. Do GeoJSON treba skonvertovať, napr. ogr2ogr s EPSG:5514 → EPSG:4326, a zjednodušiť cez mapshaper. Hotový GitHub repozitár drakh/slovakia-gps-data má okresy v GeoJSON (WGS84) z geoportal.sk, ale je približne 10 rokov starý.

### Cited Findings
- Dataset ZBGIS „Hranice územného a správneho usporiadania SR v základnej úrovni“ je zdrojom aj pre odvodené regionálne vrstvy, ktoré majú obmedzenie použitia CC BY 4.0. Stránka datasetu: `https://www.geoportal.sk/sk/udaje/udaje-zbgis/udaje-zbgis/uzemne-spravne-usporiadanie/`. — [geOrchestra katalóg – hranica PSK](https://demo.georchestra.org/geonetwork/srv/api/records/df700b86-4208-48b0-b0f0-4947234f567a)
- ZBGIS download stránka GKÚ uvádza licenciu CC BY 4.0 a formáty GPKG, Esri GDB a Esri SHP. — [skgeodesy.sk – ZBGIS download](https://www.skgeodesy.sk/geoportal-en/zbgis/download)
- WFS administratívnych hraníc: `https://zbgisws.skgeodesy.sk/zbgis_administrativne_hranice_wfs/service.svc/get`. — [skgeodesy.sk – WFS](https://www.skgeodesy.sk/geoportal-en/services/web-map-services/wfs)
- Podmienky používania sú v dokumente podmienky_pouzivania_udajov.pdf na geoportal.sk. Ten sa neotváral. — (podľa súhrnu z rpi.gov.sk metadát; [rpi.gov.sk – INSPIRE Štatistické jednotky](https://rpi.gov.sk/en/metadata/f265536a-6828-4082-b4e9-f36c457262c3))
- INSPIRE Administrative Units SK sú dostupné aj cez EU GISCO (metadáta). — [GISCO INSPIRE AU SK](https://gisco-services.ec.europa.eu/pub/Inspire/ANNEX-1/Adminunits/Metadata/SK.pdf)
- GitHub **drakh/slovakia-gps-data** obsahuje hranice štátu, krajov a okresov v GeoJSON (EPSG:4326 aj 3395) a SHP, zdroj geoportal.sk ZBGIS. Posledná aktualizácia bola približne pred 10 rokmi. — [GitHub drakh/slovakia-gps-data](https://github.com/drakh/slovakia-gps-data); [relatedrepos](https://relatedrepos.com/gh/drakh/slovakia-gps-data)
- Slovensko má 79 okresov (LAU/úroveň 2). — (súhrn vyhľadávania, [simplemaps SK](https://simplemaps.com/gis/country/sk))
- Komerčné alternatívy (geopostcodes, igismap, simplemaps) sú platené alebo s obmedzenou licenciou. — [geopostcodes](https://www.geopostcodes.com/country/slovakia/administrative-divisions/); [igismap](https://www.igismap.com/download-slovakia-administrative-boundary-gis-data-for-national-regions-districts-and-more/?noamp=mobile)

### Inferences
- Odporúčanie: v build kroku stiahnuť ZBGIS hranice (SHP/GPKG) a skonvertovať ich (`ogr2ogr -t_srs EPSG:4326 -f GeoJSON` + `mapshaper -simplify 5%`), alebo použiť WFS s `outputFormat=application/json`, ak to služba podporuje. Do appky dať atribúciu „© ÚGKK SR, ZBGIS, CC BY 4.0“. Repozitár drakh sa hodí ako rýchly prototyp, ale treba overiť jeho licenciu a aktuálnosť (Bratislava a Košice majú 5 a 4 okresy).
- OpenStreetMap (admin_level 4/8/9 cez Overpass alebo geofabrik) je alternatíva pod ODbL. Pri odvodených dátach to znamená share-alike, takže CC BY 4.0 zo ZBGIS je pre statickú appku jednoduchšie. OSM sa v tejto session priamo neoverovalo.

### Gaps
- Nepodarilo sa overiť, či ZBGIS ponúka priamo GeoJSON a aký je presný názov a URL súboru s hranicami. skgeodesy.sk bol nedostupný.
- Licencia repozitára drakh/slovakia-gps-data sa neoverila.
- Nenašiel sa aktuálny GitHub repozitár s hranicami obcí (~2 900) v GeoJSON. Výsledok „Obce, okresy a kraje v SR“ na relatedrepos sa nepodarilo otvoriť.
