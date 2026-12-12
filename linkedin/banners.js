// node banners.js → banner-profiel-1584x396.png, banner-pagina-1128x191.png, logo-pagina-400.png
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs=require('fs'),R='/home/user/Sportgrowth-content-hub',F=R+'/website/site/fonts';
const d=(p,t)=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');
const font=`@font-face{font-family:Rj;src:url(${d(F+'/rajdhani-700.woff2','font/woff2')})}@font-face{font-family:In;src:url(${d(F+'/inter-var.woff2','font/woff2')})}body{margin:0}`;
const emb=fs.readFileSync(R+'/merch/drukklaar/svg/embleem-kleur-verloop.svg','utf8').replace(/width="80mm" height="80mm"/,'width="100%" height="100%"');
const foto=d(R+'/instagram/reels/reel16-oprichter/cover-src-4254.jpg','image/jpeg');
const P={
'banner-profiel-1584x396.png':[1584,396,`<div class="c" style="width:1584px;height:396px;position:relative;overflow:hidden;background:linear-gradient(120deg,#0d1b3e 0%,#13285a 60%,#0d1b3e 100%)">
 <div style="position:absolute;right:0;top:0;width:620px;height:396px;background:url(${foto}) center 40%/cover"></div>
 <div style="position:absolute;right:0;top:0;width:620px;height:396px;background:linear-gradient(90deg,#0d1b3e 0%,#0d1b3e00 45%)"></div>
 <div style="position:absolute;left:380px;top:78px;width:760px">
  <div style="display:inline-block;background:#00d4ff;color:#0a1226;font:800 18px In;letter-spacing:1px;padding:7px 14px;border-radius:8px">SPORTGROWTH MEDIA</div>
  <div style="margin-top:14px;font:700 46px/1.04 Rj;color:#fff;text-transform:uppercase;white-space:nowrap">Video's met <span style="color:#3fe0ff">echte mensen</span><br>voor sportzaken, clubs &amp; merken</div>
  <div style="margin-top:16px;font:600 20px In;color:#b8c8e8">Filmen · monteren · inplannen &nbsp;|&nbsp; sportgrowthmedia.be</div>
 </div>
</div>`],
'banner-pagina-1128x191.png':[1128,191,`<div class="c" style="width:1128px;height:191px;position:relative;overflow:hidden;background:linear-gradient(120deg,#0d1b3e,#13285a)">
 <div style="position:absolute;right:0;top:0;width:420px;height:191px;background:url(${foto}) center 40%/cover"></div>
 <div style="position:absolute;right:0;top:0;width:420px;height:191px;background:linear-gradient(90deg,#0d1b3e 0%,#0d1b3e00 50%)"></div>
 <div style="position:absolute;left:260px;top:44px;font:700 36px/1.02 Rj;color:#fff;text-transform:uppercase">Video's met <span style="color:#3fe0ff">echte mensen</span><br>voor sportzaken, clubs &amp; merken</div>
 <div style="position:absolute;left:260px;top:134px;font:600 16px In;color:#b8c8e8">Lokeren · Waasland · sportgrowthmedia.be</div></div>`],
'logo-pagina-400.png':[400,400,`<div class="c" style="width:400px;height:400px;background:#0d1b3e;display:flex;align-items:center;justify-content:center"><div style="width:330px;height:330px">${emb}</div></div>`]};
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const [n,[w,h,html]] of Object.entries(P)){await p.setViewportSize({width:w,height:h});await p.setContent(`<style>${font}</style>`+html);await p.evaluate(()=>document.fonts.ready);await p.locator('.c').screenshot({path:n});}
await b.close();})();
