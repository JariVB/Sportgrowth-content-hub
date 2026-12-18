// Overlays reel 21 "Affiche vs. verhaal" (1080x1920, transparant): ondertitels, labels, stickers, eindkaart, cover-tekst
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
.sub{position:absolute;left:70px;right:70px;top:1330px;text-align:center;font:700 74px/1.05 Raj;color:#fff;text-transform:uppercase;
 text-shadow:0 4px 0 rgba(0,0,0,.55),0 0 24px rgba(0,0,0,.6);-webkit-text-stroke:2px rgba(0,0,0,.35)}
.sub b{color:#39a0ff}.sub.z b{color:#ffcf4a}
.who{position:absolute;top:1265px;left:50%;transform:translateX(-50%);font:800 26px In;letter-spacing:2px;padding:8px 18px;border-radius:999px;white-space:nowrap}
.who.b{background:#fff;color:#c8102e}.who.a{background:#0d1b3e;color:#39a0ff}
.lab{position:absolute;transform:translateX(-50%);font:800 30px In;letter-spacing:2px;padding:10px 22px;border-radius:999px;white-space:nowrap;box-shadow:0 8px 24px rgba(0,0,0,.4)}
.lab.b{background:#fff;color:#c8102e}.lab.a{background:#0d1b3e;color:#fff;border:3px solid #39a0ff}
.hook{position:absolute;left:60px;right:60px;top:150px;text-align:center}
.hook .c{display:inline-block;background:#0d1b3e;color:#fff;font:800 76px/1 Raj;padding:18px 34px;border-radius:22px;box-shadow:0 14px 40px rgba(0,0,0,.5)}
.hook .c b{color:#39a0ff}
.like{position:absolute;left:246px;top:470px;transform:translateX(-50%);background:#fff;border-radius:26px;padding:18px 30px;display:flex;align-items:center;gap:16px;box-shadow:0 14px 40px rgba(0,0,0,.5);white-space:nowrap}
.like .h{font:700 70px/1 In;color:#ff3b5c}.like .n{font:700 84px/1 Raj;color:#0d1b3e}.like .t{font:600 30px/1.1 In;color:#5a6478}
.view{position:absolute;left:60px;top:300px;background:#fff;border-radius:28px;padding:24px 30px;box-shadow:0 18px 50px rgba(0,0,0,.55);width:560px}
.view .r{display:flex;align-items:center;gap:16px}.view .p{width:70px;height:70px;border-radius:50%;background:#1f6fd1;color:#fff;font:700 38px/70px In;text-align:center}
.view .n{font:700 96px/1 Raj;color:#0d1b3e}.view .t{font:600 30px/1.25 In;color:#5a6478;margin-top:8px}
.end{background:#0d1b3e}.end .w{position:absolute;left:80px;right:80px;top:500px;text-align:center;color:#fff}
.end img{width:230px;height:230px;border-radius:50%}
.end .t{margin-top:50px;font:700 100px/1 Raj}.end .t b{color:#39a0ff}
.end .u{margin-top:40px;font:500 44px/1.3 In;color:rgba(255,255,255,.85)}
.end .cta{display:inline-block;margin-top:60px;background:#fff;color:#0d1b3e;font:800 52px In;padding:24px 48px;border-radius:999px}
.cov{position:absolute;left:50px;right:50px;top:330px;text-align:center}
.cov .k{display:inline-block;background:#39a0ff;color:#0d1b3e;font:800 34px In;letter-spacing:2px;padding:10px 24px;border-radius:999px}
.cov h1{margin:24px 0 0;font:700 128px/0.95 Raj;color:#fff;text-transform:uppercase;text-shadow:0 6px 0 rgba(0,0,0,.5),0 0 40px rgba(0,0,0,.6)}
.cov h1 b{color:#39a0ff}`;
const S = (t, cls = '') => `<div class="sub ${cls}">${t}</div>`;
const frames = {
  s_b1: S('Ik post elke week een <b>affiche</b> voor mijn zaak', 'z'),
  s_a1: S('Een affiche? Hoeveel <b>likes</b> kreeg die?'),
  s_b2: S('Zeven.', 'z'),
  s_a2a: S('Toon je <b>leden</b>.'),
  s_a2b: S('Een video van iemand die traint, wordt <b>gedeeld</b>'),
  s_b3: S('Maar mijn leden willen niet <b>in beeld</b>', 'z'),
  s_a3a: S('Vraag het <b>gewoon</b>.'),
  s_a3b: S('Wie getagd wordt, deelt de video met <b>al zijn vrienden</b>'),
  s_b4: S('En wie gaat dat <b>filmen</b>?', 'z'),
  s_a4a: S('Daar zijn <b>wij</b> voor.'),
  s_a4b: S('Reageer <b>ANALYSE</b> en krijg je 3 verbeterpunten'),
  labels: `<div class="lab b" style="left:310px;top:560px">ZAAKVOERDER</div><div class="lab a" style="left:800px;top:560px">SGM</div>`,
  hook: `<div class="hook"><div class="c">AFFICHE <b>VS.</b> VIDEO</div></div>`,
  like: `<div class="like"><span class="h">♥</span><span class="n">7</span><span class="t">likes<br>op de affiche</span></div>`,
  view: `<div class="view"><div class="r"><div class="p">▶</div><div class="n">6.255</div></div><div class="t">weergaven met 1 video van echte leden<br>(fitness in Lokeren, 7 dagen)</div></div>`,
  end: ['end', `<div class="w"><img src="${logo}"><div class="t">WIE GAAT DAT<br><b>FILMEN? WIJ.</b></div><div class="u">3 gratis verbeterpunten<br>voor jouw zaak, binnen 48 uur.</div><div class="cta">Reageer ANALYSE 👇</div></div>`],
  cover: `<div class="cov"><div class="k">ZAAKVOERDER VS. SGM</div><h1>7 likes op<br>je <b>affiche</b>?</h1></div>`,
};
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [k, v] of Object.entries(frames)) {
    const [cls, html] = Array.isArray(v) ? v : ['', v];
    await p.setContent(`<html><head><style>${css}</style></head><body><div class="f ${cls}">${html}</div></body></html>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `${OUT}/${k}.png`, omitBackground: true });
  }
  await b.close(); })();
