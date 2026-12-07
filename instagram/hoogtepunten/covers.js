// node covers.js → omslag-*.png (1080x1920; Instagram toont enkel de cirkel in het midden)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs=require('fs'),F='/home/user/Sportgrowth-content-hub/website/site/fonts';
const f64=p=>'data:font/woff2;base64,'+fs.readFileSync(p).toString('base64');
const PAD=`<svg width="230" height="300" viewBox="0 0 200 260"><rect x="88" y="170" width="24" height="80" rx="10" fill="#c9d6f2"/><rect x="84" y="150" width="32" height="30" rx="8" fill="#00d4ff"/><ellipse cx="100" cy="100" rx="62" ry="78" fill="#fff"/><ellipse cx="100" cy="100" rx="62" ry="78" fill="none" stroke="#00d4ff" stroke-width="10"/><circle cx="88" cy="60" r="7" fill="#0d1b3e"/><circle cx="114" cy="60" r="7" fill="#0d1b3e"/><circle cx="62" cy="86" r="7" fill="#0d1b3e"/><circle cx="88" cy="86" r="7" fill="#0d1b3e"/><circle cx="114" cy="86" r="7" fill="#0d1b3e"/><circle cx="62" cy="112" r="7" fill="#0d1b3e"/><circle cx="88" cy="112" r="7" fill="#0d1b3e"/><circle cx="114" cy="112" r="7" fill="#0d1b3e"/><circle cx="88" cy="138" r="7" fill="#0d1b3e"/><circle cx="114" cy="138" r="7" fill="#0d1b3e"/></svg>`;
const C=[['jan','🎾','JAN'],['flaxx','PADEL','FLAXX'],['michelle','🏋️','MICHELLE']];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [f,e,t] of C){await p.setContent(`<style>@font-face{font-family:Rj;src:url(${f64(F+'/rajdhani-700.woff2')})}
body{margin:0}#c{width:1080px;height:1920px;background:radial-gradient(70% 40% at 50% 50%,#16306a 0%,#0d1b3e 60%,#081229 100%);display:flex;align-items:center;justify-content:center}
.r{width:640px;height:640px;border-radius:50%;border:14px solid #00d4ff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;box-shadow:0 0 80px rgba(0,212,255,.35)}
.e{font:220px/1 'Noto Color Emoji'}.t{font:700 ${t.length>6?92:120}px/1 Rj;color:#fff;letter-spacing:4px}</style>
<div id="c"><div class="r">${e==='PADEL'?PAD:`<div class="e">${e}</div>`}<div class="t">${t}</div></div></div>`);
await p.evaluate(()=>document.fonts.ready);await p.locator('#c').screenshot({path:`omslag-${f}.png`});}
await b.close();})();
