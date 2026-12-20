# Právne a technické zdroje dát pre slovenský realitný mapový agregátor

> Toto nie je právna rada. Stav k 12/2026. Poznámky vychádzajú hlavne z výsledkov vyhľadávania (WebSearch). Žiadna požadovaná stránka sa nedala priamo načítať (WebFetch) – blokované boli slov-lex.sk, curia.europa.eu, twobirds.com, backoffice.sk, realitnysystem.sk, realsys.sk, datastorm.sk, msp.gov.cz a s.aimg.sk (VOP Nehnutelnosti.sk). Citácie preto opisujú, čo ukázal výsledok vyhľadávania, a nie overené plné texty. Pred akýmkoľvek rozhodnutím treba otvoriť primárne texty.

## 1. Čo smie a nesmie agregátor prevziať z portálov podľa SK/EÚ práva? Kde je hranica?

### Takeaway
Veľké inzertné portály (nehnutelnosti.sk, reality.sk, topreality.sk) sú takmer určite databázy chránené osobitným právom (sui generis, 15 rokov). Systematické sťahovanie a zverejňovanie ich obsahu agregátorom (vrátane „link-out“ mapy, ktorá indexuje celý portál) je vysoko rizikové. Po CV-Online (2021) musí portál navyše ukázať, že je ohrozená jeho investícia, ale konkurenčná realitná mapa je presne ten prípad. Bez licencie je bezpečné len preberanie ojedinelých, nepodstatných údajov, a to nie systematicky.

### Cited Findings
- **Slovenská úprava:** Autorský zákon 185/2015 Z. z. upravuje osobitné právo k databáze v tretej hlave, §§ 135–140: § 135 práva zhotoviteľa, § 136 zmena databázy ako nová databáza, § 137 prevoditeľnosť, § 138 výnimky a obmedzenia, § 139 trvanie, § 140 pôsobnosť – [lewik.org](https://www.lewik.org/term/17923/tretia-hlava-osobitne-pravo-k-databaze-autorsky-zakon/). Na slov-lex existuje znenie účinné od 01.09.2026 – [slov-lex](https://static.slov-lex.sk/static/SK/ZZ/2015/185/20260901.portal) (nenačítané, presné znenie § 135 neoverené).
- **Česká paralela (rovnaká smernica 96/9/ES):** Databáza je chránená, ak do nej pořizovatel podstatne investoval. Inzertný portál môže byť chránenou databázou. Ochrana trvá 15 rokov. Zakázané je aj opakované a systematické užívanie nepodstatných častí, ktoré je na újmu oprávneným záujmom pořizovatele – [pravniprostor.cz / nefedov.cz / sedlakovalegal.cz (súhrn vo výsledku vyhľadávania)](https://www.sedlakovalegal.cz/databaze-a-data-jejich-ochrana-a-moznosti-pouziti).
- **Innoweb v Wegener (C-202/12, 19. 12. 2013):** „Dedikovaný metavyhľadávač“ GasPedaal pre inzeráty áut, ktorý posielal dopyty do vyhľadávačov cudzích portálov (napr. AutoTrack), bol posúdený ako opätovné použitie celej alebo podstatnej časti databázy. Súd ho prirovnal k „parazitickému konkurenčnému produktu“. Rozhodujúce bolo riziko, že tvorca databázy príde o príjmy – [SCL](https://www.scl.org/2984-database-right-innoweb-v-wegener-cjeu-judgment/), [IPKat](https://ipkitten.blogspot.com/2013/12/stepping-on-gaspedaal-cjeu-rules-on-re.html?m=0), [Husovec](https://husovec.eu/?p=61). Zdroje sa líšia v presnom zozname podmienok.
- **CV-Online Latvia v Melons (C-762/19, 3. 6. 2021, EU:C:2021:434):** Ide o vyhľadávač pracovných inzerátov, ktorý indexoval databázu CV-Online a odkazoval na ňu (hyperlinky, meta tagy). Súd rozhodol, že extrakcia a opätovné použitie podstatnej časti sú zakázané len vtedy, ak poškodzujú investíciu tvorcu databázy, teda ohrozujú návratnosť investície cez bežnú prevádzku databázy. Súd nasledoval stanovisko GA Szpunara a do testu zaviedol vyvažovanie s prístupom k informáciám a hospodárskou súťažou – [Kluwer Copyright Blog](https://legalblogs.wolterskluwer.com/copyright-blog/access-to-information-and-competition-concerns-enter-the-sui-generis-rights-infringement-test-the-cjeu-redefines-the-database-right/), [Clifford Chance](https://cliffordchance.com/expertise/services/intellectual-property/global-ip-updates/2021/q4/cv-online-latvia-v-melons.html), [Bird & Bird](https://www.twobirds.com/en/insights/2021/uk/cv-online-latvia-cjeu-complicates-the-enforcement-of-database-rights), [akcisek.cz](https://www.akcisek.cz/blog/aktualni-judikatura-sdeu-zmeny-ve-vytezovani-obsahu-databaze).
- **Ryanair v PR Aviation (C-30/14, 2015):** Ak databáza nie je chránená autorským ani osobitným právom, prevádzkovateľ môže zakázať screen-scraping zmluvne cez obchodné podmienky webu. Obmedzenia smernice na zmluvné podmienky sa vtedy neuplatnia – [Pinsent Masons](https://www.pinsentmasons.com/out-law/news/website-operators-can-prohibit-screen-scraping-of-unprotected-data-via-terms-and-conditions-says-eu-court-in-ryanair-case), [Gowling WLG](https://gowlingwlg.com/en/insights-resources/articles/2015/ryanair-flying-high-at-the-cjeu), [Kluwer](https://legalblogs.wolterskluwer.com/copyright-blog/ryanair-ltd-v-pr-aviation-bv-contracts-rights-and-users-in-a-low-cost-database-law/).
- **BoligPortal v ReData (Dánsko, október 2025, inzeráty prenájmov):** Súd uznal sui generis ochranu databázy BoligPortal. ReData ju porušila extrakciou a opätovným použitím podstatnej časti a porušila aj dobré obchodné mravy. Súd odmietol argument, že výhrada voči scrapingu musí byť strojovo čitateľná (robots.txt) – stačia obchodné podmienky zakazujúce scraping a data mining – [bdkadvokati](https://bdkadvokati.com/boligportal-v-redata-danish-court-finds-data-scraping-infringes-database-rights), [Hogan Lovells tracker](https://digital-client-solutions.hoganlovells.com/resources/ai-litigation-case-law-tracker/case/boligportal-a-s-v-redata-a-s). Zdroje sa rozchádzajú v tom, aký súd rozhodoval a či sa scrapovalo API alebo web.
- **Česko – Sreality:** Výsledok vyhľadávania ukázal rozhodnutie Vrchného súdu v Prahe sp. zn. 3 Cmo 60/2020. Prevádzkovateľ realitného portálu (snippet spomína www.sreality.cz ako žalobcu) v ňom žaloval konkurenta za prevzatie obsahu inzerátov z jeho databázy bez licencie – [msp.gov.cz](https://msp.gov.cz/documents/d/vrchni-soud-v-praze/si-334-2025-3cmo-60-2020). Výsledok sporu sa nepodarilo zistiť (stránka nebola dostupná).
- **Zmluvné podmienky SK portálov:** Nehnutelnosti.sk (United Classifieds) má verejné Podmienky poskytovania služieb (verzia v=20261102) – [PDF](https://s.aimg.sk/unitedclassifieds/css/data/nehnutelnosti.pdf?v=20261102). Nepodarilo sa overiť, či výslovne zakazujú scraping. Podľa Ryanair a BoligPortal by taký zákaz mal váhu.
- Scraping nástroje pre Sreality a Nehnutelnosti.sk na Apify sú bežné. Ich tvrdenia, že scraping je „všeobecne legálny“, sú marketing predajcov, nie právne stanovisko – [Apify Sreality](https://apify.com/haketa/sreality-scraper), [Apify Nehnutelnosti](https://apify.com/studio-amba/nehnutelnosti-scraper).

### Inferences
- **Hranica v praxi:** (a) jednorazové prevzatie podstatnej časti (kvantitatívne alebo kvalitatívne) = zásah; (b) opakované a systematické preberanie nepodstatných častí, ktoré spolu nahradia podstatnú časť, = zásah. Mapa, ktorá denne sťahuje všetky inzeráty z nehnutelnosti.sk, napĺňa (a) aj (b).
- Test z CV-Online (poškodenie investície) agregátorovi pomáha málo. Mapa ponúk je priamy substitút vyhľadávania na portáli a odvádza návštevnosť a príjmy, čo je presne situácia z Innoweb. Ani model „len link-out“ ochranu sám osebe nezaručuje: v CV-Online aj Innoweb išlo o linkujúce služby.
- Aj keby databáza chránená nebola, platí Ryanair (zmluvný zákaz v podmienkach) a nekalá súťaž (§ 44 a nasl. Obchodného zákonníka – neoverené v tomto výskume; v Dánsku to súd výslovne konštatoval).
- **Relatívne bezpečné:** vlastné agregované štatistiky z verejných zdrojov (napr. ceny z katastra, ŠÚ SR), ručne zadané alebo licencované dáta, a dáta poskytnuté priamo kanceláriami (feed), pri ktorých je kancelária vlastníkom dát.
- **Iné výnimky:** výnimka na vyťažovanie textov a dát (TDM, smernica 2019/790) dovoľuje vyťažovanie, kým si ho nositeľ práv nevyhradí. Portály si ho podľa BoligPortal môžu vyhradiť aj v obchodných podmienkach. Pre zverejňovanie inzerátov na mape táto výnimka aj tak nepomôže – vzťahuje sa na analýzu, nie na opätovné zverejnenie.

### Gaps
- Nepodarilo sa načítať doslovné znenie §§ 135 a 138 AZ (slov-lex bol nedostupný) ani text rozsudku C-762/19 na curia.
- Výsledok sporu 3 Cmo 60/2020 (Sreality) nie je známy.
- Slovenské súdne rozhodnutie o scrapingu realitného portálu som nenašiel.
- Nepodarilo sa overiť, či VOP nehnutelnosti.sk, reality.sk a topreality.sk výslovne zakazujú scraping.

## 2. Ktoré CRM systémy realitných kancelárií v SR existujú a ako sa nový portál stane cieľom exportu? Existuje verejná XML schéma?

### Takeaway
Slovenský trh je centralizovaný: nehnutelnosti.sk, reality.sk a topreality.sk prevádzkuje (alebo pre ne importuje) United Classifieds. Majú proprietárne import API so schémou, ktorá je zmluvne dôverná. Všeobecný verejný SK štandard som nenašiel. Pre nový portál je najrealistickejšia cesta vlastný jednoduchý XML/JSON feed (alebo prevzatie existujúceho formátu, napr. Sreality alebo OpenImmo) a individuálna dohoda s výrobcom CRM alebo s kanceláriou, ktorá zverejní URL feedu.

### Cited Findings
- **CRM a exportné systémy v SR, ktoré ukázalo vyhľadávanie:**
  - **backOFFICE** ([backoffice.sk](https://www.backoffice.sk/realitny-software/exporty/)): exportuje na nehnutelnosti.sk, topreality.sk, reality.sk, sme.sk, areality.sk a ďalšie, s možnosťou vybrať ponuky pre drahé portály. Na portály UC exportuje „plne automatizovane podľa špecifikácie importného API rozhrania firmy United Classifieds“.
  - **Realsoft / Realitný systém** ([realitnysystem.sk](https://www.realitnysystem.sk/export-import-nehnutelnosti)): export alebo import sa dohaduje cez obchodné oddelenie a funkcia „Export/Import“ sa zapína na požiadanie.
  - **RealSys** ([realsys.sk](https://www.realsys.sk/)): export na portály UC; vyžaduje aktivovaný „API import“ u United Classifieds.
  - **VIAREAL** ([viareal.sk](https://www.viareal.sk/)): export na Nehnuteľnosti.sk.
  - **Reallia** ([reallia.sk](https://reallia.sk/)): uvádza feedy pre Nehnutelnosti.sk, Reality.sk a TopReality.sk.
  - **Datastorm** – web pre RK ([blog](https://www.datastorm.sk/blog/web-pre-realitnu-kancelariu)): portály majú „zdokumentované XML/API importy“; web generuje feed vo formáte konkrétneho portálu a synchronizuje ho cez CRON.
  - **Diamond reality** ([diamondreality.sk](https://www.diamondreality.sk/export-na-desiatky-realitnych-portalov-bezplatne)): kancelária inzeruje „export na desiatky portálov“.
- **United Classifieds import:** Verejná dokumentácia existuje pre integráciu Realsoft na `plt.unitedclassifieds.sk/import/docs/v1/realsoft/...`, napr. validácia cez POST na `https://plt.unitedclassifieds.sk/import/api/v1/realsoft/validation` a import celého inventára každých 12 hodín – [UC docs Úvod](https://plt.unitedclassifieds.sk/import/docs/v1/realsoft/docs/import/intro). Podľa VOP Nehnutelnosti.sk sú importná schéma a „Manuál pre import inzerátov z externých zdrojov“ dôverné a podliehajú mlčanlivosti – [VOP Nehnutelnosti.sk](https://s.aimg.sk/unitedclassifieds/css/data/nehnutelnosti.pdf?v=20261102) (podľa snippetu vyhľadávania).
- **Česká analógia:** Sreality má verejne zdokumentované XML-RPC importné rozhranie (`import.sreality.cz/RPC2`) pre export z realitného softvéru – [Seznam import.pdf](https://o-seznam.cz/napoveda/sreality/wp-content/uploads/sites/11/2024/10/import.pdf). Mnohé CZ/SK CRM ho podporujú.
- **Iné formáty:** OpenImmo XML je de-facto štandard v DE/AT a používa sa aj v PL cez FTP – [Realportico](https://www.realportico.com/property-import). Realistimo dokumentuje vlastný XML feed, pri ktorom sa ponuky chýbajúce vo feede stiahnu – [Realistimo](https://realistimo.com/en/docs/import/xml/). Integrácie na CZ softvér – [SuperHome.cz](https://superhome.cz/en/software-integrations/).

### Inferences
- **Ako sa stať cieľom exportu:** (1) zverejniť jednoduchú špecifikáciu feedu (XML/JSON, napr. podmnožinu polí: ID, typ, kategória, cena, plocha, obec/GPS, URL inzerátu, 1 foto URL); (2) osloviť výrobcov CRM (backOFFICE, Realsoft, RealSys, Reallia, ViaReal) s požiadavkou na nový exportný cieľ – typicky obchodná dohoda, prípadne poplatok; (3) alternatívne nechať kanceláriu poslať URL svojho existujúceho XML feedu webu (mnohé weby RK takýto feed majú, napr. Datastorm). Samotný „Pošlem URL feedu“ od používateľa zapadá do bodu (3).
- Prijať formát Sreality XML-RPC alebo OpenImmo ako vstup zníži bariéru pre CRM, ktoré tieto formáty už vedia.
- Napojiť sa na import API United Classifieds ako na zdroj čítania nie je možné – je to iba vstupné API pre inzerentov.

### Gaps
- RealityPRO, Flexiweb a Realman: vyhľadávanie o nich nenašlo žiadne zdroje, ich existenciu ani exportné možnosti som neoveril.
- Nenašiel som verejnú slovenskú štandardnú XML schému. Neoverené je, či NARKS nejaký štandard odporúča.
- Ceny a podmienky pridania nového exportného cieľa u jednotlivých CRM nie sú známe.
- Affiliate/partnerské feedy portálov (UC, topreality) som nenašiel. Vyhľadávanie hovorí, že Nehnutelnosti.sk nemá verejné API ani hromadný export na čítanie – [výsledok vyhľadávania, Apify](https://apify.com/studio-amba/nehnutelnosti-scraper).

## 3. GDPR: aké osobné údaje smie mapový agregátor zobraziť?

### Takeaway
Meno a telefón súkromného predávajúceho sú osobné údaje. Ich opätovné zverejnenie mimo pôvodného portálu je ťažko obhájiteľné aj cez oprávnený záujem. Kontakty na maklérov (fyzické osoby) sú takisto osobné údaje. Bezpečná stratégia: žiadne kontakty na mape, iba odkaz na zdrojový inzerát; pri feede od kancelárie len kontakty, ktoré kancelária výslovne poskytne v rámci zmluvy.

### Cited Findings
- **Reality Radar (konkurent):** podľa jeho zásad spracúva údaje inzerentov (meno, telefón súkromného predajcu) z verejne dostupných portálov na základe oprávneného záujmu (prehľad trhu) a nesprístupňuje ich svojim zákazníkom – [realityradar.eu/Privacy](https://realityradar.eu/Privacy).
- **Pozemky.sk:** ochranu proti hromadnému zberu telefónnych čísel uvádza ako legitímny účel spracovania – [pozemky.sk](https://pozemky.sk/ochrana-osobnych-udajov).
- **Estate Union (RK):** zverejnenie inzerátu opiera o zmluvu alebo oprávnený záujem; údaje uchováva počas trvania inzerátu plus 6 mesiacov – [estateunion.sk](https://www.estateunion.sk/ochrana-osobnych-udajov).
- **BoligPortal:** podmienky ochrany súkromia a VOP sa v sporoch používajú ako výhrada voči scrapingu – [bdkadvokati](https://bdkadvokati.com/boligportal-v-redata-danish-court-finds-data-scraping-infringes-database-rights).

### Inferences
- **Čl. 6 ods. 1 písm. f) GDPR:** treba test proporcionality. Predávajúci očakáva zverejnenie na portáli, kde inzeroval, nie na tretích stránkach. Aj samotné zbieranie kontaktov scrapingom by bolo spracúvanie, ktoré vyžaduje právny základ, informovanie podľa čl. 14 a vybavovanie žiadostí dotknutých osôb.
- **Presná adresa a GPS rodinného domu súkromného predajcu** môže v spojení s katastrom identifikovať osobu. Odporúča sa zobrazovať polohu s presnosťou na ulicu alebo obec, prípadne s rozmazaním, ak zdroj presnú polohu nezverejnil.
- **Malý projekt na GitHub Pages:** neukladať a nezobrazovať mená ani telefóny; zverejniť zásady ochrany súkromia; logy hostiteľa (GitHub) riešiť v zásadách.

### Gaps
- Nenašiel som stanovisko ÚOOÚ SR ani rozhodnutie EDPB/DPA špecificky k realitným agregátorom.

## 4. Model „link-out“ a odporúčaná stratégia pre malý bezplatný projekt na GitHub Pages

### Takeaway
Ani model „len základné údaje + odkaz“ nie je bezpečný prístav, ak vzniká systematickým stiahnutím obsahu chránenej databázy (Innoweb, CV-Online, BoligPortal). Odkaz samotný je v poriadku. Rizikom je preberanie a zobrazovanie podstatnej časti dát. Skutočne čistá cesta je feed s výslovným súhlasom kancelárie alebo vlastníka dát.

### Cited Findings
- V CV-Online súdny dvor posudzoval vyhľadávač, ktorý zobrazoval základné údaje a odkazoval na zdroj (hyperlinky, meta tagy). Takáto činnosť je zakázaná, ak poškodzuje investíciu tvorcu – [Clifford Chance](https://cliffordchance.com/expertise/services/intellectual-property/global-ip-updates/2021/q4/cv-online-latvia-v-melons.html), [Kluwer](https://legalblogs.wolterskluwer.com/copyright-blog/access-to-information-and-competition-concerns-enter-the-sui-generis-rights-infringement-test-the-cjeu-redefines-the-database-right/).
- V Innoweb metavyhľadávač zobrazoval výsledky s odkazmi a aj tak išlo o zásah – [SCL](https://www.scl.org/2984-database-right-innoweb-v-wegener-cjeu-judgment/).
- **Fotografie** sú spravidla autorské diela; autor má majetkové práva, ktoré licencuje – [pravniprostor.cz](https://www.pravniprostor.cz/clanky/obcanske-pravo/autorske-pravo-a-fotografie-na-internetu). Slovenský článok o nárokoch autora pri prevzatí fotiek iným webom – [najpravo.sk](https://www.najpravo.sk/clanky/ake-ma-autor-fotografie-naroky-ak-mu-fotky-ukradne-cudzi-web-bez-suhlasu.html). Rozhodnutie Ústavného súdu SR o použití fotografie novinami (súhlas a odmena) – [ustavnysud.sk](https://www.ustavnysud.sk/docDownload/09e38d34-e33c-403b-a945-0b47995fdeb9/).

### Inferences – odporúčaná stratégia (poradie podľa rizika)
1. **Primárny zdroj – feedy kancelárií so súhlasom:** kancelária pošle URL svojho XML feedu (formát Sreality alebo OpenImmo, prípadne vlastný jednoduchý formát) a podpíše jednoduchý súhlas alebo licenciu, ktorá pokrýva aj fotky (alebo sa používa len 1 náhľadová fotka, prípadne žiadna). Feed načítava GitHub Actions cron → statický JSON → mapa (Leaflet) na GitHub Pages. Je to v súlade s GitHub Pages (statický web, žiadny backend).
2. **Na mape zobrazovať:** typ, cenu, m², obec alebo ulicu, odkaz na inzerát na webe kancelárie. Bez mien a telefónov súkromných osôb; kontakt na kanceláriu len ak ho kancelária poskytla.
3. **Doplnkovo – vlastné agregáty z otvorených dát** (ceny podľa obcí z verejných štatistík; licenciu treba overiť pri každom zdroji).
4. **Nescrapovať** nehnutelnosti.sk, reality.sk, topreality.sk, realityradar.eu ani realstats.sk. Požiadavku „napoj sa na ich databázy“ v zmysle scrapingu odporúčam nerealizovať. Ak je záujem o ich dáta, jedinou cestou je písomná licencia alebo partnerstvo.
5. Robots.txt a VOP rešpektovať vždy. Podľa Ryanair a BoligPortal sú VOP vynútiteľné aj bez robots.txt.

### Gaps
- Nenašiel som slovenský precedens k modelu link-out.
- Neoverená je pozícia NARKS k agregátorom a k zdieľaniu feedov.
- Riziko sankcií (náhrada škody, bezdôvodné obohatenie, nekalá súťaž) pri malom nekomerčnom projekte som nekvantifikoval.
