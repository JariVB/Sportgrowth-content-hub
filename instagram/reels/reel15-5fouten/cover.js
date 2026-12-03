// Cover reel 15 · raster-veilig (zichtbaar in 3:4: y 240-1680). node cover.js
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const F = '/home/user/Sportgrowth-content-hub/website/site/fonts';
const f64 = p => 'data:font/woff2;base64,' + fs.readFileSync(p).toString('base64');
const img = p => 'data:image/png;base64,' + fs.readFileSync(__dirname + '/' + p).toString('base64');
const V = {
 A: `<div class="r"><div class="tag">Clubtip · checklist</div><h1>Fouten op<br>de Instagram<span>van je club</span></h1><div class="q">De laatste maakt bijna iedereen 👀</div></div>`,
 B: `<div class="b"><div class="tag">Clubtip · checklist</div><h1><em>5</em> fouten op de<br>Instagram<span>van je club</span></h1></div>`,
};
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [k, body] of Object.entries(V)) {
    const bg = k === 'A' ? 'cover-bg-hand.png' : 'cover-bg-lach.png';
    const html = `<style>@font-face{font-family:R;src:url(${f64(F+'/rajdhani-700.woff2')})}@font-face{font-family:I;src:url(${f64(F+'/inter-var.woff2')})}
    body{margin:0}#c{position:relative;width:1080px;height:1920px;overflow:hidden;background:url(${img(bg)}) center/cover}
    .tag{display:inline-block;font:700 30px I;letter-spacing:3px;text-transform:uppercase;background:#00d4ff;color:#0a1226;padding:8px 18px;border-radius:10px;margin-bottom:18px}
    h1{margin:0;font:700 112px/0.95 R;text-transform:uppercase;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,.6)}h1 span{color:#3fe0ff;display:block}h1 em{font-style:normal;color:#3fe0ff;font-size:170px;line-height:.8}
    .r{position:absolute;right:50px;left:440px;bottom:420px;text-align:right}
    .r h1{font-size:90px}
    .q{display:inline-block;margin-top:26px;font:800 36px I;color:#0d1b3e;background:#ffd23f;padding:12px 20px;border-radius:14px;transform:rotate(-2deg)}
    .sh{position:absolute;left:0;right:0;top:1000px;bottom:0;background:linear-gradient(rgba(10,18,38,0),rgba(10,18,38,.85) 35%,rgba(10,18,38,.95))}
    .shr{position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,18,38,0) 35%,rgba(10,18,38,.75) 70%),linear-gradient(rgba(10,18,38,0) 50%,rgba(10,18,38,.7))}
    .b{position:absolute;left:56px;right:56px;bottom:420px}</style>
    <div id="c"><div class="${k==='A'?'shr':'sh'}"></div>${body}</div>`;
    await p.setContent(html); await p.evaluate(() => document.fonts.ready);
    await p.locator('#c').screenshot({ path: `${__dirname}/cover-${k}.png` });
  }
  await b.close();
})();
