// Michelle · reel 1 · nieuw afslanktoestel (EMS + Cryo) · motion-track 1080x1920 @30, transparant.
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const F = '/home/user/Sportgrowth-content-hub/website/site/fonts';
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
const f64 = p => 'data:font/woff2;base64,' + fs.readFileSync(p).toString('base64');
const FPS = 30, E = 13.4, DUR = 15.6, WM = process.argv[3] !== 'schoon';
const SUBS = [[0.0,2.6,'Dit is ons nieuwste afslanktoestel'],[2.8,5.2,'EMS voor de spierversteviging'],[5.2,6.65,'en de huidversteviging'],
 [6.7,9.2,'En de Cryo is voor de vetbevriezing'],[9.2,10.6,'van de vetcellen'],[11.1,13.3,'Kom het testen in januari']];
const html = `<style>
@font-face{font-family:Rj;src:url(${f64(F+'/rajdhani-700.woff2')})}@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}
body{margin:0;background:transparent}#c{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:In}
.a{position:absolute;display:none}
#t{left:0;right:0;top:1000px;text-align:center}
#t .k{display:inline-block;font:800 40px In;letter-spacing:4px;color:#0f2a2e;background:#7fe3d6;padding:10px 22px;border-radius:12px}
#t .n{font:700 120px/0.95 Rj;color:#fff;text-transform:uppercase;margin-top:18px;text-shadow:0 10px 36px rgba(0,0,0,.6)}
.chip{left:0;right:0;top:1250px;text-align:center}
.chip b{display:inline-block;font:800 60px In;color:#fff;background:rgba(15,42,46,.85);padding:18px 34px;border-radius:24px;box-shadow:0 20px 50px rgba(0,0,0,.45)}
.chip b i{font-style:normal;color:#7fe3d6}
#sub{left:60px;right:60px;top:1600px;display:flex;justify-content:center}
#sub span{display:inline-block;font:800 58px/1.15 In;color:#fff;background:rgba(0,0,0,.62);padding:14px 28px 18px;border-radius:18px;text-align:center}
#end{inset:0;background:rgba(10,26,28,.86);flex-direction:column;align-items:center;justify-content:center;gap:30px}
#end .k{font:800 40px In;letter-spacing:4px;color:#0f2a2e;background:#7fe3d6;padding:10px 22px;border-radius:12px}
#end h2{margin:0;font:700 120px/0.95 Rj;color:#fff;text-align:center;text-transform:uppercase}
#end .dm{font:800 54px In;color:#fff;border:4px solid #7fe3d6;padding:18px 34px;border-radius:24px}
#wm{right:28px;top:40px;display:block;font:700 26px In;color:rgba(255,255,255,.55);letter-spacing:2px;text-transform:uppercase}
</style><div id="c">
<div id="t" class="a"><div class="k">NIEUW</div><div class="n">EMS + Cryo<br>in 1 toestel</div></div>
<div id="c1" class="a chip"><b>⚡ EMS · <i>spieren en huid</i></b></div>
<div id="c2" class="a chip"><b>❄️ Cryo · <i>vetcellen</i></b></div>
<div id="sub" class="a"><span id="stx"></span></div>
<div id="end" class="a"><div class="k">VANAF JANUARI</div><h2>Start in<br>januari</h2><div class="dm">Stuur START in een bericht 📩</div></div>
${WM ? '<div id="wm" class="a">Voorbeeld · SportGrowth Media</div>' : ''}
</div><script>
const $=id=>document.getElementById(id),cl=x=>Math.max(0,Math.min(1,x)),p=(t,a,b)=>cl((t-a)/(b-a));
const eo=x=>1-Math.pow(1-cl(x),3),eb=x=>{x=cl(x);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const show=(e,t,a,b,d)=>{e.style.display=(t>=a&&t<b)?(d||'block'):'none'};
const SUBS=${JSON.stringify(SUBS)},E=${E};
window.render=function(t){
 show($('t'),t,0,2.65);{const k=eb(p(t,0,0.3));$('t').style.transform='scale('+(1.5-0.5*k)+')';$('t').style.opacity=Math.min(1,0.4+k)*(1-p(t,2.4,2.65));}
 [['c1',2.9,6.65],['c2',6.8,10.6]].forEach(([id,a,b])=>{const e=$(id);show(e,t,a,b);const k=eb(p(t,a,a+0.3));e.style.transform='translateY('+(1-k)*120+'px) scale('+(.8+.2*k)+')';e.style.opacity=Math.min(1,k*2)*(1-p(t,b-0.2,b));});
 const s=SUBS.find(x=>t>=x[0]-0.05&&t<x[1]);show($('sub'),t,0,E,'flex');$('sub').style.visibility=s?'visible':'hidden';if(s){$('stx').textContent=s[2];$('sub').style.transform='scale('+(.88+.12*eo(p(t,s[0]-.05,s[0]+.1)))+')';}
 show($('end'),t,E,99,'flex');$('end').style.opacity=eo(p(t,E,E+0.3));
};</script>`;
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.setContent(html); await pg.evaluate(() => document.fonts.ready);
  for (let i = 0; i < Math.round(DUR * FPS); i++) { await pg.evaluate(t => window.render(t), i / FPS); await pg.locator('#c').screenshot({ path: `${OUT}/m${String(i).padStart(4, '0')}.png`, omitBackground: true }); }
  await b.close();
})();
