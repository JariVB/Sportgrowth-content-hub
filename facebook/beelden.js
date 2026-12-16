// Facebook-pagina SGM: omslagfoto (1640x624, veilig voor gsm-uitsnede) + beeld eerste vastgezette post (1080x1350)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs=require('fs'),R='/home/user/Sportgrowth-content-hub',F=R+'/website/site/fonts';
const d=(p,t)=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');
const font=`@font-face{font-family:Rj;src:url(${d(F+'/rajdhani-700.woff2','font/woff2')})}@font-face{font-family:In;src:url(${d(F+'/inter-var.woff2','font/woff2')})}body{margin:0}`;
const foto=d(R+'/instagram/reels/reel16-oprichter/cover-src-4254.jpg','image/jpeg');
const logo=d(R+'/instagram/beeldbank/logo-sgm-1080.png','image/png');
const P={
'omslag-facebook-1640x624.png':[1640,624,`<div class="c" style="width:1640px;height:624px;position:relative;overflow:hidden;background:#0d1b3e">
 <div style="position:absolute;right:0;top:0;width:640px;height:624px;background:url(${foto}) center 40%/cover"></div>
 <div style="position:absolute;right:0;top:0;width:640px;height:624px;background:linear-gradient(90deg,#0d1b3e 0%,#0d1b3e00 55%)"></div>
 <div style="position:absolute;left:290px;width:820px;top:130px;text-align:left">
  <div style="display:inline-block;background:#00d4ff;color:#0a1226;font:800 24px In;letter-spacing:1.5px;padding:9px 18px;border-radius:10px">SPORTGROWTH MEDIA</div>
  <div style="margin-top:22px;font:700 72px/1.02 Rj;color:#fff;text-transform:uppercase;white-space:nowrap">Meer leden voor je sportzaak</div>
  <div style="margin-top:8px;font:700 54px/1.05 Rj;color:#3fe0ff;text-transform:uppercase">met video's van je echte leden</div>
  <div style="margin-top:28px;display:inline-flex;align-items:center;gap:14px;background:#ffffff14;border:1px solid #ffffff33;border-radius:14px;padding:12px 20px"><span style="font:700 40px Rj;color:#3fe0ff">3 → 5.000+</span><span style="font:600 24px/1.25 In;color:#e6eefc">weergaven voor een fitness<br>na 1 voormiddag filmen</span></div><div style="margin-top:22px;font:600 24px In;color:#b8c8e8">Lokeren · actief in heel Vlaanderen · sportgrowthmedia.be</div>
 </div></div>`],
'post-welkom-1080x1350.png':[1080,1350,`<div class="c" style="width:1080px;height:1350px;position:relative;overflow:hidden;background:#0d1b3e;font-family:In">
 <div style="position:absolute;left:0;top:0;width:1080px;height:640px;background:url(${foto}) center 35%/cover"></div>
 <div style="position:absolute;left:0;top:380px;width:1080px;height:260px;background:linear-gradient(180deg,#0d1b3e00,#0d1b3e)"></div>
 <img src="${logo}" style="position:absolute;left:60px;top:50px;width:110px;height:110px;border-radius:50%">
 <div style="position:absolute;left:70px;right:70px;top:560px">
  <div style="font:700 74px/1 Rj;color:#fff;text-transform:uppercase">Meer leden voor je sportzaak</div>
  <div style="margin-top:6px;font:700 50px/1.05 Rj;color:#3fe0ff;text-transform:uppercase">met video's van je echte leden</div>
  <div style="margin-top:44px;display:grid;gap:22px">
   ${[['1','Gratis analyse','binnen 48 uur 3 verbeterpunten'],['2','1 voormiddag filmen','jij doet gewoon je les'],['3','Klaar om te posten','reels + captions, ingepland']].map(([n,a,b])=>`<div style="display:flex;align-items:center;gap:22px"><div style="width:70px;height:70px;border-radius:50%;background:#00d4ff;color:#0a1226;font:800 36px In;display:flex;align-items:center;justify-content:center">${n}</div><div><div style="font:700 36px In;color:#fff">${a}</div><div style="font:500 28px In;color:#b8c8e8">${b}</div></div></div>`).join('')}
  </div>
  <div style="margin-top:46px;display:inline-block;background:#fff;color:#0d1b3e;font:800 34px In;padding:16px 30px;border-radius:999px">Stuur ANALYSE om te starten 👇</div>
 </div></div>`]};
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const [n,[w,h,html]] of Object.entries(P)){await p.setViewportSize({width:w,height:h});await p.setContent(`<style>${font}</style>`+html);await p.evaluate(()=>document.fonts.ready);await p.locator('.c').screenshot({path:n});}
await b.close();})();
