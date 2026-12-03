// Cover reel 3 Michelle · raster-veilig (titel in zone y 240-1680)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const F = '/home/user/Sportgrowth-content-hub/website/site/fonts';
const f64 = p => 'data:font/woff2;base64,' + fs.readFileSync(p).toString('base64');
const bg = 'data:image/jpeg;base64,' + fs.readFileSync(__dirname + '/cover-bg.jpg').toString('base64');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(`<style>@font-face{font-family:Rj;src:url(${f64(F+'/rajdhani-700.woff2')})}@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}
  body{margin:0}#c{position:relative;width:1080px;height:1920px;overflow:hidden;background:url(${bg}) center/cover}
  .g{position:absolute;left:0;right:0;top:900px;bottom:0;background:linear-gradient(rgba(8,24,26,0),rgba(8,24,26,.85) 40%,rgba(8,24,26,.95))}
  .t{position:absolute;left:64px;right:64px;bottom:400px}
  .k{display:inline-block;font:800 34px In;letter-spacing:4px;color:#0f2a2e;background:#7fe3d6;padding:10px 20px;border-radius:12px}
  h1{margin:20px 0 0;font:700 116px/0.95 Rj;color:#fff;text-transform:uppercase}h1 span{color:#7fe3d6;display:block}</style>
  <div id="c"><div class="g"></div><div class="t"><div class="k">ECHTE LEDEN</div><h1>"Dankzij Michelle<span>liep ik de 10 Miles"</span></h1></div></div>`);
  await p.evaluate(() => document.fonts.ready);
  await p.locator('#c').screenshot({ path: __dirname + '/cover.png' });
  await b.close();
})();
