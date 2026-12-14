// Carrousel "Een studio-eigenaar zei me:" · 7 slides 1080x1350 · beelden uit studio-opname IMG_3552 (4K), met RVM in de grote SGM-studio gezet
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const R = '/home/user/Sportgrowth-content-hub', F = R + '/website/site/fonts';
const f64 = p => 'data:font/woff2;base64,' + fs.readFileSync(p).toString('base64');
const img = n => 'data:image/jpeg;base64,' + fs.readFileSync(__dirname + '/beelden/' + n + '.jpg').toString('base64');
const logo = 'data:image/png;base64,' + fs.readFileSync(R + '/instagram/beeldbank/logo-sgm-1080.png').toString('base64');
const S = [
  ['Een studio-eigenaar zei me:', ''],
  ['“We hebben al een fotograaf.”', ''],
  ['Top. Foto’s tonen hoe je zaak <b>eruitziet</b>. Video toont hoe het <b>voelt</b>.', ''],
  ['1. Film een les van binnenuit.', 'Niet de lege zaal. Wel het zweet, het lachen en de coach die aanmoedigt.'],
  ['2. Laat een lid praten.', '“Dankzij haar liep ik de 10 Miles.” Dat overtuigt meer dan elke foto.'],
  ['3. Begin met beweging.', 'Geen logo, geen titel. De eerste seconde beslist of iemand blijft kijken.'],
  ['Hou je fotograaf. Voeg er <b>video</b> aan toe.', 'Reageer ANALYSE: binnen 48 uur 3 verbeterpunten voor jouw zaak.'],
];
const css = `@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}
*{box-sizing:border-box}body{margin:0}
.s{width:1080px;height:1350px;position:relative;overflow:hidden;background-size:cover;background-position:center}
.t{position:absolute;left:70px;right:70px;top:70px;text-align:center;color:#fff;text-shadow:0 3px 18px rgba(0,0,0,.85),0 1px 3px rgba(0,0,0,.9)}
.a{font:800 60px/1.1 In;letter-spacing:-1.2px;text-wrap:balance}
.a b{color:#4fb3ff}
.b{margin-top:20px;font:500 38px/1.25 In;color:rgba(255,255,255,.92);text-wrap:balance}
.big .a{font-size:74px;margin-top:40px}
.n{position:absolute;right:34px;bottom:30px;font:700 26px In;color:rgba(255,255,255,.85)}
.logo{position:absolute;left:50%;bottom:60px;transform:translateX(-50%);width:116px;height:116px;border-radius:50%}`;
const html = `<html><head><style>${css}</style></head><body>` + S.map(([a, b], i) => {
  const n = i + 1, big = n <= 2;
  return `<div class="s" id="s${n}" style="background-image:url(${img(n)})">
   <div class="t ${big ? 'big' : ''}"><div class="a">${a}</div>${b ? `<div class="b">${b}</div>` : ''}</div>
   <div class="n">${n}/7</div></div>`;
}).join('') + '</body></html>';
(async () => { const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  for (let i = 1; i <= 7; i++) await p.locator('#s' + i).screenshot({ path: `${__dirname}/slide0${i}.png` });
  await br.close(); })();
