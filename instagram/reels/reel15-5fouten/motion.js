// Reel 15 · "5 fouten op de Instagram van je club" · motion-track 1080x1920 @30 (transparant).
// Tijden = output-tijdlijn van comp.py (7 segmenten, 24,4 s) + eindkaart tot 26,4 s.
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const F = '/home/user/Sportgrowth-content-hub/website/site/fonts';
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
const f64 = p => 'data:font/woff2;base64,' + fs.readFileSync(p).toString('base64');
const logo = fs.readFileSync('/home/user/Sportgrowth-content-hub/website/site/favicon.svg', 'utf8').replace('<svg ', '<svg width="100%" height="100%" ');
const FPS = 30, E = 24.4, DUR = 26.4;
const CH = JSON.parse(fs.readFileSync(__dirname + '/subs.json', 'utf8'));
const SUBS = []; for (let i = 0; i < CH.length - 1; i++) if (CH[i][1]) SUBS.push([CH[i][0], CH[i + 1][0], CH[i][1]]);
// fout-kaarten: [id, start, eind]
const K = [['k1',5.10,6.95],['k2',6.95,8.80],['k3',8.80,12.55],['k4',12.55,15.90],['k5',15.90,21.55],['k6',21.55,E]];
const html = `<style>
@font-face{font-family:Rj;src:url(${f64(F+'/rajdhani-700.woff2')})}@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}
body{margin:0;background:transparent}#c{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:In}
.a{position:absolute;display:none}
#t{left:0;right:0;top:110px;text-align:center}
#t .n{font:700 230px/0.85 Rj;color:#3fe0ff;text-shadow:0 0 40px rgba(63,224,255,.55),0 14px 40px rgba(0,0,0,.6)}
#t .l{font:700 74px/1 Rj;color:#fff;text-transform:uppercase;letter-spacing:1px;text-shadow:0 10px 30px rgba(0,0,0,.6);margin-top:6px}
#lz{left:0;right:0;top:1150px;text-align:center}#lz b{display:inline-block;font:800 46px In;color:#0d1b3e;background:#ffd23f;padding:14px 26px;border-radius:18px;box-shadow:0 18px 40px rgba(0,0,0,.45)}
#pr{left:0;right:0;top:120px;display:flex;justify-content:center;gap:16px}
#pr i{display:block;width:96px;height:12px;border-radius:8px;background:rgba(255,255,255,.25)}#pr i.on{background:#3fe0ff;box-shadow:0 0 16px rgba(63,224,255,.7)}
.k{left:60px;right:60px;top:180px;display:flex;align-items:center;gap:26px}
.k .b{flex:none;width:150px;height:150px;border-radius:34px;background:#ff3b30;color:#fff;font:700 120px/150px Rj;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.5)}
.k .x{font:800 62px/1.08 In;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,.7)}
#k5 .b{background:#ffd23f;color:#0d1b3e}#k6 .b{background:#00d4ff;color:#0d1b3e;font-size:90px}
.v{left:0;right:0;top:1090px;display:flex;justify-content:center}
.card{background:#fff;border-radius:24px;box-shadow:0 26px 60px rgba(0,0,0,.55);padding:18px 22px;color:#0d1b3e}
#v1 .card{width:250px;height:300px;padding:0;overflow:hidden;position:relative;background:linear-gradient(170deg,#ffb84d,#e8513a)}
#v1 .card .pt{position:absolute;left:18px;right:18px;top:30px;font:700 52px/0.95 Rj;color:#fff;text-transform:uppercase}
#v1 .card .pd{position:absolute;left:18px;bottom:22px;font:700 24px In;color:#fff}
.cross{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:900 220px/1 In;color:#ff3b30;text-shadow:0 6px 20px rgba(0,0,0,.4)}
#v2 .card{display:flex;gap:14px}#v2 .sq{width:120px;height:120px;border-radius:16px;background:#e4e8f0;display:flex;align-items:center;justify-content:center;font-size:64px;position:relative}
#v3 .card{display:grid;grid-template-columns:repeat(7,52px);gap:10px;padding:22px}
#v3 .d{width:52px;height:52px;border-radius:12px;background:#e4e8f0}#v3 .d.on{background:#19d38a}
#v4 .ph{width:230px;height:400px;border-radius:38px;background:#0b0b0d;padding:10px;box-shadow:0 26px 60px rgba(0,0,0,.6),0 0 0 3px #2c2f36;position:relative}
#v4 .ph .s{width:100%;height:100%;border-radius:30px;background:linear-gradient(160deg,#4a5670,#22293a);position:relative;overflow:hidden}
#v4 .tm{position:absolute;right:14px;top:16px;font:800 30px In;color:#fff;background:rgba(0,0,0,.5);padding:4px 12px;border-radius:12px}
#v4 .sw{position:absolute;left:0;right:0;top:150px;text-align:center;font-size:110px}
#v5 .card{display:flex;align-items:center;gap:18px;font:800 50px In}
#v6 .bm{font-size:170px;filter:drop-shadow(0 16px 30px rgba(0,0,0,.5))}
#sub{left:60px;right:60px;top:1600px;display:flex;justify-content:center}
#sub span{display:inline-block;font:800 58px/1.15 In;color:#fff;background:rgba(13,27,62,.88);padding:14px 28px 18px;border-radius:18px;text-align:center}
#end{inset:0;background:rgba(6,12,28,.9);flex-direction:column;align-items:center;justify-content:center;gap:34px}
#end .em{width:220px;height:220px;filter:drop-shadow(0 0 30px rgba(0,212,255,.6))}#end h2{margin:0;font:800 74px/1.1 In;color:#fff;text-align:center}
#end .dm{font:700 84px/1 Rj;color:#0d1b3e;background:#00d4ff;padding:24px 44px 16px;border-radius:24px}#end .f{font:600 36px In;color:#8fa3cc}
</style><div id="c">
<div id="t" class="a"><div class="n">5 FOUTEN</div><div class="l">op de Instagram van je club</div></div>
<div id="lz" class="a"><b>De laatste maakt bijna iedereen 👀</b></div>
<div id="pr" class="a"><i></i><i></i><i></i><i></i><i></i></div>
<div id="k1" class="a k"><div class="b">1</div><div class="x">Enkel affiches</div></div>
<div id="k2" class="a k"><div class="b">2</div><div class="x">Geen gezichten</div></div>
<div id="k3" class="a k"><div class="b">3</div><div class="x">3x per week…<br>dan een maand niks</div></div>
<div id="k4" class="a k"><div class="b">4</div><div class="x">Geen tekst in de<br>eerste seconde</div></div>
<div id="k5" class="a k"><div class="b">5</div><div class="x" id="k5x">De grootste</div></div>
<div id="k6" class="a k"><div class="b">🔖</div><div class="x">Bewaar dit voor je<br>bestuursvergadering</div></div>
<div id="v1" class="a v"><div class="card"><div class="pt">Tornooi<br>zaterdag</div><div class="pd">14u · kantine</div><div class="cross" id="x1">✕</div></div></div>
<div id="v2" class="a v"><div class="card"><div class="sq">📄</div><div class="sq">📅</div><div class="sq">🏆<div class="cross" id="x2" style="font-size:150px">✕</div></div></div></div>
<div id="v3" class="a v"><div class="card" id="cal"></div></div>
<div id="v4" class="a v"><div class="ph"><div class="s"><div class="tm" id="tm">0:00</div><div class="sw" id="sw">👆</div></div></div></div>
<div id="v5" class="a v"><div class="card"><span>💬</span><span id="rc">0 reacties</span></div></div>
<div id="sub" class="a"><span id="stx"></span></div>
<div id="end" class="a"><div class="em">${logo}</div><h2>Herken je er 2?<br>Wij lossen ze op.</h2><div class="dm">REAGEER ANALYSE</div><div class="f">3 verbeterpunten binnen 48 uur</div></div>
</div><script>
const $=id=>document.getElementById(id),cl=x=>Math.max(0,Math.min(1,x)),p=(t,a,b)=>cl((t-a)/(b-a));
const eo=x=>1-Math.pow(1-cl(x),3),eb=x=>{x=cl(x);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const show=(e,t,a,b,d)=>{e.style.display=(t>=a&&t<b)?(d||'block'):'none'};
const SUBS=${JSON.stringify(SUBS)},K=${JSON.stringify(K)},E=${E};
const cal=$('cal');for(let i=0;i<21;i++){const d=document.createElement('div');d.className='d';cal.appendChild(d);}
window.render=function(t){
 // hook: punch-in vanaf frame 0
 show($('t'),t,0,4.95);{const k=eb(p(t,0,0.28));$('t').style.transform='scale('+(1.7-0.7*k)+')';$('t').style.opacity=Math.min(1,0.4+k)*(1-p(t,4.7,4.95));}
 show($('lz'),t,2.55,4.95);{const k=eb(p(t,2.55,2.85));$('lz').style.transform='translateY('+(1-k)*60+'px) rotate('+(-3*k)+'deg)';$('lz').style.opacity=Math.min(1,k*2)*(1-p(t,4.7,4.95));}
 // voortgang
 show($('pr'),t,5.1,21.55,'flex');[...$('pr').children].forEach((e,i)=>e.className=(t>=K[i][1])?'on':'');
 // kaarten
 K.forEach(([id,a,b])=>{const e=$(id);show(e,t,a,b,'flex');const k=eb(p(t,a,a+0.3));e.style.transform='translateX('+(1-k)*-700+'px)';e.style.opacity=Math.min(1,k*2)*(1-p(t,b-0.15,b));});
 $('k5x').innerHTML=t<18.15?'De grootste':'Je vraagt nooit<br>om te reageren';
 // visuals onder de kaart
 const V=[['v1',5.25,6.95],['v2',7.1,8.8],['v3',9.0,12.55],['v4',12.8,15.9],['v5',18.2,21.55]];
 V.forEach(([id,a,b])=>{const e=$(id);show(e,t,a,b,'flex');const k=eb(p(t,a,a+0.35));e.style.transform='translateY('+(1-k)*400+'px) scale('+(.8+.2*k)+') rotate('+((id==='v1'?-5:id==='v4'?4:0)*k)+'deg)';e.style.opacity=Math.min(1,k*2)*(1-p(t,b-0.15,b));});
 [['x1',5.9],['x2',7.8]].forEach(([id,s])=>{const k=eb(p(t,s,s+0.25));$(id).style.opacity=cl(k*2);$(id).style.transform='scale('+(2-k)+')';});
 [...cal.children].forEach((d,i)=>{const w=i%7;const wk=Math.floor(i/7);d.className=(wk===0&&(w===0||w===2||w===4)&&t>=9.3+w*0.12)?'d on':'d';});
 cal.style.opacity=1;if(t>11.2){[...cal.children].forEach((d,i)=>{if(i>=7)d.style.background=(t>11.2+(i-7)*0.05)?'#cfd5e0':'#e4e8f0';});}
 {const s=Math.min(3,Math.floor(p(t,12.8,15.3)*3.99));$('tm').textContent='0:0'+s;$('sw').style.transform='translateY('+(-260*eo(p(t,14.2,14.8)))+'px)';$('sw').style.opacity=1-p(t,14.6,14.9);}
 $('rc').textContent=t<20.4?'0 reacties':'0 reacties 🦗';
 // ondertitels
 const s=SUBS.find(x=>t>=x[0]-0.05&&t<x[1]);show($('sub'),t,0,E,'flex');$('sub').style.visibility=s?'visible':'hidden';if(s){$('stx').textContent=s[2];$('sub').style.transform='scale('+(.88+.12*eo(p(t,s[0]-.05,s[0]+.1)))+')';}
 show($('end'),t,E,99,'flex');$('end').style.opacity=eo(p(t,E,E+0.3));
};</script>`;
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.setContent(html); await pg.evaluate(() => document.fonts.ready);
  const arg = process.argv[3]; let frames = [...Array(Math.round(DUR * FPS)).keys()];
  if (arg) frames = arg.split(',').map(Number).map(s => Math.round(s * FPS));
  for (const i of frames) { await pg.evaluate(t => window.render(t), i / FPS); await pg.locator('#c').screenshot({ path: `${OUT}/m${String(i).padStart(4, '0')}.png`, omitBackground: true }); }
  await b.close();
})();
