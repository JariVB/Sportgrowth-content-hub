// Overlays voor reel 19 "Van 63 clips naar 3 reels" (1080x1920, transparant)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const R = '/home/user/Sportgrowth-content-hub', F = R + '/website/site/fonts';
const f64 = p => 'data:font/woff2;base64,' + fs.readFileSync(p).toString('base64');
const logo = 'data:image/png;base64,' + fs.readFileSync(R + '/instagram/beeldbank/logo-sgm-1080.png').toString('base64');
const OUT = process.argv[2];
const fonts = fs.readdirSync(F); const raj = fonts.find(f => /rajdhani.*700/i.test(f)) || fonts.find(f => /rajdhani/i.test(f));
const css = `@font-face{font-family:Raj;src:url(${f64(F + '/' + raj)})}@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}
*{box-sizing:border-box}body{margin:0;background:transparent}
.f{width:1080px;height:1920px;position:relative;overflow:hidden}
.pill{position:absolute;left:50%;transform:translateX(-50%);top:250px;background:#0d1b3e;color:#fff;font:700 40px In;padding:16px 34px;border-radius:999px;white-space:nowrap;letter-spacing:.5px}
.pill i{font-style:normal;color:#39a0ff}
.hook{position:absolute;left:0;right:0;top:560px;text-align:center}
.hook .s{display:inline-block;background:#0d1b3e;color:#fff;font:600 40px In;padding:12px 28px;border-radius:14px}
.hook .big{margin-top:26px;font:700 230px/0.9 Raj;color:#fff;text-shadow:0 8px 40px rgba(0,0,0,.7)}
.hook .arr{margin-top:10px;font:700 120px/1 Raj;color:#39a0ff;text-shadow:0 6px 30px rgba(0,0,0,.7)}
.box{position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(0,0,0,.55),rgba(0,0,0,.15) 70%)}
.cnt{position:absolute;left:50%;transform:translateX(-50%);bottom:430px;background:rgba(0,0,0,.6);color:#fff;font:600 34px In;padding:10px 24px;border-radius:12px;white-space:nowrap}
.stk{position:absolute;left:70px;right:70px;top:1040px;background:#fff;border-radius:28px;padding:34px 30px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.45);transform:rotate(-3deg)}
.stk .a{font:600 38px In;color:#0d1b3e}.stk .b{font:700 150px/1 Raj;color:#1f6fd1;margin:6px 0}.stk .c{font:600 34px In;color:#333}
.end{background:#0d1b3e}.end .w{position:absolute;left:80px;right:80px;top:560px;text-align:center;color:#fff}
.end img{width:230px;height:230px;border-radius:50%}
.end .t{margin-top:50px;font:700 96px/1 Raj}.end .t b{color:#39a0ff}
.end .u{margin-top:40px;font:500 44px/1.3 In;color:rgba(255,255,255,.85)}
.end .cta{display:inline-block;margin-top:60px;background:#fff;color:#0d1b3e;font:800 48px In;padding:22px 44px;border-radius:999px}`;
const raw = ['IMG_3864','IMG_3874','IMG_3918','IMG_3925','IMG_3859','IMG_3888','IMG_3890','IMG_3897','IMG_3899','IMG_3898'];
const frames = {
  hook: `<div class="box"></div><div class="hook"><div class="s">1 voormiddag filmen bij een fitness</div><div class="big">63 CLIPS</div><div class="arr">→ 3 REELS</div></div>`,
  ...Object.fromEntries(raw.map((r, i) => ['raw' + i, `<div class="pill">RUWE BEELDEN</div><div class="cnt">${r}.mov · clip ${Math.round((i + 1) * 6.3)}/63</div>`])),
  r1: `<div class="pill"><i>REEL 1</i> · HET TOESTEL</div>`,
  r2: `<div class="pill"><i>REEL 2</i> · DE EERSTE LES</div>`,
  r3: `<div class="pill"><i>REEL 3</i> · DE LEDEN</div>`,
  r3s: `<div class="pill"><i>REEL 3</i> · DE LEDEN</div><div class="stk"><div class="a">Van 3 naar</div><div class="b">3.700</div><div class="c">weergaven in 24 uur (Instagram + Facebook)</div></div>`,
  end: `<div class="w"><img src="${logo}"><div class="t">JIJ RUNT JE ZAAK.<br><b>WIJ FILMEN.</b></div><div class="u">Echte leden, echte lessen.<br>Klaar om te posten.</div><div class="cta">Reageer ANALYSE 👇</div></div>`,
};
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [k, v] of Object.entries(frames)) {
    await p.setContent(`<html><head><style>${css}</style></head><body><div class="f ${k === 'end' ? 'end' : ''}">${v}</div></body></html>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `${OUT}/${k}.png`, omitBackground: true });
  }
  await b.close(); })();
