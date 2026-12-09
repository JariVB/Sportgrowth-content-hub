// Uitlegfilmpje voor klanten: "Zo geef je SportGrowth Media toegang tot je Instagram" (1080x1920 @30).
// node motion.js <uitmap>  → frames m0000.png ... (daarna ffmpeg, zie build.sh)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const F = '/home/user/Sportgrowth-content-hub/website/site/fonts';
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
const f64 = p => 'data:font/woff2;base64,' + fs.readFileSync(p).toString('base64');
const logo = 'data:image/png;base64,' + fs.readFileSync('/home/user/Sportgrowth-content-hub/instagram/beeldbank/logo-sgm-1080.png').toString('base64');
const FPS = 30;
// [duur, stapnummer, titel, uitleg, cursor-doel (x,y in het venster) of null]
const S = [
 [3.6, '', '', '', null],
 [5.0, '1', 'Ga naar business.facebook.com', 'Op je laptop. Log in met de Facebook van je zaak.', null],
 [5.0, '2', 'Kies je bedrijf', 'Linksboven, de naam van je zaak of pagina.', [170, 125]],
 [6.0, '3', 'Instellingen → Instagram-accounts', 'Staat je Instagram er nog niet? Klik op Toevoegen en log in.', [120, 712]],
 [6.0, '4', 'Gebruikers → Mensen → Toevoegen', 'Hier bepaal je wie mee mag werken.', [580, 136]],
 [5.5, '5', 'Vul ons e-mailadres in', 'Het adres dat je van SportGrowth Media kreeg.', [620, 198]],
 [7.0, '6', 'Kies gedeeltelijke toegang', 'Vink je pagina en Instagram aan, met Content, Berichten en Inzichten.', [470, 192]],
 [4.0, '7', 'Klik op Uitnodigen', 'Wij aanvaarden de uitnodiging.', [850, 590]],
 [5.4, '', '', '', null],
];
let acc = 0; const T = S.map(s => { const a = acc; acc += s[0]; return [a, acc]; }); const DUR = acc;
const html = `<style>
@font-face{font-family:Rj;src:url(${f64(F+'/rajdhani-700.woff2')})}@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}
*{box-sizing:border-box}body{margin:0}
#c{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:In;background:radial-gradient(120% 80% at 50% 0%,#16306a 0%,#0d1b3e 55%,#081229 100%)}
.a{position:absolute;display:none}
#top{left:60px;right:60px;top:150px}
#top .st{display:inline-flex;align-items:center;justify-content:center;width:96px;height:96px;border-radius:26px;background:#00d4ff;color:#0a1226;font:700 72px/1 Rj}
#top h1{margin:26px 0 0;font:700 84px/1.0 Rj;color:#fff;text-transform:uppercase}
#top p{margin:20px 0 0;font:600 40px/1.3 In;color:#c9d6f2}
#win{left:60px;top:620px;width:960px;height:900px;background:#fff;border-radius:28px;box-shadow:0 40px 90px rgba(0,0,0,.5);overflow:hidden}
.bar{height:72px;background:#eef1f6;display:flex;align-items:center;gap:14px;padding:0 22px}
.dots i{display:inline-block;width:16px;height:16px;border-radius:50%;margin-right:8px;background:#d3d8e3}
.url{flex:1;height:44px;border-radius:22px;background:#fff;display:flex;align-items:center;padding:0 20px;font:500 26px In;color:#344}
.side{position:absolute;left:0;top:72px;bottom:0;width:300px;background:#f6f8fb;border-right:2px solid #e6eaf1;padding:24px 18px}
.biz{display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;font:700 26px In;color:#1c2a4a}
.biz b{display:inline-flex;width:44px;height:44px;border-radius:10px;background:#7fb3ff;color:#fff;align-items:center;justify-content:center;font:700 24px In}
.mi{padding:14px 16px;border-radius:12px;font:600 25px In;color:#41506e;margin-top:6px}
.mi.on{background:#1c2a4a;color:#fff}
.main{position:absolute;left:300px;right:0;top:72px;bottom:0;padding:34px 36px}
.main h2{margin:0 0 22px;font:700 34px In;color:#1c2a4a}
.row{display:flex;align-items:center;gap:16px;padding:18px;border:2px solid #e6eaf1;border-radius:14px;margin-bottom:12px;font:600 26px In;color:#1c2a4a}
.row .ic{width:44px;height:44px;border-radius:12px;background:linear-gradient(135deg,#f58529,#dd2a7b,#8134af);flex:none}
.row .ic.fb{background:#1877f2}
.btn{display:inline-block;padding:16px 28px;border-radius:12px;background:#1877f2;color:#fff;font:700 26px In}
.btn.on{box-shadow:0 0 0 6px rgba(0,212,255,.6)}
.inp{height:70px;border:2px solid #1877f2;border-radius:12px;display:flex;align-items:center;padding:0 20px;font:500 28px In;color:#1c2a4a}
.opt{display:flex;gap:16px;align-items:center;padding:16px 18px;border:2px solid #e6eaf1;border-radius:14px;margin-bottom:12px;font:600 26px In;color:#1c2a4a}
.opt .r{width:30px;height:30px;border-radius:50%;border:3px solid #9aa6bd;flex:none}.opt.on{border-color:#1877f2;background:#eef5ff}.opt.on .r{border:10px solid #1877f2}
.ck{display:flex;gap:14px;align-items:center;font:600 26px In;color:#1c2a4a;margin:12px 0}
.ck i{width:34px;height:34px;border-radius:8px;border:3px solid #9aa6bd;display:inline-flex;align-items:center;justify-content:center;color:#fff;font:900 24px In;font-style:normal}
.ck.on i{background:#1877f2;border-color:#1877f2}
.ok{position:absolute;left:0;right:0;top:300px;text-align:center}
.ok b{display:inline-flex;width:150px;height:150px;border-radius:50%;background:#19c37d;color:#fff;font:900 90px In;align-items:center;justify-content:center}
.ok p{font:700 34px In;color:#1c2a4a;margin:24px 0 0}
#cur{left:0;top:0;width:54px;height:54px;display:block;z-index:9}
#rip{width:90px;height:90px;border-radius:50%;border:6px solid #00d4ff;z-index:8}
#intro,#outro{inset:0;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 80px;gap:34px}
#intro img,#outro img{width:230px;height:230px;border-radius:50%;box-shadow:0 0 60px rgba(0,212,255,.45)}
#intro h1,#outro h1{margin:0;font:700 104px/0.98 Rj;color:#fff;text-transform:uppercase}#intro h1 span,#outro h1 span{color:#3fe0ff}
#intro p,#outro p{margin:0;font:700 44px/1.3 In;color:#c9d6f2}
.lock{display:inline-block;background:rgba(0,212,255,.15);border:3px solid #00d4ff;color:#fff;border-radius:20px;padding:16px 28px}
#foot{left:0;right:0;bottom:120px;text-align:center;font:700 34px Rj;letter-spacing:3px;color:#7f93bd;display:block}
</style><div id="c">
<div id="intro" class="a"><img src="${logo}"><h1>Zo geef je ons<br><span>toegang tot je Instagram</span></h1><p><span class="lock">🔒 Zonder je wachtwoord te delen</span></p><p>7 stappen · 2 minuten</p></div>
<div id="top" class="a"><div class="st" id="stn"></div><h1 id="stt"></h1><p id="stp"></p></div>
<div id="win" class="a">
 <div class="bar"><span class="dots"><i></i><i></i><i></i></span><div class="url" id="url"></div></div>
 <div class="side">
  <div class="biz" id="biz"><b>J</b>Jouw zaak ▾</div>
  <div class="mi" id="m-home">🏠 Startpagina</div><div class="mi" id="m-plan">📅 Planner</div><div class="mi" id="m-ib">💬 Inbox</div>
  <div class="mi" id="m-users">👥 Gebruikers</div><div class="mi" id="m-people" style="padding-left:44px">Mensen</div>
  <div class="mi" id="m-acc">🗂 Accounts</div><div class="mi" id="m-ig" style="padding-left:44px">Instagram-accounts</div>
  <div class="mi" id="m-set" style="margin-top:40px">⚙️ Instellingen</div>
 </div>
 <div class="main">
  <div id="v1" class="a"><h2>Welkom bij Meta Business Suite</h2><div class="row"><span class="ic fb"></span>Jouw zaak · Facebook-pagina</div><div class="row"><span class="ic"></span>@jouwzaak · Instagram</div></div>
  <div id="v3" class="a"><h2>Instagram-accounts</h2><div class="row"><span class="ic"></span>@jouwzaak</div><div class="btn" id="b3">+ Toevoegen</div></div>
  <div id="v4" class="a"><h2 style="display:flex;justify-content:space-between;align-items:center">Mensen <span class="btn" id="b4">+ Toevoegen</span></h2><div class="row"><span class="ic fb"></span>Jij (beheerder)</div></div>
  <div id="v5" class="a"><h2>Mensen uitnodigen</h2><div class="inp" id="mail"></div><p style="font:500 24px In;color:#6a7894;margin:16px 0 0">Wie wil je toevoegen?</p></div>
  <div id="v6" class="a"><h2>Toegang kiezen</h2>
   <div class="opt" id="o1"><span class="r"></span>Gedeeltelijke toegang</div><div class="opt" id="o2"><span class="r"></span>Volledige controle</div>
   <div class="ck" id="c1"><i>✓</i>Pagina · Jouw zaak</div><div class="ck" id="c2"><i>✓</i>Instagram · @jouwzaak</div>
   <div class="ck" id="c3"><i>✓</i>Content</div><div class="ck" id="c4"><i>✓</i>Berichten</div><div class="ck" id="c5"><i>✓</i>Inzichten</div></div>
  <div id="v7" class="a"><h2>Klaar om te versturen</h2><div class="row"><span class="ic fb"></span>SportGrowth Media · gedeeltelijke toegang</div><div style="text-align:right;margin-top:300px"><span class="btn" id="b7">Uitnodigen</span></div>
   <div class="ok a" id="ok7"><b>✓</b><p>Uitnodiging verstuurd</p></div></div>
 </div>
</div>
<div id="outro" class="a"><img src="${logo}"><h1>Klaar!<br><span>Wij plannen je posts in</span></h1><p>Jij houdt de volledige controle en kan de toegang altijd intrekken.</p><p style="color:#3fe0ff">Vragen? Stuur ons een bericht 📩</p></div>
<svg id="cur" class="a" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#fff" stroke="#0a1226" stroke-width="1.5"/></svg>
<div id="rip" class="a"></div>
<div id="foot" class="a">SPORTGROWTH MEDIA</div>
</div><script>
const $=id=>document.getElementById(id),cl=x=>Math.max(0,Math.min(1,x)),p=(t,a,b)=>cl((t-a)/(b-a));
const eo=x=>1-Math.pow(1-cl(x),3),eb=x=>{x=cl(x);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const S=${JSON.stringify(S)},T=${JSON.stringify(T)};
const show=(id,on,d)=>{$(id).style.display=on?(d||'block'):'none'};
const WX=60,WY=620;
window.render=function(t){
 const i=T.findIndex(([a,b])=>t>=a&&t<b), si=i<0?S.length-1:i, lt=t-T[si][0], d=S[si][0];
 const fade=Math.min(eo(p(lt,0,0.35)),1-p(lt,d-0.25,d));
 show('intro',si===0,'flex');$('intro').style.opacity=fade;
 show('outro',si===S.length-1,'flex');$('outro').style.opacity=eo(p(lt,0,0.4));
 const step=si>0&&si<S.length-1;
 show('top',step);show('win',step);show('foot',true);
 if(step){
  $('stn').textContent=S[si][1];$('stt').textContent=S[si][2];$('stp').textContent=S[si][3];
  $('top').style.opacity=fade;$('top').style.transform='translateY('+(1-eo(p(lt,0,0.35)))*40+'px)';
  $('win').style.opacity=Math.min(1,eo(p(lt,0,0.3))+(si>1?1:0));
  ['v1','v3','v4','v5','v6','v7'].forEach(v=>show(v,false));
  document.querySelectorAll('.mi').forEach(e=>e.classList.remove('on'));
  const full='business.facebook.com';
  $('url').textContent=si===1?full.slice(0,Math.round(full.length*p(lt,0.6,2.2)))+(lt<2.4?'|':''):full;
  const click=2.0;
  if(si===1||si===2){show('v1',true);if(si===2&&lt>click)$('biz').style.background='#e3ecff';else $('biz').style.background='';}
  if(si===3){show('v3',true);$('m-set').classList.add('on');if(lt>click)$('m-ig').classList.add('on');$('b3').classList.toggle('on',lt>3.4);}
  if(si===4){show('v4',true);$('m-people').classList.add('on');$('b4').classList.toggle('on',lt>click);}
  if(si===5){show('v5',true);$('m-people').classList.add('on');const m='e-mailadres van SportGrowth Media';$('mail').textContent=m.slice(0,Math.round(m.length*p(lt,click,3.8)))+(lt<4?'|':'');}
  if(si===6){show('v6',true);$('m-people').classList.add('on');$('o1').classList.toggle('on',lt>click);
   ['c1','c2','c3','c4','c5'].forEach((c,k)=>$(c).classList.toggle('on',lt>2.8+k*0.55));}
  if(si===7){show('v7',true);$('m-people').classList.add('on');$('b7').classList.toggle('on',lt>click);show('ok7',lt>2.4);$('ok7').style.transform='scale('+(0.6+0.4*eb(p(lt,2.4,2.8)))+')';}
  const tg=S[si][4];
  if(tg){const sx=900,sy=1700,x=WX+tg[0],y=WY+tg[1],k=eo(p(lt,0.5,click-0.1));
   show('cur',true);$('cur').style.transform='translate('+(sx+(x-sx)*k)+'px,'+(sy+(y-sy)*k)+'px)';
   const r=p(lt,click,click+0.5);show('rip',r>0&&r<1);$('rip').style.left=(x-45)+'px';$('rip').style.top=(y-45)+'px';$('rip').style.transform='scale('+(0.4+r)+')';$('rip').style.opacity=1-r;}
  else{show('cur',false);show('rip',false);}
 } else {show('cur',false);show('rip',false);}
};</script>`;
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.setContent(html); await pg.evaluate(() => document.fonts.ready);
  const arg = process.argv[3]; let frames = [...Array(Math.round(DUR * FPS)).keys()];
  if (arg) frames = arg.split(',').map(Number).map(s => Math.round(s * FPS));
  for (const i of frames) { await pg.evaluate(t => window.render(t), i / FPS); await pg.locator('#c').screenshot({ path: `${OUT}/m${String(i).padStart(4, '0')}.png` }); }
  await b.close(); console.log('duur', DUR);
})();
