// Reel ma 7/12 "Mensen delen mensen" · overlay-frames (transparant) 1080x1920 @30
// node motion.js <uitmap> [tijden]   (zie build.sh)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs'); const R='/home/user/Sportgrowth-content-hub', F=R+'/website/site/fonts';
const OUT=process.argv[2]; fs.mkdirSync(OUT,{recursive:true});
const f64=p=>'data:font/woff2;base64,'+fs.readFileSync(p).toString('base64');
const logo='data:image/png;base64,'+fs.readFileSync(R+'/instagram/beeldbank/logo-sgm-1080.png').toString('base64');
// opbouw: 3 flitsende actiebeelden + hook 0-2.4 · actie + cijfers 2.4-6.0 · Jari analyse + CTA 6.0-13.6
const FPS=30, DUR=13.6, H=2.4, A=2.4, B=3.6, N=3;
const OFF=6.0-15.9; // brontijd → reeltijd voor het praatstuk
const SUB=[[16.08,17.70,'Mensen delen <b>mensen</b>.'],[17.80,18.90,'Geen <b>affiche</b>.'],[19.08,20.42,'Wil jij weten wat jouw club'],[20.44,21.60,'<b>beter</b> kan doen?'],[21.78,23.40,'Reageer <b>ANALYSE</b> 👇']].map(([a,b,t])=>[a+OFF,b+OFF,t]);
const CARDS=[
 ['⚽','Penaltysave','Collab met @eersteafdeling_vv',114000,'#3fe0ff','✅','@kfcmerelbeke'],
 ['🌟','Jeugdspeler debuteert','26x meer dan hun gemiddelde post',37500,'#3fe0ff','✅','@kfc_ho_kalken'],
 ['🎉','Padelevent met DJ','43x meer dan hun gemiddelde post',306000,'#3fe0ff','✅','@mvp.padel'],
];
const html=`<style>@font-face{font-family:Rj;src:url(${f64(F+'/rajdhani-700.woff2')})}@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}
*{box-sizing:border-box}body{margin:0;background:transparent}
#c{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:In,'Noto Color Emoji'}
.a{position:absolute;display:none}
#hk{left:60px;right:60px;top:250px;text-align:center}
#hk .s{display:inline-block;background:#00d4ff;color:#0a1226;font:800 32px In;padding:10px 22px;border-radius:12px;letter-spacing:1px}
#hk h1{margin:22px 0 0;font:700 104px/0.95 Rj;color:#fff;text-transform:uppercase;text-shadow:0 4px 30px rgba(0,0,0,.65)}#hk h1 span{color:#3fe0ff}
#cards{inset:0}#dr{left:60px;right:60px;top:250px;text-align:center}#dr h1{margin:0;font:700 104px/0.95 Rj;color:#fff;text-transform:uppercase;text-shadow:0 4px 30px rgba(0,0,0,.65)}#dr h1 span{color:#ff6b6b}#dr p{margin:24px 0 0;font:800 50px In;color:#fff;text-shadow:0 2px 16px rgba(0,0,0,.7)}
#cards .tp{position:absolute;left:0;right:0;top:250px;text-align:center;font:700 54px Rj;letter-spacing:3px;color:#fff;text-shadow:0 2px 20px rgba(0,0,0,.8)}
.cd{position:absolute;left:90px;right:90px;top:1180px;background:#fff;border-radius:40px;padding:60px 56px;box-shadow:0 40px 90px rgba(0,0,0,.5)}
.cd .e{font-size:110px;line-height:1}.cd h2{margin:26px 0 0;font:800 50px/1.15 In;color:#0a1226}.cd p{margin:14px 0 0;font:600 36px/1.3 In;color:#5a6785}
.cd .n{margin-top:34px;font:700 150px/0.9 Rj;color:#0a1226;font-variant-numeric:tabular-nums}.cd .n small{display:block;font:700 40px In;color:#5a6785;margin-top:8px}
.cd .m{position:absolute;right:40px;top:40px;font-size:90px}.cd .src{position:absolute;left:0;top:-62px;font:700 30px In;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.8)}
#sub{left:60px;right:60px;top:1240px;text-align:center}
#sub span{display:inline-block;background:#0a1226e6;color:#fff;font:800 60px/1.15 In;padding:16px 30px;border-radius:20px}#sub b{color:#3fe0ff}
#cta{left:90px;right:90px;top:1420px;text-align:center}
#cta span{display:inline-block;background:#fff;color:#0a1226;font:800 40px/1.3 In;padding:22px 34px;border-radius:24px;box-shadow:0 20px 50px rgba(0,0,0,.4)}
#lg{right:60px;top:240px;width:110px;height:110px;border-radius:50%}
</style><div id="c">
<div id="hk" class="a"><span class="s">MENING</span><h1>Dit soort video's:<br><span>306.000</span><br>weergaven</h1></div><div id="dr" class="a"><h1>Een affiche<br>deelt <span>niemand</span>.</h1><p>Ik zocht uit waarom 👇</p></div>
<div id="cards" class="a"><div class="tp">WAT LEDEN ÉCHT DELEN</div><div class="cd" id="cd"><div class="m" id="cm"></div><div class="src" id="cs"></div><div class="e" id="ce"></div><h2 id="ch"></h2><p id="cp"></p><div class="n" id="cn"></div></div></div>
<div id="sub" class="a"><span id="st"></span></div>
<div id="cta" class="a"><span>3 verbeterpunten voor jullie club,<br>binnen 48 uur 📩</span></div>
<img id="lg" class="a" src="${logo}">
</div><script>
const $=id=>document.getElementById(id),cl=x=>Math.max(0,Math.min(1,x)),p=(t,a,b)=>cl((t-a)/(b-a)),eo=x=>1-Math.pow(1-cl(x),3);
const eb=x=>{x=cl(x);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const show=(id,on,d)=>{$(id).style.display=on?(d||'block'):'none'};
const C=${JSON.stringify(CARDS)},SUB=${JSON.stringify(SUB)},H=${H},A=${A},B=${B},N=${N};
window.render=function(t){
 show('hk',t<H);$('hk').style.transform='scale('+(0.9+0.1*eb(p(t,0,0.3)))+')';$('hk').style.opacity=1-p(t,H-0.12,H);
 show('dr',t>=H&&t<A);$('dr').style.opacity=eo(p(t,H,H+0.25))*(1-p(t,A-0.15,A));
 const inC=t>=A&&t<A+B;show('cards',inC);
 if(inC){const k=Math.min(N-1,Math.floor((t-A)/(B/N))),lt=t-A-k*B/N,c=C[k];$('cards').style.background='linear-gradient(#08122966,#08122900 40%,#08122900 70%,#08122999)';
  $('ce').textContent=c[0];$('cs').textContent='Bron: '+c[6];$('ch').textContent=c[1];$('cp').textContent=c[2];$('cm').textContent=c[5];
  $('cd').style.transform='translateX('+(1-eo(p(lt,0,0.22)))*900+'px) rotate('+(1-eo(p(lt,0,0.22)))*6+'deg)';
  $('cn').style.display=c[3]?'block':'none';
  if(c[3]){const v=Math.round(c[3]*eo(p(lt,0.1,0.7)));$('cn').innerHTML=v.toLocaleString('nl-BE')+'<small>weergaven</small>';}
  $('cm').style.transform='scale('+eb(p(lt,0.35,0.6))+')';}
 const s=SUB.find(([a,b])=>t>=a&&t<b);show('sub',!!s);if(s){$('st').innerHTML=s[2];$('sub').style.transform='scale('+(0.85+0.15*eb(p(t,s[0],s[0]+0.18)))+')';}
 const ct=SUB[4][0];show('cta',t>=ct);$('cta').style.opacity=eo(p(t,ct,ct+0.3));$('cta').style.transform='translateY('+(1-eo(p(t,ct,ct+0.3)))*40+'px)';
 show('lg',t>=A+B);
};</script>`;
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
await pg.setContent(html);await pg.evaluate(()=>document.fonts.ready);
let fr=[...Array(Math.round(DUR*FPS)).keys()];if(process.argv[3])fr=process.argv[3].split(',').map(Number).map(s=>Math.round(s*FPS));
for(const i of fr){await pg.evaluate(t=>window.render(t),i/FPS);await pg.locator('#c').screenshot({path:`${OUT}/o${String(i).padStart(4,'0')}.png`,omitBackground:true});}
await b.close();})();
