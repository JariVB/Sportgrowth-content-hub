// Reel ma 7/12 "Mensen delen mensen" · overlay-frames (transparant) 1080x1920 @30
// opbouw: 3 flitsende voorbeelden + hook 0-2.4 · per voorbeeld 1.0 s post + 0.9 s grid met spotlight op de views (2.4-8.1) · Jari analyse + CTA 8.1-15.7
// node motion.js <uitmap> [tijden]   (zie build.sh)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs'); const R='/home/user/Sportgrowth-content-hub', F=R+'/website/site/fonts';
const OUT=process.argv[2]; fs.mkdirSync(OUT,{recursive:true});
const f64=p=>'data:font/woff2;base64,'+fs.readFileSync(p).toString('base64');
const logo='data:image/png;base64,'+fs.readFileSync(R+'/instagram/beeldbank/logo-sgm-1080.png').toString('base64');
const FPS=30, H=2.4, CL=1.0, GR=0.9, N=3, B=N*(CL+GR), DUR=H+B+7.6;
const OFF=(H+B)-15.9; // brontijd IMG_3936 → reeltijd
const SUB=[[16.08,17.70,'Mensen delen <b>mensen</b>.'],[17.80,18.90,'Geen <b>affiche</b>.'],[19.08,20.42,'Wil jij weten wat jouw club'],[20.44,21.60,'<b>beter</b> kan doen?'],[21.78,23.40,'Reageer <b>ANALYSE</b> 👇']].map(([a,b,t])=>[a+OFF,b+OFF,t]);
// [titel, bron, tegel x0,y0,x1,y1 in het 1080x1920-grid, ballon-y, ballontekst, subtekst]
const EX=[
 ['⚽ Penaltysave','@kfcmerelbeke × @eersteafdeling_vv',[360,585,720,1215],1330,'114.000 weergaven',''],
 ['🌟 Jeugdspeler debuteert','@kfc_ho_kalken',[720,1050,1080,1680],560,'38.500 weergaven','Hun andere reels: ±1.000 à 2.600'],
 ['🎉 Event met DJ','@mvp.padel',[720,375,1080,1005],1120,'306.000 weergaven','43x meer dan hun gemiddelde'],
];
const html=`<style>@font-face{font-family:Rj;src:url(${f64(F+'/rajdhani-700.woff2')})}@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}
*{box-sizing:border-box}body{margin:0;background:transparent}
#c{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:In,'Noto Color Emoji'}
.a{position:absolute;display:none}
#hk{left:60px;right:60px;top:250px;text-align:center}
#hk .s{display:inline-block;background:#00d4ff;color:#0a1226;font:800 32px In;padding:10px 22px;border-radius:12px;letter-spacing:1px}
#hk h1{margin:22px 0 0;font:700 104px/0.95 Rj;color:#fff;text-transform:uppercase;text-shadow:0 4px 30px rgba(0,0,0,.65)}#hk h1 span{color:#3fe0ff}
#tt{left:60px;right:60px;top:260px;text-align:center}
#tt b{display:inline-block;background:#fff;color:#0a1226;font:800 54px In;padding:18px 32px;border-radius:22px;box-shadow:0 14px 40px rgba(0,0,0,.45)}
#tt i{display:block;margin-top:16px;font:700 34px In;font-style:normal;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.85)}
#ring{border:10px solid #00d4ff;border-radius:18px;box-shadow:0 0 0 3000px rgba(5,10,25,.42),0 0 40px rgba(0,212,255,.8)}
#bl{left:60px;right:60px;text-align:center}
#bl b{display:inline-block;background:#00d4ff;color:#0a1226;font:700 104px/1 Rj;padding:20px 36px;border-radius:26px;box-shadow:0 20px 50px rgba(0,0,0,.5)}
#bl i{display:block;margin-top:16px;font:800 40px In;font-style:normal;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.85)}
#sub{left:60px;right:60px;top:1240px;text-align:center}
#sub span{display:inline-block;background:#0a1226e6;color:#fff;font:800 60px/1.15 In;padding:16px 30px;border-radius:20px}#sub b{color:#3fe0ff}
#cta{left:90px;right:90px;top:1420px;text-align:center}
#cta span{display:inline-block;background:#fff;color:#0a1226;font:800 40px/1.3 In;padding:22px 34px;border-radius:24px;box-shadow:0 20px 50px rgba(0,0,0,.4)}
#lg{right:60px;top:240px;width:110px;height:110px;border-radius:50%}
</style><div id="c">
<div id="hk" class="a"><span class="s">MENING</span><h1>Dit soort video's:<br><span>306.000</span><br>weergaven</h1></div>
<div id="ring" class="a"></div>
<div id="tt" class="a"><b id="tb"></b><i id="ti"></i></div>
<div id="bl" class="a"><b id="bb"></b><i id="bi"></i></div>
<div id="sub" class="a"><span id="st"></span></div>
<div id="cta" class="a"><span>3 verbeterpunten voor jullie club,<br>binnen 48 uur 📩</span></div>
<img id="lg" class="a" src="${logo}">
</div><script>
const $=id=>document.getElementById(id),cl=x=>Math.max(0,Math.min(1,x)),p=(t,a,b)=>cl((t-a)/(b-a)),eo=x=>1-Math.pow(1-cl(x),3);
const eb=x=>{x=cl(x);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const show=(id,on,d)=>{$(id).style.display=on?(d||'block'):'none'};
const EX=${JSON.stringify(EX)},SUB=${JSON.stringify(SUB)},H=${H},CL=${CL},GR=${GR},N=${N},B=${B};
window.render=function(t){
 show('hk',t<H);$('hk').style.transform='scale('+(0.9+0.1*eb(p(t,0,0.3)))+')';$('hk').style.opacity=1-p(t,H-0.12,H);
 const inB=t>=H&&t<H+B;let k=-1,lt=0;if(inB){k=Math.min(N-1,Math.floor((t-H)/(CL+GR)));lt=t-H-k*(CL+GR);}
 const e=k>=0?EX[k]:null,clip=inB&&lt<CL,grid=inB&&lt>=CL;
 show('tt',clip);if(clip){$('tb').textContent=e[0];$('ti').textContent=e[1];$('tt').style.transform='translateY('+(1-eo(p(lt,0,0.2)))*-60+'px)';}
 show('ring',grid);show('bl',grid);
 if(grid){const g=lt-CL,[x0,y0,x1,y1]=e[2],s=0.9+0.1*eb(p(g,0,0.25));
  Object.assign($('ring').style,{left:x0+'px',top:y0+'px',width:(x1-x0)+'px',height:(y1-y0)+'px',transform:'scale('+s+')',opacity:eo(p(g,0,0.12))});
  $('bl').style.top=e[3]+'px';$('bb').textContent=e[4];$('bi').textContent=e[5];$('bi').style.display=e[5]?'block':'none';
  $('bl').style.transform='scale('+(0.6+0.4*eb(p(g,0.1,0.35)))+')';$('bl').style.opacity=eo(p(g,0.1,0.25));}
 const s=SUB.find(([a,b])=>t>=a&&t<b);show('sub',!!s);if(s){$('st').innerHTML=s[2];$('sub').style.transform='scale('+(0.85+0.15*eb(p(t,s[0],s[0]+0.18)))+')';}
 const ct=SUB[4][0];show('cta',t>=ct);$('cta').style.opacity=eo(p(t,ct,ct+0.3));$('cta').style.transform='translateY('+(1-eo(p(t,ct,ct+0.3)))*40+'px)';
 show('lg',t>=H+B);
};</script>`;
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
await pg.setContent(html);await pg.evaluate(()=>document.fonts.ready);
let fr=[...Array(Math.round(DUR*FPS)).keys()];if(process.argv[3])fr=process.argv[3].split(',').map(Number).map(s=>Math.round(s*FPS));
for(const i of fr){await pg.evaluate(t=>window.render(t),i/FPS);await pg.locator('#c').screenshot({path:`${OUT}/o${String(i).padStart(4,'0')}.png`,omitBackground:true});}
await b.close();console.log('duur',DUR);})();
