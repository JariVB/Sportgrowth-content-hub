// Michelle · gedeelde motion-track voor reels (1080x1920 @30, transparant). node motion.js config.json outmap [schoon]
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const F = '/home/user/Sportgrowth-content-hub/website/site/fonts';
const C = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const OUT = process.argv[3]; fs.mkdirSync(OUT, { recursive: true });
const WM = process.argv[4] !== 'schoon', FPS = 30;
const f64 = p => 'data:font/woff2;base64,' + fs.readFileSync(p).toString('base64');
const html = `<style>
@font-face{font-family:Rj;src:url(${f64(F+'/rajdhani-700.woff2')})}@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}
body{margin:0;background:transparent}#c{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:In}
.a{position:absolute;display:none}
#t{left:0;right:0;top:${C.titleTop||170}px;text-align:center}
#t .k{display:inline-block;font:800 38px In;letter-spacing:4px;color:#0f2a2e;background:#7fe3d6;padding:10px 22px;border-radius:12px}
#t .n{font:700 104px/0.95 Rj;color:#fff;text-transform:uppercase;margin-top:16px;text-shadow:0 10px 36px rgba(0,0,0,.65)}
.chip{left:0;right:0;top:${C.chipTop||1330}px;text-align:center}
.chip b{display:inline-block;font:800 58px In;color:#fff;background:rgba(15,42,46,.85);padding:18px 34px;border-radius:24px;box-shadow:0 20px 50px rgba(0,0,0,.45)}
.chip b i{font-style:normal;color:#7fe3d6}
#nm{left:60px;top:1495px}#nm span{display:inline-block;font:800 44px In;color:#0f2a2e;background:#7fe3d6;padding:10px 22px;border-radius:14px;box-shadow:0 12px 30px rgba(0,0,0,.4)}
#sub{left:60px;right:60px;top:1600px;display:flex;justify-content:center}
#sub span{display:inline-block;font:800 56px/1.15 In;color:#fff;background:rgba(0,0,0,.62);padding:14px 28px 18px;border-radius:18px;text-align:center}
#end{inset:0;background:rgba(10,26,28,.86);flex-direction:column;align-items:center;justify-content:center;gap:30px}
#end .k{font:800 40px In;letter-spacing:4px;color:#0f2a2e;background:#7fe3d6;padding:10px 22px;border-radius:12px}
#end h2{margin:0;font:700 116px/0.95 Rj;color:#fff;text-align:center;text-transform:uppercase}
#end .dm{font:800 52px In;color:#fff;border:4px solid #7fe3d6;padding:18px 34px;border-radius:24px}
#wm{right:28px;top:40px;display:block;font:700 26px In;color:rgba(255,255,255,.55);letter-spacing:2px;text-transform:uppercase}
</style><div id="c">
${C.title?`<div id="t" class="a"><div class="k">${C.title[2]}</div><div class="n">${C.title[3]}</div></div>`:''}
${(C.chips||[]).map((c,i)=>`<div id="ch${i}" class="a chip"><b>${c[2]}</b></div>`).join('')}
<div id="nm" class="a"><span id="nmt"></span></div>
<div id="sub" class="a"><span id="stx"></span></div>
<div id="end" class="a"><div class="k">${C.end.k}</div><h2>${C.end.h}</h2><div class="dm">${C.end.dm}</div></div>
${WM?'<div id="wm" class="a">Voorbeeld · SportGrowth Media</div>':''}
</div><script>
const $=id=>document.getElementById(id),cl=x=>Math.max(0,Math.min(1,x)),p=(t,a,b)=>cl((t-a)/(b-a));
const eo=x=>1-Math.pow(1-cl(x),3),eb=x=>{x=cl(x);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const show=(e,t,a,b,d)=>{if(e)e.style.display=(t>=a&&t<b)?(d||'block'):'none'};
const C=${JSON.stringify(C)};
window.render=function(t){
 if(C.title){const [a,b]=C.title;show($('t'),t,a,b);const k=eb(p(t,a,a+0.3));$('t').style.transform='scale('+(1.5-0.5*k)+')';$('t').style.opacity=Math.min(1,0.4+k)*(1-p(t,b-0.25,b));}
 (C.chips||[]).forEach(([a,b],i)=>{const e=$('ch'+i);show(e,t,a,b);const k=eb(p(t,a,a+0.3));e.style.transform='translateY('+(1-k)*120+'px) scale('+(.8+.2*k)+')';e.style.opacity=Math.min(1,k*2)*(1-p(t,b-0.2,b));});
 {const n=(C.names||[]).find(x=>t>=x[0]&&t<x[1]);show($('nm'),t,0,n?99:0);if(n){$('nmt').textContent=n[2];const k=eb(p(t,n[0],n[0]+0.3));$('nm').style.transform='translateX('+(1-k)*-300+'px)';$('nm').style.opacity=Math.min(1,k*2)*(1-p(t,n[1]-0.2,n[1]));}}
 const s=C.subs.find(x=>t>=x[0]-0.05&&t<x[1]);show($('sub'),t,0,C.end.t,'flex');$('sub').style.visibility=s?'visible':'hidden';if(s){$('stx').textContent=s[2];$('sub').style.transform='scale('+(.88+.12*eo(p(t,s[0]-.05,s[0]+.1)))+')';}
 show($('end'),t,C.end.t,99,'flex');$('end').style.opacity=eo(p(t,C.end.t,C.end.t+0.3));
};</script>`;
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.setContent(html); await pg.evaluate(() => document.fonts.ready);
  for (let i = 0; i < Math.round(C.dur * FPS); i++) { await pg.evaluate(t => window.render(t), i / FPS); await pg.locator('#c').screenshot({ path: `${OUT}/m${String(i).padStart(4, '0')}.png`, omitBackground: true }); }
  await b.close();
})();
