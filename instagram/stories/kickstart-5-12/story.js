// node story.js <bg1> <bg2> [overlay]  → story1.png, story2.png (1080x1920); met "overlay": ov1.png/ov2.png transparant voor de video (zie video.sh)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs'); const R='/home/user/Sportgrowth-content-hub', F=R+'/website/site/fonts';
const d=(p,t)=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');
const font=`@font-face{font-family:Rj;src:url(${d(F+'/rajdhani-700.woff2','font/woff2')})}@font-face{font-family:In;src:url(${d(F+'/inter-var.woff2','font/woff2')})}`;
const logo=d(R+'/instagram/beeldbank/logo-sgm-1080.png','image/png');
const base=`*{box-sizing:border-box}body{margin:0}#c{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:In,'Noto Color Emoji'}
.bg{position:absolute;inset:0;background-size:cover}.logo{position:absolute;width:120px;height:120px;border-radius:50%}`;
const s1=`<style>${font}${base}
.sh{position:absolute;left:0;right:0;bottom:0;height:1000px;background:linear-gradient(#0a153000 0%,#0a1530bb 40%,#0a1530f2 100%)}
.t{position:absolute;left:80px;right:80px;bottom:300px}
.k{display:inline-block;background:#00d4ff;color:#0a1226;font:800 34px In;padding:12px 24px;border-radius:14px;letter-spacing:1px}
h1{margin:28px 0 0;font:700 108px/0.96 Rj;color:#fff;text-transform:uppercase;text-shadow:0 4px 30px rgba(0,0,0,.4)}h1 span{color:#3fe0ff}
p{margin:26px 0 0;font:700 46px/1.25 In;color:#fff;text-shadow:0 2px 16px rgba(0,0,0,.5)}
.logo{right:70px;top:250px;box-shadow:0 0 30px rgba(0,0,0,.4)}
</style><div id="c"><div class="bg" style="background-image:url(${d(process.argv[2],'image/jpeg')})"></div><div class="sh"></div>
<div class="t"><span class="k">🎬 ACHTER DE SCHERMEN</span><h1>Filmdag bij een<br><span>fitness in Lokeren</span></h1><p>Woensdag zie je het resultaat.</p></div><img class="logo" src="${logo}"></div>`;
const s2=`<style>${font}${base}
.ov{position:absolute;inset:0;background:linear-gradient(#0a153080,#08122999 30%,#081229a8 60%,#0812294d)}
.w{position:absolute;left:80px;right:80px;top:330px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:40px}
.w img{width:200px;height:200px;border-radius:50%;box-shadow:0 0 60px rgba(0,212,255,.45)}
.k{font:800 36px In;color:#3fe0ff;letter-spacing:4px}
h1{margin:0;font:700 128px/0.94 Rj;color:#fff;text-shadow:0 4px 30px rgba(0,0,0,.6);text-transform:uppercase}h1 span{color:#3fe0ff}
p{margin:0;font:600 42px/1.35 In;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.7)}
.cta{margin-top:20px;background:#fff;color:#0a1226;border-radius:28px;padding:34px 40px;font:800 44px/1.25 In;box-shadow:0 20px 60px rgba(0,0,0,.4)}
.cta b{display:block;font:700 92px/1 Rj;color:#0a1226;letter-spacing:4px;margin-top:10px}
</style><div id="c"><div class="bg" style="background-image:url(${d(process.argv[3],'image/jpeg')})"></div><div class="ov"></div>
<div class="w"><img src="${logo}"><div class="k">KICKSTART · JANUARI</div><h1>Nog <span>2 plaatsen</span><br>voor een start<br>in januari</h1>
<p>Wij filmen je zaak en maken je eerste reels.<br>Jij hoeft enkel te tonen wat je doet.</p>
<div class="cta">Stuur ons een DM met<b>KICKSTART 📩</b></div></div></div>`;
const ov=process.argv[4]==='overlay';
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
for(const [h0,o] of [[s1,ov?'ov1.png':'story1.png'],[s2,ov?'ov2.png':'story2.png']]){const h=ov?h0.replace(/<div class="bg"[^>]*><\/div>/,'').replace('<style>','<style>body,#c{background:transparent!important}'):h0;await pg.setContent(h);await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(200);await pg.locator('#c').screenshot({path:o,omitBackground:ov});}
await b.close();})();
