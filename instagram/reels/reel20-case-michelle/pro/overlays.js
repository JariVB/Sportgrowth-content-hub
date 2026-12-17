// Overlays reel 20 PRO "Case study Michelle" (1080x1920)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const R = '/home/user/Sportgrowth-content-hub', F = R + '/website/site/fonts';
const f64 = p => 'data:font/woff2;base64,' + fs.readFileSync(p).toString('base64');
const img = p => 'data:image/png;base64,' + fs.readFileSync(p).toString('base64');
const logo = img(R + '/instagram/beeldbank/logo-sgm-1080.png');
const A = img(__dirname + '/bewijs-weergaven.png'), C = img(__dirname + '/bewijs-publiek.png'), D = img(__dirname + '/bewijs-vergelijking.png');
const OUT = process.argv[2];
const fonts = fs.readdirSync(F); const raj = fonts.find(f => /rajdhani.*700/i.test(f)) || fonts.find(f => /rajdhani/i.test(f));
const css = `@font-face{font-family:Raj;src:url(${f64(F + '/' + raj)})}@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}
*{box-sizing:border-box}body{margin:0;background:transparent}
.f{width:1080px;height:1920px;position:relative;overflow:hidden}
.card{position:absolute;left:70px;right:70px;top:110px;background:#fff;border-radius:30px;padding:30px 34px 34px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.45)}
.chip{display:inline-block;background:#0d1b3e;color:#fff;font:700 32px In;padding:10px 24px;border-radius:999px;letter-spacing:1px}
.big{font:700 170px/0.95 Raj;color:#0d1b3e;margin-top:14px;white-space:nowrap}.big b{color:#1f6fd1}
.mid{font:700 110px/1 Raj;color:#1f6fd1;margin-top:10px}
.lab{font:600 40px/1.25 In;color:#0d1b3e;margin-top:8px}
.navy{background:#0d1b3e}
.pw{position:absolute;left:60px;right:60px;top:200px;text-align:center;color:#fff}
.pw .chip{background:#39a0ff;color:#0d1b3e}
.pw h1{margin:26px 0 0;font:700 96px/1 Raj;color:#fff}.pw h1 b{color:#39a0ff}
.pw .s{margin-top:14px;font:500 34px In;color:rgba(255,255,255,.75)}
.shot{position:relative;margin-top:44px;background:#fff;border-radius:28px;padding:18px;box-shadow:0 20px 60px rgba(0,0,0,.5)}
.shot img{display:block;width:100%;border-radius:12px}
.hl{position:absolute;border:7px solid #ff3b5c;border-radius:18px;box-shadow:0 0 0 6px rgba(255,59,92,.25)}
.end{background:#0d1b3e}.end .w{position:absolute;left:80px;right:80px;top:520px;text-align:center;color:#fff}
.end img{width:230px;height:230px;border-radius:50%}
.end .t{margin-top:50px;font:700 100px/1 Raj}.end .t b{color:#39a0ff}
.end .u{margin-top:40px;font:500 44px/1.3 In;color:rgba(255,255,255,.85)}
.end .cta{display:inline-block;margin-top:60px;background:#fff;color:#0d1b3e;font:800 48px In;padding:22px 44px;border-radius:999px}
.tag{position:absolute;left:50%;transform:translateX(-50%);top:120px;background:#0d1b3e;color:#fff;font:700 40px In;padding:16px 34px;border-radius:999px;white-space:nowrap}.tag b{color:#39a0ff}`;
// highlight-posities in % van het screenshot
const frames = {
  hook: ['', `<div class="card"><div class="chip">CASE STUDY · FITNESS IN LOKEREN</div><div class="big">3 <b>→</b> 6.255</div><div class="lab">weergaven met 1 video van echte leden</div></div>`],
  wat: ['', `<div class="card"><div class="chip">WAT WE DEDEN</div><div class="mid">1 keer filmen</div><div class="lab">63 clips → 3 reels met echte leden</div></div>`],
  pA: ['navy', `<div class="pw"><div class="chip">RESULTAAT · NA 7 DAGEN</div><h1><b>6.255</b> weergaven</h1><div class="s">echte statistieken · Instagram + Facebook</div><div class="shot"><img src="${A}"><div class="hl" style="left:2.5%;top:12%;width:27%;height:14%"></div></div></div>`],
  pC: ['navy', `<div class="pw" style="top:420px"><div class="chip">NIEUW PUBLIEK</div><h1><b>3 op 4</b> kenden<br>haar nog niet</h1><div class="s">4.846 van de kijkers volgden haar niet</div><div class="shot"><img src="${C}"><div class="hl" style="left:66%;top:2%;width:33%;height:96%"></div></div></div>`],
  pD: ['navy', `<div class="pw" style="top:330px"><div class="chip">HET VERSCHIL</div><h1>Beste eigen post: <b>306</b><br>Deze video: <b>6.300</b></h1><div class="s">haar populairste posts deze maand</div><div class="shot"><img src="${D}"><div class="hl" style="left:0%;top:0%;width:33.5%;height:100%"></div></div></div>`],
  naam: ['', `<div class="tag">MICHELLE <b>x</b> SGM</div>`],
  end: ['end', `<div class="w"><img src="${logo}"><div class="t">WIL JE DIT OOK<br><b>VOOR JOUW ZAAK?</b></div><div class="u">1 keer filmen bij jou.<br>Wij maken de video's.</div><div class="cta">Reageer ANALYSE 👇</div></div>`],
};
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [k, [cls, v]] of Object.entries(frames)) {
    await p.setContent(`<html><head><style>${css}</style></head><body><div class="f ${cls}">${v}</div></body></html>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `${OUT}/${k}.png`, omitBackground: true });
  }
  await b.close(); })();
