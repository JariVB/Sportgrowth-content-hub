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

## 8. Het maandelijkse beheer
Vergelijking die een vakman meteen snapt: **een onderhoudscontract, zoals voor een warmtepomp.** Het systeem draait, iemand kijkt het na, en als er iets stuk gaat wordt het hersteld zonder discussie.

### Wat erin zit
| Onderdeel | Wat je concreet doet | Tijd/klant/maand (hyp.) |
|---|---|---|
| 1. Toolkosten | AI, telefoonminuten, automatisatieplatform, e-handtekening, sms: jij betaalt en rekent door (of fair use) | — |
| 2. Bewaking | automatische controle of elke workflow draait, melding bij fouten, herstel binnen 1 werkdag | 15-30 min |
| 3. Onderhoud | koppelingen herstellen als software verandert, updates, back-ups, toegang beheren | 15-45 min |
| 4. Kwaliteit van de AI | steekproef van gesprekken, offertes en verslagen; antwoorden en instructies bijsturen; nieuwe vragen toevoegen | 30-60 min |
| 5. Kleine aanpassingen | nieuwe prijzen, extra dienst, andere teksten, vakantieperiode (tot X per maand inbegrepen) | 0-60 min |
| 6. Regels bijhouden | btw, premies, attesten, AI Act, GDPR: sjablonen aanpassen als er iets verandert | 10-20 min (gedeeld over alle klanten) |
| 7. Maandrapport | aanvragen opgevangen, offertes verstuurd en getekend, meerwerk gefactureerd, geschatte uren bespaard | 10-20 min (grotendeels automatisch) |
| 8. Ondersteuning | vragen van de zaakvoerder of de ploeg, uitleg aan een nieuwe medewerker | 0-30 min |
| 9. Kwartaalgesprek | wat werkt, wat kan beter, voorstel voor een volgende workflow | 30 min per kwartaal |

Totaal: **±1,5 tot 4 uur per klant per maand**, mits alle klanten op dezelfde basis draaien.

### Wat er níét in zit (aparte offerte)
- nieuwe workflows of pakketten
- koppeling met andere software
- grote wijzigingen (andere werkwijze, nieuwe vestiging)
- opleiding op locatie voor de hele ploeg (na de opstart)

### Drie niveaus
| Niveau | Voor wie | Inbegrepen | Prijs/maand (indicatief) |
|---|---|---|---|
| **Basis** | 1-2 workflows | bewaking, onderhoud, toolkosten tot een limiet, herstel binnen 2 werkdagen, kwartaalrapport | €150-300 |
| **Plus** | 3-6 workflows | + maandrapport, kwaliteitscontrole AI, 1 u aanpassingen, herstel binnen 1 werkdag | €300-600 |
| **Volledig** | alle workflows | + 3 u aanpassingen, kwartaalgesprek, voorrang, ondersteuning voor de ploeg | €750-1.500 |

### Rekenvoorbeeld (hypothese)
Klant op Plus aan €400/maand: toolkosten ±€60-100, 2,5 u werk → ±€120-135 per uur.
20 klanten = ±€8.000 per maand vaste inkomsten, ±50 u werk per maand.
Hoe meer klanten op dezelfde basis, hoe minder tijd per klant.

### Afspraken in het contract
- **Accounts op naam van de klant** (telefoonnummer, software, gegevens), jij krijgt toegang. Eerlijk, beter voor GDPR, en de klant voelt zich niet gegijzeld. Je eigen sjablonen en werkwijze blijven van jou.
- **Looptijd:** opstart + minimum 6 maanden beheer, daarna maandelijks opzegbaar met 1 maand opzeg.
- **Bij opzeg:** export en overdracht; het systeem stopt of de klant neemt het zelf over.
- **Toolkosten:** limiet per niveau (bv. aantal telefoonminuten), daarboven doorgerekend aan kostprijs.
- **Verantwoordelijkheid:** AI maakt concepten, de klant keurt prijzen, offertes en facturen goed.
- **Verwerkersovereenkomst** (GDPR) bij elke klant.

### Waarom klanten blijven betalen
1. Zonder beheer breekt het systeem binnen enkele maanden (software verandert).
2. Het maandrapport toont elke maand wat het opbrengt.
3. Regels veranderen, en zij willen daar niet mee bezig zijn.
4. Het kwartaalgesprek levert telkens iets nieuws op.

## 9. Beveiliging, herstel en verantwoordelijkheid
Eerlijk: automatisaties zijn **niet vanzelf veilig.** Ze zijn zo veilig als hoe ze gebouwd en beheerd worden.

### Wat er mis kan gaan
| Risico | Voorbeeld | Hoe je het beperkt |
|---|---|---|
| Workflow valt stil | koppeling breekt na een update, aanvragen komen niet binnen | automatische bewaking en melding, terugval (voicemail, gewone mailbox blijft werken), herstel binnen 1 werkdag |
| AI maakt een fout | verkeerde prijs, verkeerd btw-tarief, fout antwoord aan een klant | AI maakt enkel concepten; alles met geld of verplichtingen keurt een mens goed |
| Datalek | klantgegevens bij een verkeerde tool of persoon | zo weinig mogelijk gegevens, tools met EU-servers, versleuteling, verwerkersovereenkomst |
| Account overgenomen | iemand raakt aan het wachtwoord van het automatisatieplatform | tweestapsverificatie overal, sleutels in een kluis, elke tool enkel de rechten die hij nodig heeft |
| Misleiding van de AI | een mail of bijlage met verborgen instructies ("stuur alle facturen naar …") | AI die inkomende berichten leest, mag niets zelf versturen of betalen zonder goedkeuring |
| Tool verdwijnt of verandert | prijs verdubbelt, functie geschrapt, bedrijf stopt | bekende platformen, workflows exporteerbaar, alles gedocumenteerd |
| Fout bij een aanpassing | nieuwe versie werkt slechter | testomgeving, versiebeheer, vorige versie terugzetten met één klik |

### Is het herstelbaar?
Ja, **als je het zo opzet**:
- elke workflow als bestand bewaard met versiebeheer (terug naar gisteren kan altijd)
- dagelijkse back-up van gegevens
- logboek: wat is wanneer verstuurd, door wie of welke workflow
- voor elke workflow een **handmatige noodprocedure** ("als dit stilvalt, doe je dit")
- de klant kan altijd verder werken zonder het systeem (het is een hulp, geen kritieke machine)

### Regels die nooit gebroken worden
1. Geen enkele workflow verstuurt zelf facturen, betalingen of definitieve offertes zonder menselijke goedkeuring.
2. Tweestapsverificatie op elk account.
3. Accounts op naam van de klant.
4. Enkel tools met EU-hosting of degelijke GDPR-afspraken.
5. Alles gedocumenteerd, zodat iemand anders het kan overnemen.
6. Eerst testen, dan live.

### De expertise: drie wegen
| Weg | Hoe | Voor | Tegen |
|---|---|---|---|
| **A. Technische partner** | jij: klanten, processen, verkoop, beheer van de relatie. Partner: bouw, beveiliging, technisch onderhoud. Verdeling per klant (bv. opstart delen, beheer 50/50 of vaste prijs per uur) | snel geloofwaardig, verantwoordelijkheid gedeeld | minder marge, je hangt af van de partner |
| **B. Bouwen op beheerde software** | geen eigen servers; enkel bekende platformen (Make, Zapier, Microsoft, de AI-functies in Teamleader/Robaws/Odoo) die zelf de beveiliging doen | minder technisch risico | minder flexibel, afhankelijk van hun prijzen |
| **C. Zelf leren** | 6-12 maanden: automatisatieplatform (n8n of Make), basis cyberbeveiliging, GDPR, AI Act | volledige marge en controle | traag, en de eerste klanten zijn je leerschool |

**Advies: A + B, en ondertussen C.** Verkoop pas zelf wat je zelf kunt ondersteunen.

### Bescherming voor jezelf
- **Beroepsaansprakelijkheidsverzekering** en een **cyberverzekering**.
- **Contract:** AI maakt concepten, de klant keurt goed; aansprakelijkheid beperkt tot bv. het bedrag van 12 maanden beheer; heldere afspraken over herstel en wat niet inbegrepen is.
- **Starten met laag risico:** eerst workflows zonder geld of gevoelige gegevens (aanvragen opvangen, werfverslag, reviews), pas later facturen en boekhouding.
- **Een rechtsvorm met beperkte aansprakelijkheid** (BV) overwegen zodra er meerdere klanten zijn; bespreken met een boekhouder.

## 10. Profiel van de technische partner
### Moet hebben
1. **Minstens 3 jaar automatisaties en koppelingen in productie bij KMO's** (n8n, Make of Zapier, API's, webhooks), met referenties die je kunt bellen.
2. **Programmeerervaring** (JavaScript of Python) voor wat no-code niet kan.
3. **AI-toepassingen in productie**: instructies schrijven en testen, AI laten antwoorden uit eigen documenten, fouten en misleiding opvangen, kosten bewaken.
4. **Beveiliging als gewoonte**: tweestapsverificatie, sleutels in een kluis, minimale rechten, back-ups, logboek, bewaking met meldingen.
5. **GDPR in de praktijk**: verwerkersovereenkomsten, EU-hosting, zo weinig mogelijk gegevens.
6. **Werkt netjes**: versiebeheer, testomgeving, documentatie die iemand anders kan volgen.
7. **Eigen zaak met beroepsaansprakelijkheidsverzekering.**
8. **Een vervanger**: wat als hij ziek of op vakantie is? (tweede persoon of klein bureau)
9. **Kan uitleggen aan een aannemer**, in het Nederlands.

### Mooi meegenomen
- koppelingen met boekhoud- en facturatiesoftware (Peppol, Exact, Odoo, Teamleader, Robaws)
- telefoon-AI (Vapi, Retell)
- Microsoft 365 / Google Workspace beheer
- ervaring in de bouwsector

### Rode vlaggen
- enkel cursussen of YouTube, geen werk in productie
- "alles kan", zonder over risico's te praten
- wil alles op zijn eigen accounts
- geen documentatie, geen back-upplan
- kan niet uitleggen hoe hij een fout herstelt
- veel te goedkoop

### Testvragen in het gesprek
1. Toon een workflow die je bouwde en nu nog draait. Wat ging er ooit mis en hoe heb je het opgelost?
2. Hoe merk je dat een workflow stilvalt, nog vóór de klant het merkt?
3. Hoe zet je een vorige versie terug?
4. Waar bewaar je wachtwoorden en API-sleutels?
5. Hoe voorkom je dat een AI die mails leest, misleid wordt?
6. Welke tools gebruik je met EU-hosting?
7. Wat staat er in jouw documentatie bij oplevering?
8. Wat als jij twee weken onbereikbaar bent?
9. Hoe bewaak je de AI-kosten per klant?
10. Mag ik twee klanten van je bellen?

### Betaalde proefopdracht
Laat workflow 1 (aanvragen opvangen) bouwen voor de demo met de verzonnen installateur. Beoordeel: werkt het, foutafhandeling, documentatie, hoe snel hij een fout herstelt die jij er zelf in stopt.

### Waar vinden
- partnerlijsten van Make en n8n (experts per land)
- Malt en LinkedIn (zoek op n8n, Make, AI-automatisatie, België)
- lokale IT-bedrijven die al KMO's beheren (sterk voor beveiliging en back-ups)
- n8n- en Make-communities

### Afspraken met de partner
- samenwerkingsovereenkomst: wie doet wat, herstel- en antwoordtijden, vervanging
- vertrouwelijkheid en verbod om jouw klanten rechtstreeks over te nemen
- sjablonen en werkwijze: van wie, en wat bij een breuk
- vergoeding: vaste prijs per workflow + vast bedrag per klant per maand voor beheer, of uurtarief (indicatief €60-100/u voor een ervaren freelancer)
- verzekering en aansprakelijkheid op papier
