// Split-carrousel "Een studio-eigenaar zei me:" · 7 slides 1080x1350, per slide 2 beelden (boven/onder) met doorlopende zin
// Beelden: studio-opname IMG_3552 (4K), Jari met RVM uitgeknipt en in de grote SGM-studio gezet (split/halves.py)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const R = '/home/user/Sportgrowth-content-hub', F = R + '/website/site/fonts';
const f64 = p => 'data:font/woff2;base64,' + fs.readFileSync(p).toString('base64');
const img = id => 'data:image/jpeg;base64,' + fs.readFileSync(__dirname + '/split/' + id + '.jpg').toString('base64');
const S = [
  ['Een zaakvoerder zei me laatst:', '“We hebben al een fotograaf.”'],
  ['Top. Foto’s tonen hoe je zaak eruitziet.', 'Video toont hoe het <c>voelt</c>.'],
  ['1. Film een les van binnenuit.', 'Het zweet, het lachen, de coach die aanmoedigt.'],
  ['2. Laat een lid zelf praten.', '“Dankzij haar liep ik de 10 Miles.” Dat doet geen foto.'],
  ['3. Begin met beweging.', 'De eerste seconde beslist of iemand blijft kijken.'],
  ['Je fotograaf hoeft dus niet weg.', 'Zet er gewoon <c>video</c> naast.'],
  ['Benieuwd wat dat voor jouw zaak geeft?', 'Reageer <c>ANALYSE</c>.<span class="sub">Binnen 48 uur 3 verbeterpunten 👇</span>'],
];
const css = `@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}
*{box-sizing:border-box}body{margin:0;background:#000}
.s{width:1080px;height:1350px;position:relative;overflow:hidden;background:#000}
.h{position:absolute;left:0;width:1080px;height:675px;background-size:cover;background-position:center}
.h.t{top:0}.h.b{top:675px}
.h:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 50%,rgba(0,0,0,.25) 75%,rgba(0,0,0,.5) 100%)}
.cap{position:absolute;left:60px;right:60px;bottom:46px;text-align:center;font:700 50px/1.14 In;letter-spacing:-.5px;color:#fff;z-index:2;
 text-shadow:0 2px 12px rgba(0,0,0,.7),0 1px 2px rgba(0,0,0,.8);text-wrap:balance}
.cap c{color:#4fb3ff}
.sub{display:block;margin-top:12px;font:600 34px/1.2 In;color:rgba(255,255,255,.92)}
.n{position:absolute;right:28px;top:24px;z-index:3;font:600 24px In;color:#fff;background:rgba(0,0,0,.45);padding:6px 14px;border-radius:999px}`;
const html = `<html><head><style>${css}</style></head><body>` + S.map(([a, b], i) => {
  const n = i + 1;
  return `<div class="s" id="s${n}"><div class="n">${n}/7</div>
  <div class="h t" style="background-image:url(${img(n + 'a')})"><div class="cap">${a}</div></div>
  <div class="h b" style="background-image:url(${img(n + 'b')})"><div class="cap">${b}</div></div></div>`;
}).join('') + '</body></html>';
(async () => { const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  for (let i = 1; i <= 7; i++) await p.locator('#s' + i).screenshot({ path: `${__dirname}/slide0${i}.png` });
  await br.close(); })();
