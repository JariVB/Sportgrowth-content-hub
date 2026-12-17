// Reel 16 · oprichtersreel do 10/12 · overlay (transparant) 1080x1920 @30
// node motion.js <uitmap> [tijden,komma,gescheiden]   (zie build.sh)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs=require('fs'),R='/home/user/Sportgrowth-content-hub',F=R+'/website/site/fonts';
const OUT=process.argv[2];fs.mkdirSync(OUT,{recursive:true});
const f64=p=>'data:font/woff2;base64,'+fs.readFileSync(p).toString('base64');
const logo='data:image/png;base64,'+fs.readFileSync(R+'/instagram/beeldbank/logo-sgm-1080.png').toString('base64');
const FPS=30;
// echte screenshots (namen geblurd): scherm-affiche.png en scherm-leeg.png in deze map; anders de nagemaakte versie
const img=f=>fs.existsSync(__dirname+'/'+f)?'data:image/png;base64,'+fs.readFileSync(__dirname+'/'+f).toString('base64'):null;
const SA=img('scherm-affiche.png'),SL=img('scherm-leeg.png');
const S=JSON.parse(fs.readFileSync(__dirname+'/shots.json'));
let acc=0;const T=S.map(s=>{const a=acc;acc+=s[3];return a;});const DUR=acc;
const at=lab=>T[S.findIndex(s=>s[4]===lab)];
const PH=at('phone'),LG=at('logo'),END=at('eind'),RS=at('res');
// ondertitels: [start, einde, tekst met *kernwoord*]  (tijden = stem IMG_4110 min 0,90 s)
const SUB=[[0.22,1.96,'Ik geef al jaren *padelles*'],[1.96,3.12,'en elke week'],[3.12,4.36,'zie ik *hetzelfde*'],
[4.46,5.33,'*Volle* velden'],[5.36,6.10,'*lachende* leden'],[6.10,7.70,'en *spannende* tornooien'],
[7.92,9.80,'En dan kijk ik op *Instagram*'],[10.10,10.95,'Een *affiche*'],[11.05,12.10,'Of *niets*'],
[12.24,13.70,'Dat vond ik *zonde*'],[13.94,14.80,'Daarom begon ik'],
[16.26,17.94,'Wij filmen wat er *echt* gebeurt'],[17.94,18.62,'in je club'],[18.70,20.04,'zodat anderen *zin* krijgen'],
[20.06,21.30,'om ook te *komen*'],[21.60,22.40,'Benieuwd wat dat'],[22.40,23.70,'voor *jouw club* kan doen']];
const html=`<style>@font-face{font-family:Rj;src:url(${f64(F+'/rajdhani-700.woff2')})}@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}
*{box-sizing:border-box}body{margin:0;background:transparent}#c{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:In,'Noto Color Emoji'}
.a{position:absolute;display:none}
#hk{left:60px;right:60px;top:230px;text-align:center}
#hk h1{margin:0;font:700 104px/0.95 Rj;color:#fff;text-transform:uppercase;text-shadow:0 4px 30px rgba(0,0,0,.75)}#hk h1 span{color:#3fe0ff}
#sub{left:60px;right:60px;top:1380px;text-align:center}
#sub span{display:inline-block;background:rgba(8,18,41,.82);color:#fff;font:800 66px/1.15 In;padding:14px 30px;border-radius:18px;letter-spacing:-.5px}
#sub i{font-style:normal;color:#3fe0ff}
#ph{left:240px;top:250px;width:600px;height:1150px;border-radius:64px;background:#0b0b0f;padding:22px;box-shadow:0 30px 90px rgba(0,0,0,.6),0 0 0 4px #2a2f3a}
#scr{position:relative;width:100%;height:100%;border-radius:46px;overflow:hidden;background:#fff;color:#111;font-family:In}
#bar{position:relative;z-index:4;background:#fff;height:96px;display:flex;align-items:center;padding:0 28px;font:800 34px In;border-bottom:1px solid #eee;gap:14px}
#bar .av{width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#f58529,#dd2a7b,#8134af)}
#feed{position:absolute;left:0;right:0;top:96px}
.post{height:680px;border-bottom:1px solid #eee;position:relative}
.post .img{position:absolute;left:0;right:0;top:0;height:560px}
.post .meta{position:absolute;left:24px;bottom:30px;font:700 30px In}
#aff{background:#f2e6c9;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:14px;font-family:Rj;color:#7a1f1f}
#aff b{font:700 92px/0.9 Rj;letter-spacing:2px}#aff small{font:600 34px/1.2 In;color:#4a3a2a}
#aff .d{background:#7a1f1f;color:#f2e6c9;font:700 44px/1 Rj;padding:10px 20px;border-radius:8px}
#heart{position:absolute;right:28px;top:600px;background:#ff3b5c;color:#fff;font:800 40px/1 In;padding:14px 22px;border-radius:40px;box-shadow:0 10px 30px rgba(255,59,92,.4)}
#empty{position:absolute;left:0;right:0;top:96px;bottom:0;background:#fff;display:none;flex-direction:column;align-items:center;padding-top:60px;gap:24px}
#empty .st{display:flex;gap:40px;font:700 28px In;color:#333;text-align:center}#empty .st b{display:block;font:800 40px In}
#empty .g{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:100%;margin-top:30px}
#empty .g div{aspect-ratio:1;background:#f1f1f3}
#empty .n{font:800 40px In;color:#999;margin-top:40px}
#lgp{left:0;right:0;top:640px;flex-direction:column;align-items:center;gap:26px}
#lgp img{width:300px;height:300px;border-radius:50%;box-shadow:0 0 80px rgba(0,212,255,.55)}
#lgp h2{margin:0;font:700 110px/0.9 Rj;color:#fff;text-transform:uppercase;text-align:center;text-shadow:0 6px 30px rgba(0,0,0,.8)}#lgp h2 span{color:#3fe0ff}
#lg{right:60px;top:220px;width:110px;height:110px;border-radius:50%}
#end{inset:0;background:radial-gradient(120% 80% at 50% 0%,#16306a 0%,#0d1b3e 55%,#081229 100%);flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 80px;gap:40px}
#end img{width:190px;height:190px;border-radius:50%;box-shadow:0 0 60px rgba(0,212,255,.45)}
#end h1{margin:0;font:700 96px/0.95 Rj;color:#fff;text-transform:uppercase}#end h1 span{color:#3fe0ff}
#end .k{background:#fff;color:#0a1226;border-radius:30px;padding:34px 60px;font:800 44px/1.2 In}#end .k b{display:block;font:700 130px/1 Rj;letter-spacing:6px;margin-top:6px}
#end p{margin:0;font:700 50px/1.3 In;color:#c9d6f2}#end p b{color:#fff}
#arr{font:700 120px/1 In;color:#3fe0ff}
</style><div id="c">
<div id="ph" class="a"><div id="scr">${SA?`<div id="ra" style="position:absolute;inset:0;background:#fff url(${SA}) center top/cover;z-index:5"></div>`:""}${SL?`<div id="rl" style="position:absolute;inset:0;background:#fff url(${SL}) center top/cover;z-index:6;display:none"></div>`:""}<div id="bar"><div class="av"></div>jouwsportclub</div>
 <div id="feed"><div class="post"><div class="img" style="background:#1f3a2e;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#f4d35e;font-family:Rj;text-align:center"><small style="font:600 30px In;color:#cfe3d6">JOUW SPORTCLUB</small><b style="font:700 96px/0.9 Rj">LEDEN<br>FEEST</b><span style="font:700 40px Rj;background:#f4d35e;color:#1f3a2e;padding:8px 18px;border-radius:8px">ZA 20U</span></div><div class="meta">♥ 4</div></div>
 <div class="post"><div class="img" id="aff"><small>SPORTCLUB</small><b>GROOT<br>TORNOOI</b><span class="d">ZA 14U</span><small>Inschrijven aan de bar</small></div><div class="meta">♥ 6</div></div></div>
 <div id="heart" class="a">♥ 6</div>
 <div id="ring" class="a" style="left:4px;top:906px;width:96px;height:72px;border:6px solid #ff3b5c;border-radius:40px;z-index:9;box-shadow:0 0 20px rgba(255,59,92,.6)"></div>
 <div id="empty"><div class="st"><div><b>0</b>berichten</div><div><b>212</b>volgers</div><div><b>180</b>volgend</div></div><div class="g"><div></div><div></div><div></div><div></div><div></div><div></div></div><div class="n">Nog geen berichten</div></div>
</div></div>
<div id="hk" class="a"><h1>Waarom een<br><span>padeltrainer</span><br>een contentbureau<br>begon</h1></div>
<div id="lgp" class="a"><img src="${logo}"><h2>Sport<span>Growth</span><br>Media</h2></div>
<div id="ph2" class="a" style="left:240px;top:250px;width:600px;height:1150px;border-radius:64px;border:22px solid #0b0b0f;box-shadow:0 30px 90px rgba(0,0,0,.6),0 0 0 4px #2a2f3a"></div>
<div id="rsl" class="a" style="left:0;right:0;top:1372px;text-align:center;z-index:3"><span style="display:inline-block;background:#00d4ff;color:#0a1226;font:800 34px In;padding:10px 24px;border-radius:12px">RESULTAAT · FITNESS IN LOKEREN</span></div>
<img id="lg" class="a" src="${logo}">
<div id="sub" class="a"><span id="st"></span></div>
<div id="end" class="a"><img src="${logo}"><h1>Benieuwd wat dit<br>voor <span>jouw club</span> kan doen</h1>
 <div class="k" id="ek">Reageer<b>ANALYSE</b></div><p id="ep"><b>3 verbeterpunten</b><br>binnen 48 uur</p><div id="arr">↓</div></div>
</div><script>
const $=id=>document.getElementById(id),cl=x=>Math.max(0,Math.min(1,x)),p=(t,a,b)=>cl((t-a)/(b-a)),eo=x=>1-Math.pow(1-cl(x),3);
const eb=x=>{x=cl(x);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const show=(id,on,d)=>{$(id).style.display=on?(d||'block'):'none'};
const RS=${RS},REAL=${!!(SA&&SL)},SUB=${JSON.stringify(SUB)},PH=${PH},LG=${LG},END=${END};
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]);
window.render=function(t){
 // hook
 show('hk',t<1.96);$('hk').style.transform='scale('+(0.88+0.12*eb(p(t,0,0.3)))+')';
 // telefoon
 const ph=t>=PH&&t<LG-1.8;show('ph',ph);
 if(ph){const lt=t-PH;$('ph').style.transform='translateY('+(1-eo(p(lt,0,0.35)))*1400+'px)';
  $('feed').style.transform='translateY('+(-680*eo(p(lt,0.9,2.1)))+'px)';
  const hrt=lt>=2.3&&lt<3.2;show('heart',hrt);if(hrt)$('heart').style.transform='scale('+eb(p(lt,2.3,2.55))+')';
  show('empty',lt>=3.2,'flex');
  if(REAL){show('heart',false);const rg=lt>=2.3&&lt<3.2;show('ring',rg);if(rg)$('ring').style.transform='scale('+eb(p(lt,2.3,2.55))+')';$('rl').style.display=lt>=3.2?'block':'none';}}
 // logo
 const lp=t>=LG+0.96&&t<LG+2.3;show('lgp',lp,'flex');if(lp)$('lgp').style.transform='scale('+(0.6+0.4*eb(p(t,LG+0.96,LG+1.3)))+')';
 const p2s=t>=RS&&t<END;show('ph2',p2s);show('rsl',p2s);
 show('lg',t>=LG+2.3&&t<END&&!p2s);
 // ondertitels
 const s=SUB.find(x=>t>=x[0]&&t<x[1]);show('sub',!!s&&t<END);
 if(s){$('st').innerHTML=esc(s[2]).replace(/\\*(.+?)\\*/g,'<i>$1</i>');const p2=t>=RS&&t<END;$('sub').style.top=(ph||p2?1500:1380)+'px';
  $('sub').style.transform='scale('+(0.92+0.08*eo(p(t,s[0],s[0]+0.12)))+')';}
 // eindkaart
 show('end',t>=END,'flex');
 if(t>=END){const lt=t-END;$('end').style.opacity=eo(p(lt,0,0.25));
  $('ek').style.transform='scale('+(0.5+0.5*eb(p(t,23.86,24.2)))+')';$('ek').style.opacity=p(t,23.8,23.9);
  $('ep').style.opacity=eo(p(t,25.6,25.9));$('arr').style.opacity=p(t,26.0,26.2);
  $('arr').style.transform='translateY('+(Math.abs(Math.sin((lt)*4))*24)+'px)';}
};</script>`;
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
await pg.setContent(html);await pg.evaluate(()=>document.fonts.ready);
let fr=[...Array(Math.round(DUR*FPS)).keys()];if(process.argv[3])fr=process.argv[3].split(',').map(Number).map(s=>Math.round(s*FPS));
for(const i of fr){await pg.evaluate(t=>window.render(t),i/FPS);await pg.locator('#c').screenshot({path:`${OUT}/o${String(i).padStart(4,'0')}.png`,omitBackground:true});}
await b.close();console.log('duur',DUR);})();
