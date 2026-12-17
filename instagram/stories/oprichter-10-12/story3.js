// Story scherm 3 bij de oprichtersreel (1080x1920) · vraagsticker zet Jari zelf in de app (vak onderaan)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const R = '/home/user/Sportgrowth-content-hub', F = R + '/website/site/fonts';
const f64 = p => 'data:font/woff2;base64,' + fs.readFileSync(p).toString('base64');
const bg = 'data:image/jpeg;base64,' + fs.readFileSync(__dirname + '/bron-studio.jpg').toString('base64');
const css = `@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}body{margin:0}
.f{width:1080px;height:1920px;position:relative;background:url(${bg}) center/cover}
.t{position:absolute;left:90px;right:90px;top:230px;text-align:center}
.t span{display:inline;background:#0d1b3e;color:#fff;font:700 54px/1.55 In;padding:6px 18px;box-decoration-break:clone;-webkit-box-decoration-break:clone;border-radius:10px}
.t span.s{background:#fff;color:#111;font-weight:600;font-size:42px}`;
const html = `<html><head><style>${css}</style></head><body><div class="f"><div class="t"><span>Benieuwd wat er beter kan bij jouw zaak?</span><br><br><span class="s">Typ ANALYSE: binnen 48 uur 3 verbeterpunten 👇</span></div></div></body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: __dirname + '/story-3-analyse.png' }); await b.close(); })();
