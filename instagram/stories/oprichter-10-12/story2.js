// Story scherm 2 bij de oprichtersreel (1080x1920)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const R = '/home/user/Sportgrowth-content-hub', F = R + '/website/site/fonts';
const f64 = p => 'data:font/woff2;base64,' + fs.readFileSync(p).toString('base64');
const bg = 'data:image/jpeg;base64,' + fs.readFileSync(R + '/instagram/reels/reel16-oprichter/cover-src-4254.jpg').toString('base64');
const css = `@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}body{margin:0}
.f{width:1080px;height:1920px;position:relative;background:url(${bg}) center/cover}
.f:before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.55) 0%,rgba(0,0,0,0) 40%)}
.t{position:absolute;left:90px;right:90px;top:250px;text-align:center}
.t span{display:inline;background:#fff;color:#111;font:700 50px/1.55 In;padding:6px 16px;box-decoration-break:clone;-webkit-box-decoration-break:clone;border-radius:10px}`;
const html = `<html><head><style>${css}</style></head><body><div class="f"><div class="t"><span>Ik ben al jaren padeltrainer. Ik zag hoe goed het op clubs was… en hoe weinig daarvan online kwam.</span><br><br><span>Nu film ik het zelf 🎬</span></div></div></body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: __dirname + '/story-2-padeltrainer.png' }); await b.close(); })();
