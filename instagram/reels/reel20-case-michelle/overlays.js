// Overlays reel 20 "Case Michelle" (1080x1920, transparant)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const R = '/home/user/Sportgrowth-content-hub', F = R + '/website/site/fonts';
const f64 = p => 'data:font/woff2;base64,' + fs.readFileSync(p).toString('base64');
const logo = 'data:image/png;base64,' + fs.readFileSync(R + '/instagram/beeldbank/logo-sgm-1080.png').toString('base64');
const OUT = process.argv[2];
const shot = 'data:image/png;base64,' + fs.readFileSync(__dirname + '/bewijs-statistieken.png').toString('base64');
const fonts = fs.readdirSync(F); const raj = fonts.find(f => /rajdhani.*700/i.test(f)) || fonts.find(f => /rajdhani/i.test(f));
const css = `@font-face{font-family:Raj;src:url(${f64(F + '/' + raj)})}@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}
*{box-sizing:border-box}body{margin:0;background:transparent}
.f{width:1080px;height:1920px;position:relative;overflow:hidden}
.card{position:absolute;left:70px;right:70px;top:110px;background:#fff;border-radius:30px;padding:30px 34px 34px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.45)}
.chip{display:inline-block;background:#0d1b3e;color:#fff;font:700 32px In;padding:10px 24px;border-radius:999px;letter-spacing:.5px}
.big{font:700 170px/0.95 Raj;color:#0d1b3e;margin-top:14px;white-space:nowrap}.big b{color:#1f6fd1}
.mid{font:700 120px/1 Raj;color:#1f6fd1;margin-top:10px}
.lab{font:600 40px/1.25 In;color:#0d1b3e;margin-top:8px}
.sm{font:500 32px/1.3 In;color:#444;margin-top:12px}
.end{background:#0d1b3e}.end .w{position:absolute;left:80px;right:80px;top:520px;text-align:center;color:#fff}
.end img{width:230px;height:230px;border-radius:50%}
.end .t{margin-top:50px;font:700 100px/1 Raj}.end .t b{color:#39a0ff}
.end .u{margin-top:40px;font:500 44px/1.3 In;color:rgba(255,255,255,.85)}
.bew{background:#0d1b3e}.bew .w{position:absolute;left:60px;right:60px;top:430px;text-align:center;color:#fff}.bew .shot{display:block;width:100%;margin-top:40px;border-radius:26px;box-shadow:0 20px 60px rgba(0,0,0,.5)}.bew .u{margin-top:50px;font:700 64px/1.15 Raj}.bew .u2{margin-top:16px;font:500 36px In;color:rgba(255,255,255,.75)}
.end .cta{display:inline-block;margin-top:60px;background:#fff;color:#0d1b3e;font:800 48px In;padding:22px 44px;border-radius:999px}`;
const frames = {
  hook: `<div class="card"><div class="chip">FITNESS IN LOKEREN · 1 VIDEO</div><div class="big">3 <b>→</b> 6.000+</div><div class="lab">weergaven</div></div>`,
  cover: `<div class="card" style="top:300px"><div class="chip">FITNESS IN LOKEREN · 1 VIDEO</div><div class="big">3 <b>→</b> 6.000+</div><div class="lab">weergaven</div></div>`,
  voor: `<div class="card"><div class="chip">VÓÓR DE VIDEO</div><div class="mid">3 weergaven</div><div class="lab">op haar reels in 30 dagen</div></div>`,
  na: `<div class="card"><div class="chip">NA 1 KEER FILMEN</div><div class="mid">6.255 weergaven</div><div class="lab">3 op 4 kijkers kenden haar nog niet</div><div class="sm">Instagram + Facebook · 52 reacties · 8 keer gedeeld</div></div>`,
  bewijs: `<div class="w"><div class="chip" style="background:#39a0ff;color:#0d1b3e">ECHTE CIJFERS · NA 7 DAGEN</div><img class="shot" src="${shot}"><div class="u">3 op 4 kijkers kenden haar nog niet</div><div class="u2">Fitness in Lokeren · Instagram + Facebook</div></div>`,
  geheim: `<div class="card"><div class="chip">HET VERSCHIL</div><div class="mid">Geen affiche.</div><div class="lab">Echte leden aan het woord.</div></div>`,
  end: `<div class="w"><img src="${logo}"><div class="t">WIL JE DIT OOK<br><b>VOOR JOUW ZAAK?</b></div><div class="u">1 keer filmen bij jou.<br>Wij maken de video's.</div><div class="cta">Reageer ANALYSE 👇</div></div>`,
};
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [k, v] of Object.entries(frames)) {
    await p.setContent(`<html><head><style>${css}</style></head><body><div class="f ${k === 'end' ? 'end' : k === 'bewijs' ? 'bew' : ''}">${v}</div></body></html>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `${OUT}/${k}.png`, omitBackground: true });
  }
  await b.close(); })();
