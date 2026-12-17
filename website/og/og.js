// Open Graph-beeld sportgrowthmedia.be (1200x630) · 17/12
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs=require('fs'),R='/home/user/Sportgrowth-content-hub',F=R+'/website/site/fonts';
const d=(p,t)=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');
const font=`@font-face{font-family:Rj;src:url(${d(F+'/rajdhani-700.woff2','font/woff2')})}@font-face{font-family:In;src:url(${d(F+'/inter-var.woff2','font/woff2')})}body{margin:0}`;
const foto=d(R+'/instagram/reels/reel16-oprichter/cover-src-4254.jpg','image/jpeg');
const html=`<div class="c" style="width:1200px;height:630px;position:relative;overflow:hidden;background:#0d1b3e">
 <div style="position:absolute;right:0;top:0;width:520px;height:630px;background:url(${foto}) center 40%/cover"></div>
 <div style="position:absolute;right:0;top:0;width:520px;height:630px;background:linear-gradient(90deg,#0d1b3e 0%,#0d1b3ecc 30%,#0d1b3e22 100%)"></div>
 <div style="position:absolute;left:70px;top:90px;width:720px">
  <div style="display:inline-block;background:#00d4ff;color:#0a1226;font:800 22px In;letter-spacing:1.5px;padding:8px 16px;border-radius:10px">SPORTGROWTH MEDIA</div>
  <div style="margin-top:26px;font:700 76px/0.98 Rj;color:#fff;text-transform:uppercase">Meer leden voor<br>je sportzaak</div>
  <div style="margin-top:12px;font:700 46px/1.05 Rj;color:#3fe0ff;text-transform:uppercase">met video's van je echte leden</div>
  <div style="margin-top:34px;font:600 28px/1.3 In;color:#e6eefc"><span style="font:700 38px Rj;color:#3fe0ff">3 → 6.000+</span> weergaven voor een fitness<br>na 1 keer filmen · Lokeren · heel Vlaanderen</div>
 </div></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:630}});await p.setContent(`<style>${font}</style>`+html);await p.evaluate(()=>document.fonts.ready);await p.locator('.c').screenshot({path:R+'/website/site/img/og.jpg',type:'jpeg',quality:88});await b.close();})();
