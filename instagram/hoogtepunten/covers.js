// node covers.js → omslag-michelle.png in de stijl van de bestaande hoogtepunten (navy, dunne cyaan ring, lijnicoon)
// Instagram toont de cirkel in het midden (1080x1920-beeld).
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const C='#5cd3ef';
const ICONS={
 michelle:`<g fill="none" stroke="${C}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-35 150 150)">
  <line x1="95" y1="150" x2="205" y2="150"/><rect x="62" y="92" width="33" height="116" rx="10"/><rect x="205" y="92" width="33" height="116" rx="10"/>
  <rect x="34" y="118" width="28" height="64" rx="8"/><rect x="238" y="118" width="28" height="64" rx="8"/></g>`,
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [f,ic] of Object.entries(ICONS)){await p.setContent(`<style>body{margin:0}
#c{width:1080px;height:1920px;background:radial-gradient(560px 560px at 50% 50%,#16265a 0%,#111d44 55%,#0d1633 100%);display:flex;align-items:center;justify-content:center}
.r{width:820px;height:820px;border-radius:50%;border:7px solid ${C};display:flex;align-items:center;justify-content:center}</style>
<div id="c"><div class="r"><svg width="420" height="420" viewBox="0 0 300 300">${ic}</svg></div></div>`);
await p.locator('#c').screenshot({path:`omslag-${f}.png`});}
await b.close();})();
