# Sportgrowth content hub

## Instagram-skills

De `ig-*` skills in `.claude/skills/` komen uit
[Jakeschincariol/instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) (MIT).

- Die skills lezen en schrijven hun werkbestanden in `~/.claude/instagram/`.
  In deze repo staan die bestanden in `instagram/` (`voice.md`, `swipe.md`,
  `plan.md`, `log.md`). Lees en schrijf daar, zodat ze bewaard blijven.
- Het account is @sportgrowth_media. Schrijf teksten voor Instagram in het
  Nederlands, tenzij anders gevraagd.
- De Python-scripts en `slop.json` zijn op Engelse tekst afgestemd. Bij
  Nederlandse tekst zijn alleen de controles op leestekens, onzichtbare
  tekens, lengte en hashtags betrouwbaar; beoordeel de rest zelf.
- Uitleg voor het team: `instagram/HANDLEIDING.md`.
- Officieel logo: S / G in een blauwe cirkel (`instagram/beeldbank/logo-sgm-origineel.png`, scherpe versie `logo-sgm-1080.png`). Gebruik dit op eindkaarten en covers.
- **Strategie (kompas, 14/12):** `STRATEGIE.md`: doel tot 31/1, doelgroep, boodschap, klantenweg, weekritme, caption-formule, kalender tot 31/1 en de **autopiloot** (wat Claude elke dag/week zelf doet zonder dat Jari het vraagt). Volg die autopiloot in de ochtendroutine: op do staan alle posts van volgende week klaar (bestanden, covers, captions, stories), di de opnamesessie, ma de cijfers en de verkooplijst. Vraag Jari enkel iets als de keuze echt van hem is.
- **Contentsysteem** (reeksen, weekritme, opbouw, afsluiter, gratis-analysetraject (DM)): `instagram/CONTENTSYSTEEM.md`. Elke nieuwe post volgt dit systeem.
- **SGM-skills** (sgm-business, sgm-content-creator, sgm-designer, sgm-strateeg, sgm-webdevelopper): gebruik ze bij elke taak die erbij past (verkoop, posts, beelden, plannen, website). De bijgewerkte versie staat in `skills-sgm/` (herschreven 9/12); lees die als de geladen skill ervan afwijkt. Bij tegenspraak wint `instagram/CONTENTSYSTEEM.md` (recentste beslissingen). Geen bliksemschicht in de huisstijl.
- Zakelijk e-mailadres: jari@sportgrowthmedia.be.
- **Nooit content van andere accounts** (affiches, screenshots, profielen) in SGM-posts als slecht voorbeeld, ook niet geblurd, tenzij met hun schriftelijk akkoord. Gebruik een zelfgemaakt voorbeeld van een verzonnen club. (11/12: klacht Hangar Padel over hun affiche in de oprichtersreel.)

## Tweede product (15/12)
Bijberoep-pakket: **geschrapt** door Jari (15/12), bestanden blijven als archief in `producten/bijberoep-pakket/`. Padel-online: idee (`producten/padel-online/IDEE.md`). **Academy** (coachingprogramma in de stijl van Brian Mark voor coaches en lokale dienstverleners, breder dan sport): plan in `producten/academy/PLAN.md`, voorbereiding februari, pilot maart. Pas na het SGM-doel van 31/1. SGM-verkoop gaat altijd voor.

## Dagelijkse to-do

Jari stuurt elke ochtend een bericht zoals "Goeiemorgen, vandaag zijn we {dag datum}, wat staat er op de agenda?".
Antwoord dan zo:

1. Lees eerst `instagram/plan.md`, het draaiboek en de shotlist van de lopende periode
   (`instagram/DRAAIBOEK-*.md`, `instagram/SHOTLIST-*.md`), `instagram/opvolging.md`
   en, als die bestaat, `instagram/log.md`.
2. **Kort lijstje bovenaan:** wat er vandaag moet gebeuren, met afvinkvakjes en een
   geschatte tijd per taak. Belangrijkste eerst. Vermeld ook wat er morgen klaar moet zijn.
3. **Daarna per taak stap voor stap:** wat, waar, hoe, en de kant-en-klare teksten
   (captions, DM's, stories) zodat Jari ze kan kopiëren.
4. Hou rekening met wat Jari zelf meldt (werk, weg, weinig tijd) en schuif taken door
   als iets niet lukt. Pas dan `plan.md` en het draaiboek aan.
5. Werk na afloop `instagram/opvolging.md` en de status in `plan.md` bij met wat Jari
   meldt (gepost, gestuurd, antwoord gekregen), commit en push.
6. Zit het draaiboek bijna leeg (minder dan 4 dagen), stel dan het volgende weekplan (volgens `instagram/CONTENTSYSTEEM.md`: reeksen, weekritme, vaste afsluiter),
   draaiboek en de shotlist voor.

Checklist om af te vinken: https://claude.ai/artifact/DBgE35gbafou2zHS5PPqcV
- Collectie `tasks` (één document per taak, doc_id `{datum}-{volgnummer}`): `date` (JJJJ-MM-DD),
  `order`, `title`, `minutes`, `done`, `detail` (korte stappen, kant-en-klare teksten).
- Collectie `notes` (doc_id = datum): `text`, opmerkingen van Jari voor Claude.
- Lees beide met `ArtifactData` vóór je de to-do opstelt; schrijf nieuwe taken met een `batch`.
- Elke ochtend om ±7u30 start een routine in dit gesprek die dit automatisch doet.

Opname-coach: https://claude.ai/artifact/MPBBtPndJUaUWU1B5edrXn (bron `instagram/opname-coach/opname-coach.html`)
- Leest opstelling, houding en regie per zin luidop voor; feedback op testbeeld en takes (Claude via de pagina).
- Collectie `opnames` (doc_id = korte naam): `titel`, `reel`, `postdatum`, `preset` (studio/staand/voice), `volgorde`, `actief`,
  `context`, `extra`, optioneel `doel` (bv. `{"neus":[30,40]}`), `zinnen` [{zin, blik, gebaar, toon, nadruk, voorlezen}].
  Elke nieuwe opname (opnamesessie, voice-over, shoot met Jari in beeld) zet Claude hier klaar met regie volgens sgm-content-creator.
  Afgewerkte opnames: `actief: false`.
- Collectie `takes`: feedback per take (opname, bestand, oordeel, punten). Lees die vóór het monteren om de beste take te kiezen.

Reelscripts (overzicht voor de gsm): https://claude.ai/artifact/9u3C2nXGsL4CgptVc3yWPk
- Bron: `instagram/reels/reelscripts.html`. Nieuwe of aangepaste scripts: daar bijwerken en opnieuw publiceren.

Beschikbaarheid van Jari (vaste week):

| Dag | Tijd voor SportGrowth Media | Goed voor |
|---|---|---|
| Maandag | werkt tot 16u, 's avonds een beetje | kleine taken, inplannen, DM's |
| Dinsdag | vrij vanaf 12u; 18u-22u30 geeft hij padeltraining | monteren 's middags; padelbeelden filmen tijdens de training |
| Woensdag | vrij 9u-16u30 | hoofdwerkdag: shoots overdag, monteren, carrousels, analyses |
| Donderdag | werkt overdag, 's avonds een beetje | kleine taken, inplannen |
| Vrijdag | lukt meestal niet | niets plannen (posts staan vooraf ingepland) |
| Zaterdag | voetbal 12u30-18u; kleine taken lukken | stories op de gsm |
| Zondag | kleine taken lukken | stories op de gsm, reel staat vooraf ingepland |

Regels voor de planning:
- **Niet afgevinkt, met deadline** (een post die die dag online moest): kijk eerst of het toch gebeurd is
  (opmerking, of vraag het). Zo niet: zet de post op het eerstvolgende vrije moment en schuif wat
  erachter komt mee op. Pas `plan.md` en het draaiboek aan en zeg duidelijk wat er verschoof.
- **Niet afgevinkt, zonder deadline** (reageren, een DM, voorbereiding): bovenaan de lijst van vandaag.
- **Twee dagen na elkaar open:** vraag of de taak nog moet, of schrap ze.
- **Werkdagen:** hou de lijst rond een uur, tenzij Jari meer tijd meldt. Wil hij een dag niets doen,
  zet dan alleen wat op de gsm kan en die dag moet.
- **Verkoop (vanaf 30/11, zie `instagram/CONTENTSYSTEEM.md` deel 4):** ma 20u-21u uur verkoop: 10 nieuwe zaken uit `klanten/PROSPECTS-WAASLAND.md`, waarvan 3 met een gratis voorbeeldfilmpje dat Claude de dinsdag ervoor klaarzet. Opvolgen na 3 en 7 dagen. Wo 10u30-12u 2-3 zaken in de buurt binnenlopen, wo-middag analyses en gesprekken. Na elke klant een doorverwijzing vragen. Doel per week: 10 contacten, 3 gesprekken, 1 voorstel. Status bijhouden in de prospectlijst.
- **Vaste opnamesessie (vanaf 11/11):** elke woensdag 20 min in de studio-opstelling (gsm ±1,5 m, licht van voren, zwarte t-shirt, 4K 30 fps). Jari spreekt 3-4 teksten na elkaar in (elk 3 keer) voor de reels van de volgende week. Claude zet de teksten de dinsdag ervoor in de checklist en monteert alles in de grote studio (`instagram/studio/v2/studio-groot-sgm-leeg.png`, bureau zonder laptop). Eén studio voor alle reels, maar wissel de standpunten af (14/12): A centraal, B bureauhoek, C zetelhoek, D dichtbij (`instagram/studio/hoeken/`), en af en toe een seizoensdetail. Nooit twee posts na elkaar met hetzelfde standpunt. Monteer altijd vanuit het 4K-origineel (niet de 720p Beeble-uitvoer), anders oogt het wazig.
- **Opnames:** voor elke post met eigen beeld komt een shoot-taak (titel begint met "Shoot:") minstens
  2 dagen vóór de postdatum, monteren minstens 1 dag ervoor, en de post de dag ervoor ingepland.
  Groepeer shoots per locatie volgens de shotlist. Lukt die buffer niet, zeg het en stel voor de post
  op te schuiven.

Schrijf in het Nederlands (Vlaams), kort en concreet.
Geen komma vlak voor of na "en" (dus niet "wat, waar, en hoe" of "en, als je wil, …"). Herschrijf de zin als er een tussenzin nodig lijkt.

## Klantrapporten (statistieken)

Stuurt Jari screenshots van statistieken van een klant (bv. Michelle), dan doet Claude meteen, zonder te vragen:
1. Cijfers aflezen (welke post, welk meetmoment: 24 u, 7 d, 30 d of account 30 dagen) en invullen in `klanten/<klant>/rapport/metingen.json`.
2. Pdf opnieuw maken: `node klanten/<klant>/rapport/rapport.js` → `rapport-<klant>.pdf`.
3. De bijhorende "Meten: …"-taak in de checklist afvinken, committen en pushen.
4. De pdf naar Jari sturen met 2-3 zinnen: wat opvalt (stijging, beste post, % niet-volgers).
Onduidelijk welke post of welk moment? Kies het meest logische volgens het meetschema en zeg het erbij.
Collab-posts: cijfers zijn SGM + klant samen; zo vermelden.

## Kosten en belastingen

Jari wil alle beroepskosten maximaal inbrengen (eenmanszaak bijberoep, btw-vrijstelling). Overzicht en kalender: `administratie/kostenplan.md`, register: `administratie/kostenregister-2026.md` + Google Sheet "Kostenregister 2026 SGM".
- Zet in de ochtend-to-do een kostentaak wanneer de kalender in `kostenplan.md` iets vraagt (factuur opzoeken, rittenlijst, jaarafsluiting) en de 1e maandag van elke maand: "facturen vorige maand in Drive + kostenregister + rittenlijst".
- Meldt Jari een aankoop of wil hij iets kopen: zeg hoe het aftrekbaar is (%), wat hij moet bewaren, en of het nu of volgend jaar beter valt. Vraag nooit om te kopen enkel voor belastingvoordeel.
- Elke nieuwe factuur: in Drive (2. Kosten) + kostenregister (md én Sheet, tab Kosten).
- Afspraak 17/12: Claude houdt alle kosten en omzet bij en berekent het jaartotaal, de winst of het verlies, de btw-grens en een schatting van sociale bijdragen en belastingvoordeel in de tab **Jaaroverzicht** van het Sheet (tabs Jaaroverzicht · Kosten · Omzet · Rittenlijst). Elke verstuurde factuur (Accountable) komt in tab Omzet. Accountable (gratis) = facturen + Peppol. Bij de jaarafsluiting (28/12) vult Claude de autokost in en zet de cijfers klaar voor de aangifte.
- Rittenlijst (`administratie/rittenlijst-2026.md` + tab "Rittenlijst" in het Sheet): elke dinsdag automatisch een rit The Padel Point (Gentse Baan 96, Sint-Niklaas), 18,4 km heen en terug, plus elke geplande shoot of klantbezoek (km door Jari).
