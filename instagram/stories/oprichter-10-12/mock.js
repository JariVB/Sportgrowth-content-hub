// Voorbeeld hoe de story eruitziet (SGM + privé) · node mock.js
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs=require('fs'),R='/home/user/Sportgrowth-content-hub';
const cov='data:image/png;base64,'+fs.readFileSync(R+'/instagram/reels/reel16-oprichter/cover.png').toString('base64');
const logo='data:image/png;base64,'+fs.readFileSync(R+'/instagram/beeldbank/logo-sgm-1080.png').toString('base64');
const st=(id,top,lines)=>`<div id="${id}" style="position:relative;width:1080px;height:1920px;overflow:hidden;background:linear-gradient(160deg,#1b2b52,#0d1b3e 55%,#0a1430);font-family:Inter,'Noto Color Emoji',sans-serif">
 <div style="position:absolute;left:30px;right:30px;top:40px;height:6px;border-radius:3px;background:rgba(255,255,255,.35)"><div style="width:40%;height:100%;background:#fff;border-radius:3px"></div></div>
 <div style="position:absolute;left:36px;top:76px;display:flex;align-items:center;gap:18px;color:#fff;font:600 34px Inter">${id==='a'?`<img src="${logo}" style="width:72px;height:72px;border-radius:50%">`:'<span style="width:72px;height:72px;border-radius:50%;background:#8a9bbe;display:inline-block"></span>'}${id==='a'?'sportgrowth_media':'jarivanboxlaer'} <span style="opacity:.7;font-weight:400">2 min</span></div>
 <div style="position:absolute;left:50%;top:${top}px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:14px">${lines.map(l=>`<span style="background:#fff;color:#000;font:700 50px/1.25 Inter,'Noto Color Emoji';padding:12px 24px;border-radius:14px;white-space:nowrap">${l}</span>`).join('')}</div>
 <div style="position:absolute;left:50%;top:${top+lines.length*90+60}px;transform:translateX(-50%) rotate(-3deg);width:560px;border-radius:28px;overflow:hidden;background:#000;box-shadow:0 30px 80px rgba(0,0,0,.6)">
  <div style="display:flex;align-items:center;gap:14px;padding:18px 20px;background:#111;color:#fff;font:700 28px Inter"><img src="${logo}" style="width:48px;height:48px;border-radius:50%">sportgrowth_media</div>
  <img src="${cov}" style="width:560px;height:996px;object-fit:cover;display:block"></div>
 <div style="position:absolute;left:0;right:0;bottom:60px;text-align:center;color:rgba(255,255,255,.8);font:500 30px Inter">Tik: link naar de reel (automatisch)</div>
</div>`;
const html=`<body style="margin:0;display:flex;gap:40px;background:#222">${st('a',300,['Waarom ik SportGrowth Media begon 🎾'])}${st('b',250,['Waarom ik met SportGrowth Media','begon 🎾 Ken je iemand met een','sportzaak? Stuur het gerust door 🙏'])}</body>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:2200,height:1920}});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);
await p.locator('#a').screenshot({path:'story-sgm-voorbeeld.png'});await p.locator('#b').screenshot({path:'story-prive-voorbeeld.png'});await b.close();})();
