// 3 cover-opties oprichtersreel · node covers.js → cover-A.png, cover-B.png, cover-C.png
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs=require('fs'),R='/home/user/Sportgrowth-content-hub',F=R+'/website/site/fonts';
const d=(p,t)=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');
const A=d(__dirname+'/cover-src-4254.jpg','image/jpeg'),P=d(__dirname+'/cover-src-3707.jpg','image/jpeg'),L=d(R+'/instagram/reels/reel15-5fouten/cover-bg-lach.png','image/png');
const css=`@font-face{font-family:Rj;src:url(${d(F+'/rajdhani-700.woff2','font/woff2')})}@font-face{font-family:In;src:url(${d(F+'/inter-var.woff2','font/woff2')})}
body{margin:0}.c{position:relative;width:1080px;height:1920px;overflow:hidden;background:#0d1b3e}
.s{display:inline-block;background:#00d4ff;color:#0a1226;font:800 34px In;padding:10px 22px;border-radius:12px;letter-spacing:1px}
h1{margin:18px 0 0;font:700 118px/0.92 Rj;color:#fff;text-transform:uppercase;text-shadow:0 6px 30px rgba(0,0,0,.5)}h1 span{color:#3fe0ff}
.t{position:absolute;left:70px;right:70px;text-align:center}`;
const T='<h1>Waarom een<br><span>padeltrainer</span><br>een contentbureau<br>begon</h1>';
const H={
A:`<div class="c" style="background:url(${A}) center/cover"><div style="position:absolute;inset:0;background:linear-gradient(#0a153000 25%,#0a1530d0 50%,#0a1530f5 75%)"></div><div class="t" style="top:880px"><span class="s">MIJN VERHAAL</span>${T}</div></div>`,
B:`<div class="c"><div style="position:absolute;left:0;right:0;top:0;height:960px;background:url(${P}) center 40%/cover"></div><div style="position:absolute;left:0;right:0;top:960px;height:960px;background:url(${A}) center 45%/cover"></div>
<div style="position:absolute;left:0;right:0;top:0;height:1920px;background:linear-gradient(#0a153000 0%,#0a153000 30%,#0a1530e0 44%,#0a1530e0 56%,#0a153000 70%)"></div>
<span class="s" style="position:absolute;left:60px;top:330px;font-size:40px">PADELTRAINER</span><span class="s" style="position:absolute;right:60px;bottom:330px;font-size:40px">CONTENTMAKER</span>
<div class="t" style="top:700px"><h1 style="font-size:104px">Waarom een<br><span>padeltrainer</span> een<br>contentbureau begon</h1></div></div>`,
C:`<div class="c" style="background:url(${L}) center/cover"><div style="position:absolute;inset:0;background:linear-gradient(#0a153000 35%,#0a1530d0 55%,#0a1530f5 78%)"></div><div class="t" style="top:900px"><span class="s">MIJN VERHAAL</span>${T}</div></div>`};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const k of Object.keys(H)){await p.setContent(`<style>${css}</style>`+H[k]);await p.evaluate(()=>document.fonts.ready);await p.locator('.c').screenshot({path:`cover-${k}.png`});}
await b.close();})();
