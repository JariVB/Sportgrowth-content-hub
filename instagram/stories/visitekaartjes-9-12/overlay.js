// node overlay.js <uit.png> → transparante tekstlaag 1080x1920 voor de story
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs=require('fs'),F='/home/user/Sportgrowth-content-hub/website/site/fonts';
const f64=p=>'data:font/woff2;base64,'+fs.readFileSync(p).toString('base64');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.setContent(`<style>@font-face{font-family:Rj;src:url(${f64(F+'/rajdhani-700.woff2')})}@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}
body{margin:0;background:transparent}#c{position:relative;width:1080px;height:1920px;font-family:In,'Noto Color Emoji'}
.t{position:absolute;left:60px;right:60px;top:1380px;display:flex;flex-direction:column;align-items:flex-start;gap:14px}
.s{background:#00d4ff;color:#0a1226;font:800 30px In;padding:8px 18px;border-radius:10px;letter-spacing:1px}
h1{margin:0;background:#0d1b3e;color:#fff;font:700 92px/1 Rj;padding:14px 26px 10px;border-radius:18px;text-transform:uppercase}
p{margin:0;background:#0d1b3ef0;color:#fff;font:700 40px/1.3 In;padding:16px 24px;border-radius:18px;max-width:900px}</style>
<div id="c"><div class="t"><span class="s">SGM · ONDERWEG</span><h1>Ze zijn er 📦</h1><p>Vandaag ga ik langs bij sportzaken in Lokeren. Zie je me binnenwandelen? Zeg gerust hallo 👋</p></div></div>`);
await p.evaluate(()=>document.fonts.ready);await p.locator('#c').screenshot({path:process.argv[2],omitBackground:true});await b.close();})();
