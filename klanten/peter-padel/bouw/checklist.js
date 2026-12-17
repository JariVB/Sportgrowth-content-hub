// 1-pagina checklist "Zo film je de bouw van je padelclub" voor Peter (A4, pdf)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const R = '/home/user/Sportgrowth-content-hub', F = R + '/website/site/fonts';
const f64 = p => 'data:font/woff2;base64,' + fs.readFileSync(p).toString('base64');
const logo = 'data:image/png;base64,' + fs.readFileSync(R + '/instagram/beeldbank/logo-sgm-1080.png').toString('base64');
const fases = [
  ['Voor de start', ['Het lege terrein of de lege hal: 1 brede foto + 10 s video vanaf dezelfde plek (wordt je "voor"-beeld)', 'Jijzelf op de plek waar de velden komen: "Hier komt …" (10 s, gsm verticaal)', 'Het bouwplan of de 3D-tekening, close-up']],
  ['Afbraak en grondwerk', ['Machines in actie (5-10 s per shot)', 'Elke week dezelfde foto vanaf hetzelfde vaste punt (voor een timelapse)', 'De ploeg aan het werk, met hun akkoord']],
  ['Structuur en dak', ['De eerste balk of het eerste stuk dak: kort filmpje + datum', 'Bovenaanzicht (drone of hoog punt), als het kan', 'Jij die rondloopt en kort vertelt wat er die week gebeurde (20 s)']],
  ['Velden en glas', ['Het eerste glas dat geplaatst wordt', 'Het kunstgras dat uitgerold wordt (sterk beeld!)', 'De eerste bal op het nieuwe veld']],
  ['Afwerking', ['Bar, kleedkamers, bowling, golfsimulators: elk 1 rustig shot', 'Licht dat voor het eerst aangaat', 'Logo of naam aan de gevel']],
  ['Opening', ['Eerste spelers, eerste lach, eerste smash', 'Reacties van de eerste bezoekers (met akkoord)', 'Jij op dezelfde plek als op dag 1: "Hier kwam …"']],
];
const css = `@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}@font-face{font-family:Raj;src:url(${f64(F+'/rajdhani-700.woff2')})}
@page{size:A4;margin:0}body{margin:0;font:400 10.5pt/1.4 In;color:#14213a}
.p{width:210mm;height:297mm;padding:14mm 15mm;box-sizing:border-box;position:relative}
.top{display:flex;align-items:center;gap:12px;border-bottom:3px solid #1f6fd1;padding-bottom:8px}
.top img{width:44px;height:44px;border-radius:50%}h1{font:700 22pt/1 Raj;margin:0;color:#0d1b3e}.sub{font-size:9.5pt;color:#556}
.tips{background:#eef4fc;border-radius:8px;padding:8px 12px;margin:10px 0;font-size:9.5pt}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:9px}.f{border:1px solid #d7dfeb;border-radius:8px;padding:8px 10px}
.f h2{font:700 13pt Raj;margin:0 0 4px;color:#1f6fd1}.f li{margin:2px 0}ul{margin:0;padding-left:0;list-style:none}
.foot{position:absolute;bottom:12mm;left:15mm;right:15mm;font-size:8.5pt;color:#667;border-top:1px solid #d7dfeb;padding-top:6px}`;
const html = `<html><head><style>${css}</style></head><body><div class="p">
<div class="top"><img src="${logo}"><div><h1>Zo film je de bouw van je padelclub</h1><div class="sub">Checklist per fase · gsm is genoeg · voor Indoor Padel Dilsen-Stokkem</div></div></div>
<div class="tips"><b>3 gouden regels:</b> 1) altijd <b>verticaal</b> filmen (9:16) · 2) elke week <b>1 foto vanaf hetzelfde vaste punt</b> → later een timelapse van leeg tot open · 3) korte stukjes van <b>5-10 seconden</b>, liever veel korte dan één lange. Bewaar alles in één map per maand.</div>
<div class="grid">${fases.map(([t, l], i) => `<div class="f"><h2>${i + 1}. ${t}</h2><ul>${l.map(x => `<li>☐ ${x}</li>`).join('')}</ul></div>`).join('')}</div>
<div class="tips"><b>Waarom?</b> Mensen volgen een verhaal: van leeg terrein tot eerste smash. Met deze beelden kan je vanaf dag 1 een bouwreeks posten, een wachtlijst opbouwen en bij de opening een sterke "voor/na" tonen.</div>
<div class="foot">SportGrowth Media · Jari Van Boxlaer · jari@sportgrowthmedia.be · sportgrowthmedia.be</div>
</div></body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: __dirname + '/bouw-filmen-checklist.pdf', format: 'A4', printBackground: true }); await b.close(); })();
