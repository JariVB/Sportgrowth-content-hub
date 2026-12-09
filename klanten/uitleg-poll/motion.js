// Uitlegfilmpje: "Zo maak je een poll in je Instagram-story" (1080x1920 @30).
// node motion.js <uitmap> [tijden,...]  → frames m0000.png ... + taps.json (zie build.sh)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const R = '/home/user/Sportgrowth-content-hub';
const F = R + '/website/site/fonts';
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
const f64 = p => 'data:font/woff2;base64,' + fs.readFileSync(p).toString('base64');
const logo = 'data:image/png;base64,' + fs.readFileSync(R + '/instagram/beeldbank/logo-sgm-1080.png').toString('base64');
const foto = 'data:image/jpeg;base64,' + fs.readFileSync(__dirname + '/foto.jpg').toString('base64');
const FPS = 30;
// [duur, stap, titel, uitleg, tikken [[x,y,t] in schermcoördinaten van de gsm]]
const S = [
 [3.6, '', '', '', []],
 [5.5, '1', 'Open een nieuw verhaal', 'Tik bovenaan op + en kies Verhaal.', [[500, 62, 2.0], [415, 275, 3.6]]],
 [4.5, '2', 'Kies een foto', 'Uit je galerij, of maak er meteen een.', [[274, 300, 2.0]]],
 [4.5, '3', 'Tik op het sticker-icoon', 'Bovenaan: het vierkantje met de smiley.', [[372, 62, 2.0]]],
 [4.5, '4', 'Kies Peiling', 'Tussen de andere stickers.', [[438, 470, 2.0]]],
 [7.5, '5', 'Typ je vraag en antwoorden', 'Kort en makkelijk om op te antwoorden.', []],
 [5.0, '6', 'Deel je verhaal', 'Tik linksonder op Je verhaal.', [[120, 1086, 2.2]]],
 [7.0, '7', 'Bekijk wie stemde', 'Open je verhaal en veeg omhoog.', []],
 [5.4, '', '', '', []],
];
let acc = 0; const T = S.map(s => { const a = acc; acc += s[0]; return [a, acc]; }); const DUR = acc;
fs.writeFileSync(OUT + '/taps.json', JSON.stringify({ dur: DUR, taps: S.flatMap((s, i) => s[4].map(k => +(T[i][0] + k[2]).toFixed(2))), share: +(T[6][0] + 2.5).toFixed(2), swipe: +(T[7][0] + 1.6).toFixed(2) }));
const Q = "Train jij liever 's ochtends of 's avonds?";
const html = `<style>
@font-face{font-family:Rj;src:url(${f64(F+'/rajdhani-700.woff2')})}@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}
*{box-sizing:border-box}body{margin:0}
#c{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:In,'Noto Color Emoji';background:radial-gradient(120% 80% at 50% 0%,#16306a 0%,#0d1b3e 55%,#081229 100%)}
.a{position:absolute;display:none}
#top{left:60px;right:60px;top:130px}
#top .st{display:inline-flex;align-items:center;justify-content:center;width:96px;height:96px;border-radius:26px;background:#00d4ff;color:#0a1226;font:700 72px/1 Rj}
#top h1{margin:24px 0 0;font:700 80px/1.0 Rj;color:#fff;text-transform:uppercase}
#top p{margin:18px 0 0;font:600 38px/1.3 In;color:#c9d6f2}
#ph{left:250px;top:590px;width:580px;height:1180px;border-radius:84px;background:#05080f;box-shadow:0 40px 90px rgba(0,0,0,.55),inset 0 0 0 3px #2a3550;display:block;opacity:0}
#sc{position:absolute;left:16px;top:16px;width:548px;height:1148px;border-radius:70px;overflow:hidden;background:#fff}
.v{position:absolute;inset:0;display:none}
.hd{height:120px;display:flex;align-items:flex-end;justify-content:space-between;padding:0 30px 18px;font:800 34px In;color:#111}
.plus{width:48px;height:48px;border:4px solid #111;border-radius:14px;display:flex;align-items:center;justify-content:center;font:700 38px/1 In}
.pr{display:flex;align-items:center;gap:30px;padding:20px 30px}
.av{width:130px;height:130px;border-radius:50%;background:linear-gradient(135deg,#f58529,#dd2a7b,#8134af);padding:5px}
.av div{width:100%;height:100%;border-radius:50%;background:#0d1b3e url(${logo}) center/80% no-repeat;border:4px solid #fff}
.nums{display:flex;gap:28px;font:700 28px In;color:#111;text-align:center}.nums span{display:block;font:500 20px In;color:#555}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:30px}
.grid i{height:180px;background:#dfe4ee}
.menu{position:absolute;right:24px;top:110px;width:250px;background:#fff;border-radius:22px;box-shadow:0 10px 40px rgba(0,0,0,.25);overflow:hidden;display:none}
.menu div{height:68px;display:flex;align-items:center;padding:0 26px;font:600 28px In;color:#111;border-bottom:1px solid #eee}
.menu div.on{background:#e8f6ff}
#v2{background:#000;color:#fff}
#v2 .hd{color:#fff}
.g2{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin-top:40px}
.g2 i{height:240px;background:#30384a;display:flex;align-items:center;justify-content:center;font-style:normal;font:600 22px In;color:#ccd}
.g2 i.f{background:url(${foto}) center/cover}
.g2 i.on{outline:6px solid #00d4ff;outline-offset:-6px}
#ed{background:#000 url(${foto}) center/cover}
.ic{position:absolute;top:36px;width:56px;height:56px;border-radius:50%;background:rgba(0,0,0,.35);color:#fff;display:flex;align-items:center;justify-content:center;font:800 26px In}
.stk{width:30px;height:30px;border:3.5px solid #fff;border-radius:8px;font:800 16px/1 In;display:flex;align-items:center;justify-content:center}
.ic.on{box-shadow:0 0 0 5px #00d4ff}
#tray{position:absolute;left:0;right:0;bottom:0;top:180px;background:rgba(20,20,24,.92);border-radius:40px 40px 0 0;display:none;padding:26px 24px}
#tray .bar{width:80px;height:8px;border-radius:4px;background:#666;margin:0 auto 22px}
#tray .zk{height:58px;border-radius:16px;background:#3a3a42;color:#aaa;font:500 24px In;display:flex;align-items:center;padding:0 22px}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:18px 14px;margin-top:30px}
.tiles b{height:78px;border-radius:16px;background:#fff;color:#111;font:800 17px In;display:flex;align-items:center;justify-content:center;letter-spacing:.5px}
.tiles b.on{box-shadow:0 0 0 6px #00d4ff}
#poll{position:absolute;left:54px;right:54px;top:360px;background:#fff;border-radius:30px;box-shadow:0 14px 40px rgba(0,0,0,.35);padding:30px 26px 26px;display:none}
#pq{font:800 32px/1.25 In;color:#111;text-align:center;min-height:80px}
#pq.ph{color:#aaa}
.po{margin-top:16px;height:72px;border-radius:18px;background:#f1f2f5;display:flex;align-items:center;justify-content:center;font:800 28px In;color:#2a7bff;position:relative;overflow:hidden}
.po .fill{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#7ec8ff,#00d4ff);opacity:.55}
.po span{position:relative}
.po em{position:absolute;right:22px;font-style:normal;color:#111;font:800 26px In}
.cur{border-right:3px solid #2a7bff}
#bot{position:absolute;left:0;right:0;bottom:30px;display:none;gap:10px;padding:0 18px;align-items:center}
.pill{height:72px;border-radius:36px;background:#fff;color:#111;font:700 22px In;display:flex;align-items:center;gap:10px;padding:0 20px;white-space:nowrap}
.pill .dot{width:36px;height:36px;border-radius:50%;background:#0d1b3e url(${logo}) center/80% no-repeat}
.pill.on{box-shadow:0 0 0 6px #00d4ff}
.arr{margin-left:auto;flex:none;width:64px;height:64px;border-radius:50%;background:#fff;color:#111;font:800 34px In;display:flex;align-items:center;justify-content:center}
#toast{position:absolute;left:50%;top:200px;transform:translateX(-50%);background:rgba(0,0,0,.8);color:#fff;font:700 28px In;padding:20px 34px;border-radius:40px;display:none;white-space:nowrap}
#prog{position:absolute;left:20px;right:20px;top:24px;height:6px;border-radius:3px;background:rgba(255,255,255,.4);display:none}
#prog i{display:block;height:100%;background:#fff;border-radius:3px}
#sheet{position:absolute;left:0;right:0;bottom:0;height:620px;background:#fff;border-radius:40px 40px 0 0;display:none;padding:26px 30px}
#sheet h3{margin:0 0 6px;font:800 30px In;color:#111}#sheet .sub{font:500 22px In;color:#777;margin-bottom:20px}
.res{display:flex;justify-content:space-between;font:800 26px In;color:#111;margin:16px 0 8px}
.rb{height:14px;border-radius:7px;background:#eee;overflow:hidden}.rb i{display:block;height:100%;background:#00b4e6}
.who{display:flex;align-items:center;gap:16px;margin-top:14px;font:600 24px In;color:#111}
.who i{width:50px;height:50px;border-radius:50%;flex:none}
#fin{left:0;top:0;width:86px;height:86px;border-radius:50%;background:rgba(255,255,255,.55);border:5px solid #fff;box-shadow:0 6px 20px rgba(0,0,0,.35);z-index:9}
#rip{width:120px;height:120px;border-radius:50%;border:7px solid #00d4ff;z-index:8}
#intro,#outro{inset:0;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 80px;gap:34px}
#intro img,#outro img{width:230px;height:230px;border-radius:50%;box-shadow:0 0 60px rgba(0,212,255,.45)}
#intro h1,#outro h1{margin:0;font:700 104px/0.98 Rj;color:#fff;text-transform:uppercase}#intro h1 span,#outro h1 span{color:#3fe0ff}
#intro p,#outro p{margin:0;font:700 44px/1.3 In;color:#c9d6f2}
.tag{display:inline-block;background:rgba(0,212,255,.15);border:3px solid #00d4ff;color:#fff;border-radius:20px;padding:16px 28px}
#foot{left:0;right:0;bottom:60px;text-align:center;font:700 34px Rj;letter-spacing:3px;color:#7f93bd;display:block}
</style><div id="c">
<div id="intro" class="a"><img src="${logo}"><h1>Zo maak je een<br><span>poll in je story</span></h1><p><span class="tag">📊 Meer reacties, meer gesprekken</span></p><p>7 stappen · 1 minuut</p></div>
<div id="top" class="a"><div class="st" id="stn"></div><h1 id="stt"></h1><p id="stp"></p></div>
<div id="ph" class="a"><div id="sc">
 <div class="v" id="v1"><div class="hd">jouwzaak ▾<div class="plus" id="pl">+</div></div>
  <div class="pr"><div class="av"><div></div></div><div class="nums"><div>48<span>berichten</span></div><div>612<span>volgers</span></div><div>301<span>volgend</span></div></div></div>
  <div style="padding:0 30px;font:700 24px In;color:#111">Jouw zaak</div><div style="padding:6px 30px;font:500 22px/1.4 In;color:#333">Sport &amp; beweging in je buurt</div>
  <div class="grid">${'<i></i>'.repeat(12)}</div>
  <div class="menu" id="menu"><div>Reel</div><div>Bericht</div><div id="mv">Verhaal</div><div>Live</div></div></div>
 <div class="v" id="v2"><div class="hd">✕ <span>Aan verhaal toevoegen</span><span></span></div>
  <div style="padding:0 24px;font:700 24px In">Recent ▾</div>
  <div class="g2"><i>📷 Camera</i><i class="f" id="gf"></i>${'<i></i>'.repeat(7)}</div></div>
 <div class="v" id="ed">
  <div class="ic" style="left:24px">✕</div>
  <div class="ic" style="left:274px">Aa</div><div class="ic" id="ist" style="left:344px"><div class="stk">☺</div></div>
  <div class="ic" style="left:414px">♫</div><div class="ic" style="left:478px">✦</div>
  <div id="prog"><i id="progi"></i></div>
  <div id="poll"><div id="pq"></div><div class="po" id="o1"><div class="fill" id="f1"></div><span id="t1">JA</span><em id="p1"></em></div><div class="po" id="o2"><div class="fill" id="f2"></div><span id="t2">NEE</span><em id="p2"></em></div></div>
  <div id="tray"><div class="bar"></div><div class="zk">🔍 Zoeken</div>
   <div class="tiles"><b>📍 LOCATIE</b><b>@VERMELDING</b><b>♫ MUZIEK</b><b>🖼 FOTO</b><b>GIF</b><b id="tp">📊 PEILING</b><b>? VRAGEN</b><b>QUIZ</b><b>😍 SLIDER</b><b>#HASHTAG</b><b>⏱ AFTELLEN</b><b>🔗 LINK</b></div></div>
  <div id="bot"><div class="pill" id="jv"><span class="dot"></span>Je verhaal</div><div class="pill">★ Hechte vrienden</div><div class="arr">➜</div></div>
  <div id="toast">✓ Gedeeld in je verhaal</div>
  <div id="sheet"><h3>Peiling · 21 stemmen</h3><div class="sub">${Q}</div>
   <div class="res"><span>Ochtend ☀️</span><span>62%</span></div><div class="rb"><i style="width:62%"></i></div>
   <div class="res"><span>Avond 🌙</span><span>38%</span></div><div class="rb"><i style="width:38%"></i></div>
   <div class="who"><i style="background:#f6b26b"></i>lien.padelt · Ochtend ☀️</div><div class="who"><i style="background:#8fb8ff"></i>tom_traint · Avond 🌙</div><div class="who"><i style="background:#b7e1a1"></i>sarah.loopt · Ochtend ☀️</div></div>
 </div>
</div></div>
<div id="outro" class="a"><img src="${logo}"><h1>Klaar!<br><span>Je poll staat online</span></h1><p>Tip: stuur wie stemde een berichtje. Zo start je een gesprek.</p><p style="color:#3fe0ff">Meer tips? Volg @sportgrowth_media</p></div>
<div id="fin" class="a"></div><div id="rip" class="a"></div>
<div id="foot" class="a">SPORTGROWTH MEDIA</div>
</div><script>
const $=id=>document.getElementById(id),cl=x=>Math.max(0,Math.min(1,x)),p=(t,a,b)=>cl((t-a)/(b-a));
const eo=x=>1-Math.pow(1-cl(x),3),eb=x=>{x=cl(x);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const S=${JSON.stringify(S)},T=${JSON.stringify(T)},Q=${JSON.stringify(Q)};
const show=(id,on,d)=>{$(id).style.display=on?(d||'block'):'none'};
const SX=266,SY=606;
const typ=(s,t,a,b,cur)=>s.slice(0,Math.round(s.length*p(t,a,b)))+'';
window.render=function(t){
 const i=T.findIndex(([a,b])=>t>=a&&t<b), si=i<0?S.length-1:i, lt=t-T[si][0], d=S[si][0];
 const fade=Math.min(eo(p(lt,0,0.35)),1-p(lt,d-0.25,d));
 show('intro',si===0,'flex');$('intro').style.opacity=fade;
 show('outro',si===S.length-1,'flex');$('outro').style.opacity=eo(p(lt,0,0.4));
 const step=si>0&&si<S.length-1;
 show('top',step);show('ph',step);
 let fin=null;
 if(step){
  $('stn').textContent=S[si][1];$('stt').textContent=S[si][2];$('stp').textContent=S[si][3];
  $('top').style.opacity=fade;$('top').style.transform='translateY('+(1-eo(p(lt,0,0.35)))*40+'px)';
  $('ph').style.opacity=si>1?1:eo(p(lt,0,0.35));$('ph').style.transform='translateY('+(si>1?0:(1-eo(p(lt,0,0.5)))*80)+'px)';
  ['v1','v2','ed'].forEach(v=>show(v,false));document.querySelectorAll('.ic').forEach(e=>e.style.visibility=si===7?'hidden':'visible');
  ['menu','tray','poll','bot','toast','prog','sheet'].forEach(v=>show(v,false));
  ['pl','mv','gf','ist','tp','jv'].forEach(v=>$(v).classList.remove('on'));
  ['f1','f2'].forEach(v=>$(v).style.width='0');$('p1').textContent='';$('p2').textContent='';
  $('pq').className='';
  if(si===1){show('v1',true);$('pl').classList.toggle('on',lt>2);show('menu',lt>2.15);$('menu').style.opacity=eo(p(lt,2.15,2.4));$('mv').classList.toggle('on',lt>3.6);}
  if(si===2){show('v2',true);$('gf').classList.toggle('on',lt>2);}
  if(si>=3){show('ed',true);}
  if(si===3){$('ist').classList.toggle('on',lt>2);}
  if(si===4){show('tray',true);$('tray').style.transform='translateY('+(1-eo(p(lt,0,0.4)))*900+'px)';$('tp').classList.toggle('on',lt>2);}
  if(si>=5&&si<=7){show('poll',true);}
  if(si===5){$('poll').style.transform='scale('+(0.6+0.4*eb(p(lt,0,0.4)))+')';
   const q=typ(Q,lt,0.6,3.2);$('pq').textContent=q||'Stel een vraag...';if(!q)$('pq').className='ph';else if(lt<3.4)$('pq').className='cur';
   const a=typ('Ochtend ☀️',lt,3.8,4.7),b=typ('Avond 🌙',lt,5.2,6.0);
   $('t1').textContent=lt<3.7?'JA':a;$('t2').textContent=lt<5.1?'NEE':b;}
  if(si===6){$('t1').textContent='Ochtend ☀️';$('t2').textContent='Avond 🌙';$('pq').textContent=Q;show('bot',true,'flex');$('jv').classList.toggle('on',lt>2.2);
   show('toast',lt>2.5);$('toast').style.opacity=eo(p(lt,2.5,2.8));}
  if(si===7){$('t1').textContent='Ochtend ☀️';$('t2').textContent='Avond 🌙';$('pq').textContent=Q;show('prog',true);$('progi').style.width=(30+lt*8)+'%';
   $('f1').style.width=62*eo(p(lt,0.3,1.2))+'%';$('f2').style.width=38*eo(p(lt,0.3,1.2))+'%';
   if(lt>0.6){$('p1').textContent='62%';$('p2').textContent='38%';}
   show('sheet',lt>1.9);$('sheet').style.transform='translateY('+(1-eo(p(lt,1.9,2.5)))*640+'px)';
   if(lt>0.8&&lt<2.4){const k=eo(p(lt,1.2,2.2));fin=[274,1000-420*k,0];}}
  const tg=S[si][4];
  if(tg.length){let px=274,py=1300,t0=0.4;
   for(const [x,y,tt] of tg){if(lt<=tt){const k=eo(p(lt,t0,tt-0.1));fin=[px+(x-px)*k,py+(y-py)*k,0];break;}
    fin=[x,y,lt-tt];px=x;py=y;t0=tt+0.3;}
   const last=tg.findLast(k=>lt>=k[2]);
   if(last){const r=p(lt,last[2],last[2]+0.5);show('rip',r>0&&r<1);$('rip').style.left=(SX+last[0]-60)+'px';$('rip').style.top=(SY+last[1]-60)+'px';$('rip').style.transform='scale('+(0.4+r)+')';$('rip').style.opacity=1-r;}else show('rip',false);
  } else show('rip',false);
 } else show('rip',false);
 show('fin',!!fin);
 if(fin){const press=fin[2]>0&&fin[2]<0.18?0.82:1;$('fin').style.opacity=(fin[2]>0&&step&&S[si][4].length&&lt>S[si][4][S[si][4].length-1][2])?1-p(fin[2],0.5,0.9):1;$('fin').style.transform='translate('+(SX+fin[0]-43)+'px,'+(SY+fin[1]-43)+'px) scale('+press+')';}
};</script>`;
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.setContent(html); await pg.evaluate(() => document.fonts.ready);
  const arg = process.argv[3]; let frames = [...Array(Math.round(DUR * FPS)).keys()];
  if (arg) frames = arg.split(',').map(Number).map(s => Math.round(s * FPS));
  for (const i of frames) { await pg.evaluate(t => window.render(t), i / FPS); await pg.locator('#c').screenshot({ path: `${OUT}/m${String(i).padStart(4, '0')}.png` }); }
  await b.close(); console.log('duur', DUR);
})();
