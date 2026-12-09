// Rapport na 30 dagen (A4, 2 pagina's) · node rapport.js [metingen.json] [uit.pdf]
// Lege velden (null of "") verschijnen als "—" zodat het sjabloon altijd te bekijken is.
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs'), path = require('path'), R = '/home/user/Sportgrowth-content-hub', F = R + '/website/site/fonts';
const IN = process.argv[2] || path.join(__dirname, 'metingen.json');
const OUT = process.argv[3] || path.join(__dirname, 'rapport-michelle.pdf');
const D = JSON.parse(fs.readFileSync(IN, 'utf8'));
const b64 = (p, t) => `data:${t};base64,` + fs.readFileSync(p).toString('base64');
const logo = b64(R + '/instagram/beeldbank/logo-sgm-1080.png', 'image/png');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const nf = v => (v === null || v === undefined || v === '') ? '—' : (typeof v === 'number' ? v.toLocaleString('nl-BE') : esc(v));
const pct = v => (v === null || v === undefined || v === '') ? '—' : esc(v) + '%';
const delta = (a, b) => {
  if (typeof a !== 'number' || typeof b !== 'number') return '<span class="dl">—</span>';
  if (a <= 0) return `<span class="dl up">+${(b - a).toLocaleString('nl-BE')}</span>`;
  const p = Math.round((b - a) / Math.abs(a) * 100);
  return `<span class="dl ${p >= 0 ? 'up' : 'down'}">${p >= 0 ? '+' : ''}${p.toLocaleString('nl-BE')}%</span>`;
};
const reels = D.account_cijfers.find(x => /reels/i.test(x.wat) && /weergaven/i.test(x.wat)) || { voor: null, na: null };
const rows = D.account_cijfers.map(x => `<tr><td>${esc(x.wat)}</td><td class="n">${nf(x.voor)}</td><td class="n strong">${nf(x.na)}</td><td class="n">${delta(x.voor, x.na)}</td></tr>`).join('');
const prow = D.posts.map(p => `<tr><td>${esc(p.naam)}<small>${esc(p.datum)}${p.collab ? ' · collab met SGM' : ' · alleen jouw profiel'}${p.noot ? ' · ' + esc(p.noot) : ''}</small></td>
  <td class="n">${nf(p.w24)}</td><td class="n">${nf(p.w7)}</td><td class="n strong">${nf(p.w30)}</td><td class="n">${pct(p.niet_volgers)}</td><td class="n">${nf(p.gedeeld)}</td><td class="n">${nf(p.bewaard)}</td><td class="n">${nf(p.start)}</td></tr>`).join('');
const R2 = D.resultaat;
const lessen = D.lessen.map((l, i) => `<li><b>${String(i + 1).padStart(2, '0')}</b><span>${l ? esc(l) : '<i class="leeg">nog in te vullen</i>'}</span></li>`).join('');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Rj;src:url(${b64(F + '/rajdhani-700.woff2', 'font/woff2')})}
@font-face{font-family:In;src:url(${b64(F + '/inter-var.woff2', 'font/woff2')})}
@page{size:A4;margin:0}
*{box-sizing:border-box}body{margin:0;font-family:In,sans-serif;color:#0D1B3E;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;background:#F4F7FC}
.hd{background:#0D1B3E;color:#fff;padding:13mm 16mm 10mm;position:relative}
.hd img{position:absolute;right:16mm;top:14mm;width:20mm;height:20mm;border-radius:50%}
.pill{display:inline-block;background:#00D4FF;color:#0D1B3E;font:800 9pt In;letter-spacing:.08em;padding:1.6mm 3.5mm;border-radius:2mm}
h1{font:700 30pt/0.95 Rj;text-transform:uppercase;margin:4mm 0 2mm}h1 span{color:#3FE0FF}
.sub{color:#B8C8E8;font-size:10.5pt}
.bd{padding:7mm 16mm 0}
h2{font:700 15pt Rj;text-transform:uppercase;letter-spacing:.02em;margin:0 0 3mm;color:#0D1B3E}h2 span{color:#0E6EFF}
.hero{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6mm;background:#fff;border-radius:4mm;padding:5mm 9mm;margin-bottom:6mm;border:1px solid #DCE4F2}
.hero .k{font:600 9pt In;color:#8A9BBE;text-transform:uppercase;letter-spacing:.06em}
.hero .v{font:700 34pt/1 Rj;font-variant-numeric:tabular-nums}.hero .v.na{color:#0E6EFF}
.hero .ar{font:700 26pt Rj;color:#00B8E0}
table{width:100%;border-collapse:collapse;font-size:9.5pt;font-variant-numeric:tabular-nums;background:#fff;border-radius:3mm;overflow:hidden;border:1px solid #DCE4F2}
th{background:#1A2A4A;color:#fff;font:700 8.5pt In;text-transform:uppercase;letter-spacing:.04em;padding:2.2mm 2.6mm;text-align:left;white-space:nowrap}
th.n,td.n{text-align:right}td{padding:1.8mm 2.6mm;border-top:1px solid #E6ECF6;vertical-align:top}
td small{display:block;color:#8A9BBE;font-size:7.8pt;margin-top:.6mm}td.strong{font-weight:800}
.dl{font-weight:800}.dl.up{color:#0A9F6B}.dl.down{color:#D2453B}
.note{font-size:8.5pt;color:#5A6B8C;margin:2mm 0 5mm;line-height:1.45}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;margin-bottom:8mm}
.kpi{background:#0D1B3E;color:#fff;border-radius:4mm;padding:6mm}
.kpi .v{font:700 34pt/1 Rj;color:#3FE0FF;font-variant-numeric:tabular-nums}.kpi .k{font:600 9pt In;color:#B8C8E8;margin-top:2mm}
.hoe{font-size:9.5pt;color:#1A2A4A;margin:-4mm 0 8mm}
ul.les{list-style:none;padding:0;margin:0 0 8mm;display:grid;gap:3mm}
ul.les li{display:flex;gap:4mm;align-items:baseline;background:#fff;border:1px solid #DCE4F2;border-radius:3mm;padding:3.5mm 4mm;font-size:10pt}
ul.les b{font:700 13pt Rj;color:#0E6EFF}.leeg{color:#A9B6CF}
.quote{border-left:1.2mm solid #00D4FF;padding:2mm 0 2mm 5mm;font:600 12pt/1.4 In;color:#1A2A4A;margin-bottom:8mm}
.next{background:#0D1B3E;color:#fff;border-radius:4mm;padding:7mm 8mm;display:grid;gap:2mm}
.next .p{font:700 22pt Rj;text-transform:uppercase}.next .p span{color:#3FE0FF}
.next .w{color:#B8C8E8;font-size:10.5pt}.next .pr{font:700 10.5pt In;color:#fff;margin-top:1mm}
.ft{position:absolute;left:16mm;right:16mm;bottom:8mm;display:flex;justify-content:space-between;font-size:8.5pt;color:#8A9BBE;border-top:1px solid #DCE4F2;padding-top:3mm}
</style></head><body>
<section class="pg">
 <div class="hd"><img src="${logo}"><span class="pill">RAPPORT NA 30 DAGEN</span>
  <h1>${esc(D.klant)}<br><span>Voor en na</span></h1>
  <div class="sub">${esc(D.zaak)} · ${esc(D.account)} · ${esc(D.datum_rapport)}</div></div>
 <div class="bd">
  <div class="hero"><div><div class="k">Weergaven op reels<br>${esc(D.periode_voor)}</div><div class="v">${nf(reels.voor)}</div></div>
   <div class="ar">→</div><div><div class="k">Weergaven op reels<br>${esc(D.periode_na)}</div><div class="v na">${nf(reels.na)}</div></div></div>
  <h2>Jouw account · <span>30 dagen tegenover 30 dagen</span></h2>
  <table><tr><th>Wat</th><th class="n">Voor</th><th class="n">Na</th><th class="n">Verschil</th></tr>${rows}</table>
  <p class="note">Voor: ${esc(D.periode_voor)} · Na: ${esc(D.periode_na)}. Cijfers uit jouw Instagram-statistieken.</p>
  <h2>Per post</h2>
  <table><tr><th>Post</th><th class="n">24 u</th><th class="n">7 d</th><th class="n">30 d</th><th class="n">Niet-volgers</th><th class="n">Gedeeld</th><th class="n">Bewaard</th><th class="n">START</th></tr>${prow}</table>
  <p class="note">Collab: de post staat op jouw profiel én op @sportgrowth_media. Instagram telt de kijkers samen. Posts zonder collab tonen alleen jouw eigen publiek.</p>
 </div>
 <div class="ft"><span>SportGrowth Media · rapport ${esc(D.klant)}</span><span>1/2</span></div>
</section>
<section class="pg">
 <div class="hd"><img src="${logo}"><span class="pill">RESULTAAT</span><h1>Wat het <span>opbracht</span></h1><div class="sub">En wat we samen leerden</div></div>
 <div class="bd">
  <div class="kpis"><div class="kpi"><div class="v">${nf(R2.start_reacties)}</div><div class="k">Reacties START</div></div>
   <div class="kpi"><div class="v">${nf(R2.berichten)}</div><div class="k">Berichten van geïnteresseerden</div></div>
   <div class="kpi"><div class="v">${nf(R2.nieuwe_leden)}</div><div class="k">Nieuwe leden</div></div></div>
  <p class="hoe"><b>Hoe vonden ze je?</b> ${R2.hoe_gevonden ? esc(R2.hoe_gevonden) : '<span class="leeg">nog in te vullen</span>'}</p>
  <h2>Wat we <span>leerden</span></h2><ul class="les">${lessen}</ul>
  ${D.citaat ? `<div class="quote">"${esc(D.citaat)}"<br><small style="font-weight:400;color:#8A9BBE">${esc(D.klant)}</small></div>` : ''}
  <h2>Volgende <span>stap</span></h2>
  <div class="next"><div class="p">Pakket <span>${esc(D.volgende_stap.pakket)}</span></div><div class="w">${esc(D.volgende_stap.wat)}</div><div class="pr">${esc(D.volgende_stap.prijs)}</div></div>
 </div>
 <div class="ft"><span>Jari Van Boxlaer · jari@sportgrowthmedia.be · +32 479 25 31 13 · sportgrowthmedia.be</span><span>2/2</span></div>
</section></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: OUT, format: 'A4', printBackground: true });
  await b.close(); console.log('klaar', OUT);
})();
