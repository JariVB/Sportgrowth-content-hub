// BTS-reel di 8/12 "Zo ziet een filmdag bij een fitnesszaak eruit" · overlay (transparant) 1080x1920 @30
// node motion.js <uitmap> [tijden]   (zie build.sh)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs=require('fs'),R='/home/user/Sportgrowth-content-hub',F=R+'/website/site/fonts';
const OUT=process.argv[2];fs.mkdirSync(OUT,{recursive:true});
const f64=p=>'data:font/woff2;base64,'+fs.readFileSync(p).toString('base64');
const logo='data:image/png;base64,'+fs.readFileSync(R+'/instagram/beeldbank/logo-sgm-1080.png').toString('base64');
const FPS=30;
// [duur, label] per shot; laatste = eindkaart
const S=JSON.parse(fs.readFileSync(__dirname+'/shots.json')).map(s=>[s[3],s[4]]);
let acc=0;const T=S.map(s=>{const a=acc;acc+=s[0];return a;});const DUR=acc;
const html=`<style>@font-face{font-family:Rj;src:url(${f64(F+'/rajdhani-700.woff2')})}@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}
*{box-sizing:border-box}body{margin:0;background:transparent}#c{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:In,'Noto Color Emoji'}
.a{position:absolute;display:none}
#hk{left:60px;right:60px;top:250px;text-align:center}
#hk .s{display:inline-block;background:#00d4ff;color:#0a1226;font:800 32px In;padding:10px 22px;border-radius:12px;letter-spacing:1px}
#hk h1{margin:22px 0 0;font:700 100px/0.95 Rj;color:#fff;text-transform:uppercase;text-shadow:0 4px 30px rgba(0,0,0,.7)}#hk h1 span{color:#3fe0ff}
#ch{left:60px;top:1500px;display:flex;align-items:center;gap:18px}
#ch b{display:inline-flex;width:84px;height:84px;border-radius:22px;background:#00d4ff;color:#0a1226;font:700 56px/1 Rj;align-items:center;justify-content:center}
#ch span{background:#fffffff2;color:#0a1226;font:800 50px In;padding:14px 28px;border-radius:20px;box-shadow:0 14px 40px rgba(0,0,0,.4)}
#end{inset:0;background:radial-gradient(120% 80% at 50% 0%,#16306a 0%,#0d1b3e 55%,#081229 100%);flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 80px;gap:36px}
#end img{width:200px;height:200px;border-radius:50%;box-shadow:0 0 60px rgba(0,212,255,.45)}
#end h1{margin:0;font:700 112px/0.95 Rj;color:#fff;text-transform:uppercase}#end h1 span{color:#3fe0ff}
#end p{margin:0;font:700 44px/1.3 In;color:#c9d6f2}
#end .k{background:#fff;color:#0a1226;border-radius:28px;padding:30px 40px;font:800 42px/1.25 In}#end .k b{display:block;font:700 74px/1 Rj;letter-spacing:3px;margin-top:8px;white-space:nowrap}
#lg{right:60px;top:240px;width:110px;height:110px;border-radius:50%}
</style><div id="c">
<div id="hk" class="a"><span class="s">ACHTER DE SCHERMEN</span><h1>Zo ziet een<br><span>filmdag</span> bij een<br>fitnesszaak eruit</h1></div>
<div id="ch" class="a"><b id="cn"></b><span id="cl"></span></div>
<div id="end" class="a"><img src="${logo}"><h1>3 reels<br><span>+ 1 carrousel</span></h1><p>Uit één ochtend filmen.<br>Woensdag 18u online bij @detobelmichelle</p><div class="k">Ook zo'n filmdag voor jouw zaak?<b>STUUR KICKSTART 📩</b></div></div>
<img id="lg" class="a" src="${logo}">
</div><script>
const $=id=>document.getElementById(id),cl=x=>Math.max(0,Math.min(1,x)),p=(t,a,b)=>cl((t-a)/(b-a)),eo=x=>1-Math.pow(1-cl(x),3);
const eb=x=>{x=cl(x);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const show=(id,on,d)=>{$(id).style.display=on?(d||'block'):'none'};
const S=${JSON.stringify(S)},T=${JSON.stringify(T)};
window.render=function(t){
 let i=T.findLastIndex(a=>t>=a);const lt=t-T[i],last=i===S.length-1;
 show('hk',i===0);$('hk').style.transform='scale('+(0.9+0.1*eb(p(t,0,0.3)))+')';
 const lab=!last&&i>0;show('ch',lab,'flex');
 if(lab){$('cn').textContent=i;$('cl').textContent=S[i][1];$('ch').style.transform='translateX('+(1-eo(p(lt,0,0.2)))*-500+'px)';}
 show('end',last,'flex');if(last)$('end').style.opacity=eo(p(lt,0,0.3));
 show('lg',!last&&i>0);
};</script>`;
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
await pg.setContent(html);await pg.evaluate(()=>document.fonts.ready);
let fr=[...Array(Math.round(DUR*FPS)).keys()];if(process.argv[3])fr=process.argv[3].split(',').map(Number).map(s=>Math.round(s*FPS));
for(const i of fr){await pg.evaluate(t=>window.render(t),i/FPS);await pg.locator('#c').screenshot({path:`${OUT}/o${String(i).padStart(4,'0')}.png`,omitBackground:true});}
await b.close();console.log('duur',DUR);})();
