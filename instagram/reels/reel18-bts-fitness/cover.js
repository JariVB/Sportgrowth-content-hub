// node cover.js <frame.jpg> → cover.png (1080x1920, belangrijk deel in 1080x1350 midden)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs=require('fs'),R='/home/user/Sportgrowth-content-hub',F=R+'/website/site/fonts';
const d=(p,t)=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');
const html=`<style>@font-face{font-family:Rj;src:url(${d(F+'/rajdhani-700.woff2','font/woff2')})}@font-face{font-family:In;src:url(${d(F+'/inter-var.woff2','font/woff2')})}
body{margin:0}#c{position:relative;width:1080px;height:1920px;background:url(${d(process.argv[2],'image/jpeg')}) center/cover}
.g{position:absolute;inset:0;background:linear-gradient(#0a153000 35%,#0a1530cc 62%,#0a1530f0 80%)}
.t{position:absolute;left:70px;right:70px;top:1130px;text-align:center}
.s{display:inline-block;background:#00d4ff;color:#0a1226;font:800 34px In;padding:10px 22px;border-radius:12px;letter-spacing:1px}
h1{margin:20px 0 0;font:700 112px/0.94 Rj;color:#fff;text-transform:uppercase}h1 span{color:#3fe0ff}</style>
<div id="c"><div class="g"></div><div class="t"><span class="s">ACHTER DE SCHERMEN</span><h1>Zo ziet een<br><span>filmdag</span> bij een<br>fitnesszaak eruit</h1></div></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.locator('#c').screenshot({path:'cover.png'});await b.close();})();
