# AI-workflows voor bouw en installatie (17/12/2026)

Doelgroep: KMO's in bouw, renovatie en installatie (elektriciens, loodgieters, HVAC/warmtepompen, zonnepanelen, schrijnwerkers, dakwerkers, algemene aannemers) met 2-25 medewerkers in Vlaanderen.
De zaakvoerder werkt zelf mee op de werf en doet de administratie 's avonds en in het weekend.

**Tijdwinst = hypothese** voor een zaak met ±5 medewerkers. Toetsen in gesprekken (deel 5) vóór je ze in een verkoopgesprek gebruikt.

## 1. De klantreis en waar het vastloopt
Aanvraag → plaatsbezoek → offerte → opvolging → akkoord → planning en bestelling → uitvoering → meerwerk → facturatie → attesten en premies → oplevering → nazorg

De grootste lekken: aanvragen die niemand beantwoordt, offertes die weken blijven liggen, meerwerk dat nooit gefactureerd wordt, avonden aan papierwerk.

## 2. De 10 workflows
| # | Workflow | Pijn vandaag | Tijdwinst/week (hyp.) | Moeilijkheid | Waarde voor klant |
|---|---|---|---|---|---|
| 1 | Aanvragen opvangen en kwalificeren | gemiste oproepen, half ingevulde vragen, rijden voor niets | 2-3 u + minder gemiste klanten | laag | ★★★★ |
| 2 | Van plaatsbezoek naar offerte | offertes 's avonds, dagen of weken vertraging | 4-8 u | middel | ★★★★★ |
| 3 | Offerte-opvolging | niemand belt terug, offertes "verdampen" | 1-2 u + hogere slaagkans | laag | ★★★★ |
| 4 | Planning, bestellingen en klantinfo | telefoontjes heen en weer, materiaal te laat | 2-3 u | middel | ★★★ |
| 5 | Ingesproken werfverslag | geen verslag of 's avonds typen, discussies achteraf | 2-3 u | laag | ★★★★ |
| 6 | Meerwerk vastleggen en laten tekenen | meerwerk niet gefactureerd of betwist | 1 u + gemiste omzet terug | laag | ★★★★★ |
| 7 | Van werf naar factuur (Peppol) | uren en materiaal bijeenzoeken, late facturen | 2-4 u + snellere betaling | middel | ★★★★ |
| 8 | Attesten, premies en opleverdossier | btw-attest, premiedossier, handleidingen en keuringsverslagen bijeenzoeken | 1-3 u | middel | ★★★★ |
| 9 | Inkomende facturen en prijscontrole | facturen van groothandels inboeken en per werf toewijzen | 1-2 u + foute prijzen gevonden | middel | ★★★ |
| 10 | Oplevering, reviews en onderhoudsherinneringen | geen reviews, geen terugkerende omzet | 1 u + nieuwe opdrachten | laag | ★★★★ |

Samen (hypothese): **15-30 uur per week** voor een zaak van ±5 man, plus extra omzet uit gemiste aanvragen, opgevolgde offertes en gefactureerd meerwerk.

## 3. Elke workflow uitgewerkt

### 1. Aanvragen opvangen en kwalificeren
- **Start:** oproep, mail, websiteformulier, WhatsApp of Facebook-bericht.
- **Stappen:**
  1. AI-telefoonassistent of chat neemt op als niemand kan ("We zitten op de werf, ik noteer alles").
  2. Stelt de vaste vragen per type werk: adres, soort werk, woning ouder dan 10 jaar (6% btw), timing, budget, foto's.
  3. Vraagt foto's of een korte video via een link.
  4. Zet alles als fiche in het CRM of een gedeelde lijst, met een score (warm, lauw, buiten de regio, te klein).
  5. Warme aanvraag: voorstel voor plaatsbezoek uit de agenda. Rest: beleefd antwoord of doorverwijzing.
- **Tools:** stem-assistent (bv. Vapi, Retell, Aircall AI), formulier, WhatsApp Business, CRM (Teamleader, Robaws, Odoo, of eenvoudig een Google Sheet), Make/n8n.
- **Mens blijft:** beslissen welke klus je aanneemt.

### 2. Van plaatsbezoek naar offerte
- **Start:** na het plaatsbezoek spreekt de vakman een memo in en maakt foto's.
- **Stappen:**
  1. AI zet de memo om in posten (bv. "badkamer 6 m², oude tegels uitbreken, inloopdouche, wandtablet").
  2. Koppelt elke post aan de eigen prijslijst en standaardteksten.
  3. Kiest het juiste btw-tarief en voegt de nodige vermeldingen toe.
  4. Maakt een conceptofferte in de eigen huisstijl, met foto's en een duidelijke planning.
  5. De zaakvoerder controleert, past aan en verstuurt (binnen 24 uur in plaats van 2 weken).
- **Tools:** spraak-naar-tekst, AI-model met eigen prijslijst, offertesoftware (Robaws, Teamleader, Odoo, Exact) of een sjabloon.
- **Mens blijft:** de technische inschatting en de eindprijs. AI maakt een voorstel, nooit de definitieve prijs.

### 3. Offerte-opvolging
- **Start:** offerte verstuurd.
- **Stappen:** dag 3 korte vraag ("Alles duidelijk?"), dag 7 vraag naar twijfels, dag 14 laatste bericht. Antwoord de klant met een vraag, dan krijgt de zaakvoerder een seintje met een voorgesteld antwoord. Akkoord → digitale handtekening → voorschotfactuur → naar planning.
- **Tools:** CRM of Make/n8n, e-handtekening (bv. Yousign, DocuSign).
- **Mens blijft:** de prijsonderhandeling.

### 4. Planning, bestellingen en klantinfo
- **Start:** getekende offerte.
- **Stappen:** materiaallijst uit de offerte → bestelvoorstel bij de vaste groothandel → werf in de planning op basis van beschikbare ploegen → klant krijgt automatisch datum, uur en wat hij moet voorzien (vrije toegang, elektriciteit, parkeerplaats) → een dag vooraf een herinnering.
- **Tools:** planningssoftware of gedeelde agenda, mail/sms/WhatsApp, eventueel koppeling met de groothandel.
- **Mens blijft:** de puzzel bij ziekte, weer of vertraging.

### 5. Ingesproken werfverslag
- **Start:** eind van de dag spreekt de ploegleider 1-2 minuten in en maakt 3-5 foto's.
- **Stappen:** AI maakt een verslag (gedaan, uren per persoon, materiaal, problemen, volgende stap) → bij de werf in het dossier → optioneel een korte update naar de klant → uren naar de nacalculatie.
- **Tools:** app of WhatsApp-nummer dat memo's ontvangt, spraak-naar-tekst, AI, gedeelde map of werfsoftware.
- **Mens blijft:** wat er echt gebeurd is. AI schrijft het enkel netjes op.
- **Extra:** bij grotere werven kan dezelfde flow helpen met de aanwezigheidsregistratie (check de wettelijke verplichtingen per werf).

### 6. Meerwerk vastleggen en laten tekenen
- **Start:** klant vraagt iets extra op de werf.
- **Stappen:** vakman spreekt in ("klant wil extra stopcontact in de garage") → AI maakt meerwerkbon met prijs uit de prijslijst → klant tekent digitaal op de gsm → komt automatisch op de eindfactuur.
- **Tools:** zelfde als 2 en 3.
- **Waarom sterk:** meerwerk dat niet op papier staat, wordt vaak niet of te laag gefactureerd. Dit is meteen geld terug en dus het makkelijkste verkoopargument.

### 7. Van werf naar factuur (Peppol)
- **Start:** werf (deels) klaar.
- **Stappen:** offerte + meerwerkbonnen + uren en materiaal uit de werfverslagen → conceptfactuur (vorderingsstaat of eindfactuur) → zaakvoerder keurt goed → verzonden via Peppol (verplicht tussen bedrijven sinds 1/1/2026) of per mail naar particulieren → betalingsherinnering na de vervaldag.
- **Tools:** boekhoud- of facturatiesoftware met Peppol, Make/n8n.
- **Mens blijft:** goedkeuren.

### 8. Attesten, premies en opleverdossier
- **Start:** werf opgeleverd.
- **Stappen:**
  1. Btw-attest (6% renovatie) klaar om te laten tekenen door de klant.
  2. Premiemap voor de klant: facturen, foto's, technische fiches en de lijst wat de klant moet indienen (bv. Mijn VerbouwPremie). De klant dient zelf in, of het bedrijf helpt.
  3. Opleverdossier: handleidingen, garantiebewijzen, technische fiches, keuringsverslag (bv. AREI bij elektriciteit), onderhoudsadvies.
  4. Alles als één nette pdf of link naar de klant.
- **Tools:** documentsjablonen, AI om de juiste documenten per type werk te verzamelen, gedeelde map.
- **Mens blijft:** controle op juistheid. Regels voor premies veranderen geregeld: altijd de actuele voorwaarden nakijken.
- **Waarom sterk:** klanten vinden premies een doolhof. Een aannemer die dat regelt, wordt gekozen boven een goedkopere.

### 9. Inkomende facturen en prijscontrole
- **Start:** factuur van een leverancier (via Peppol of mail).
- **Stappen:** AI leest de factuur → koppelt aan de juiste werf → vergelijkt prijzen met de afspraken of vorige facturen → signaleert afwijkingen → doorsturen naar boekhouding.
- **Tools:** boekhoudsoftware, AI-documentlezer, Make/n8n.
- **Mens blijft:** beslissen bij een afwijking.

### 10. Oplevering, reviews en onderhoudsherinneringen
- **Start:** oplevering getekend.
- **Stappen:** bedankbericht met het opleverdossier → na 2 weken een vraag om een Google-review → onderhoud in de agenda (bv. jaarlijks onderhoud warmtepomp of verwarmingsketel, reiniging zonnepanelen) → herinnering naar de klant met een link om een afspraak te maken.
- **Tools:** CRM, mail/sms, Google-bedrijfsprofiel.
- **Waarom sterk:** onderhoudscontracten = terugkerende omzet voor de klant, en reviews = nieuwe aanvragen.

### Extra (later)
- **11. Technische assistent voor de ploeg:** vraag op de werf ("foutcode E12 op deze warmtepomp?") en AI zoekt het op in handleidingen en eigen notities. Bouwt het bedrijfsgeheugen op.
- **12. Nieuwe medewerker inwerken:** procedures, veiligheidsregels en werkwijze als vragen-en-antwoord-assistent.

## 4. Aanbod en prijzen (indicatief, te testen)
| Pakket | Workflows | Belofte | Opstart | Beheer/maand |
|---|---|---|---|---|
| **Start: "Geen klant meer verloren"** | 1, 3, 10 | elke aanvraag beantwoord, elke offerte opgevolgd, meer reviews | €1.500-2.500 | €150-300 |
| **Offerte: "Offerte binnen 24 uur"** | 2, 6 | offertes en meerwerk in minuten in plaats van avonden | €2.500-4.500 | €200-400 |
| **Werf en factuur** | 4, 5, 7, 9 | geen papierwerk meer na de werf, sneller betaald | €3.000-6.000 | €300-600 |
| **Dossier en premies** | 8 | opleverdossier en premiemap automatisch | €1.500-3.000 | €150-300 |
| **Volledig** | 1-10 | "Een digitale bediende die nooit ziek is" | €7.500-12.500 | €750-1.500 |

**Verkoopverhaal:** vergelijk met de kost van een administratief bediende (bruto loon + werkgeverskosten) en met de uren die de zaakvoerder 's avonds verliest. Altijd in uren en euro's, nooit in techniek.

**Volgorde om te starten:** pakket Start + workflow 6 (meerwerk). Snel te bouwen, meteen zichtbaar resultaat, makkelijk om de klant te overtuigen voor de rest.

## 5. Validatie: gesprekken met 15-20 zaakvoerders
Vragen (20 minuten):
1. Hoeveel uur per week ben je bezig met administratie? Wanneer doe je dat?
2. Wat is het vervelendste papierwerk?
3. Hoe lang duurt het van plaatsbezoek tot verstuurde offerte?
4. Hoeveel aanvragen of oproepen mis je per week, denk je?
5. Hoeveel offertes worden nooit beantwoord? Bel je ze terug?
6. Gebeurt het dat meerwerk niet of te laag gefactureerd wordt?
7. Welke software gebruik je nu? Wat vind je ervan?
8. Heb je al iets met AI geprobeerd? Wat werkte niet?
9. Als ik je 10 uur per week teruggeef, wat zou dat waard zijn?
10. Wie beslist bij jullie over zoiets?

Noteer letterlijk. Komt hetzelfde probleem bij 10 van de 20 terug: begin daar.

**Waar vind je ze:** Bouwunie en Embuild (ledenbijeenkomsten), Unizo, groothandels (vroege ochtend aan de toonbank), bouwbeurzen, Facebook-groepen voor vakmensen, eigen netwerk.

## 6. Demo (om te verkopen)
Een filmpje van 90 seconden met een verzonnen installateur:
1. Telefoon gaat, niemand neemt op → AI noteert de aanvraag en plant een plaatsbezoek.
2. Vakman spreekt 40 seconden in na het plaatsbezoek → 2 minuten later staat de offerte klaar.
3. Klant vraagt meerwerk → bon getekend op de gsm.
4. Werf klaar → factuur, opleverdossier en reviewvraag gaan automatisch.

## 7. Risico's
- **Fouten in prijzen of btw:** AI maakt altijd een concept, de zaakvoerder keurt goed. Zet dat in het contract.
- **GDPR:** gegevens van klanten → verwerkersovereenkomst, tools met servers in de EU waar mogelijk.
- **AI Act:** de telefoon- of chatassistent zegt dat het een AI is.
- **Wijzigende regels** (premies, btw, attesten): onderdeel van het maandelijkse beheer, en een reden waarom klanten het beheer houden.
- **Software van de klant:** elke zaak werkt met iets anders. Kies 2-3 veelgebruikte pakketten als standaard en begin bij klanten die die al gebruiken.
- **Adoptie:** ploegleiders moeten het gebruiken. Hou het zo simpel als een WhatsApp-bericht inspreken.
