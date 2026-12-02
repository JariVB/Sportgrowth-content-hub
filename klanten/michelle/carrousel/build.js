// Carrousel Michelle · "Zo start je in januari" · 7 slides 1080x1350. node build.js
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const F = '/home/user/Sportgrowth-content-hub/website/site/fonts';
const f64 = p => 'data:font/woff2;base64,' + fs.readFileSync(p).toString('base64');
const img = p => 'data:image/jpeg;base64,' + fs.readFileSync(__dirname + '/beelden/' + p).toString('base64');
// [beeld, object-position y, kicker, titel, tekst, cover?]
const S = [
 ['s1.jpg', '50%', 'LOKEREN · JANUARI', 'Starten<br>in januari?', 'Zo ziet het eruit bij ons 👉', 'cover'],
 ['s2.jpg', '48%', 'WELKOM', 'Een fitness<br>zonder drukte', 'Klein, rustig en gezellig. Hier ben je geen nummer.'],
 ['s3.jpg', '50%', 'JE COACH', 'Je traint<br>nooit alleen', 'Ik ken je, ik weet wat je doel is en ik zet alles voor je klaar.'],
 [['s4a.jpg','s4b.jpg'], '50%', 'OP MAAT', 'Jouw training,<br>jouw tempo', 'E-FIT, I Ventri, wrap, kracht of cardio. Je doet wat jij nodig hebt.'],
 ['s5.jpg', '12%', 'NIEUW', 'EMS + Cryo<br>in 1 toestel', 'EMS voor stevige spieren en huid. Cryo voor de vetcellen.'],
 [['s6a.jpg','s6b.jpg'], '50%', 'CINDY · LID', 'Cindy liep de<br>10 Miles in Gent', '"Dankzij Michelle heb ik de 10 Miles in Gent kunnen lopen. Zonder haar was het mij niet gelukt."'],
 ['s7.jpg', '50%', 'START IN JANUARI', 'Zin om<br>te starten?', 'Reageer START en ik stuur je een bericht 👇', 'cta'],
];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (let i = 0; i < S.length; i++) {
    const [im, pos, k, h, t, mode] = S[i];
    const dots = S.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('');
    const html = `<style>@font-face{font-family:Rj;src:url(${f64(F+'/rajdhani-700.woff2')})}@font-face{font-family:In;src:url(${f64(F+'/inter-var.woff2')})}
    body{margin:0}#c{position:relative;width:1080px;height:1350px;overflow:hidden;font-family:In;background:#0f2a2e}
    #c img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% ${pos};${mode==='cta'?'filter:blur(14px) brightness(.55);transform:scale(1.08)':''}}
    .split{position:absolute;inset:0;display:flex;gap:6px;background:#0f2a2e}.split img{position:relative!important;flex:1;width:50%!important;height:100%;object-fit:cover}
    .g{position:absolute;inset:0;background:linear-gradient(rgba(8,24,26,0) 38%,rgba(8,24,26,.72) 64%,rgba(8,24,26,.94))}
    .t{position:absolute;left:72px;right:72px;bottom:${mode==='cover'?150:110}px}
    .k{display:inline-block;font:800 30px In;letter-spacing:4px;color:#0f2a2e;background:#7fe3d6;padding:9px 18px;border-radius:10px}
    h1{margin:22px 0 0;font:700 ${mode==='cover'?150:112}px/0.92 Rj;color:#fff;text-transform:uppercase}
    p{margin:26px 0 0;font:600 40px/1.3 In;color:#e6f4f2;max-width:900px}
    .cta .t{bottom:auto;top:50%;transform:translateY(-50%);text-align:center}
    .cta p{margin:34px auto 0;display:inline-block;font:800 46px In;color:#fff;border:4px solid #7fe3d6;padding:20px 34px;border-radius:24px}
    .d{position:absolute;left:72px;top:64px;display:flex;gap:10px}.d i{display:block;width:48px;height:8px;border-radius:6px;background:rgba(255,255,255,.35)}.d i.on{background:#7fe3d6}
    .sw{position:absolute;right:72px;bottom:60px;font:700 30px In;color:#7fe3d6}</style>
    <div id="c" class="${mode||''}">${Array.isArray(im)?`<div class="split"><img src="${img(im[0])}"><img src="${img(im[1])}"></div>`:`<img src="${img(im)}">`}<div class="g" style="${mode==='cta'?'background:rgba(8,24,26,.35)':''}"></div>
    <div class="d">${dots}</div><div class="t"><div class="k">${k}</div><h1>${h}</h1><p>${t}</p></div>
    ${i < S.length - 1 && mode !== 'cover' ? '<div class="sw">→</div>' : ''}</div>`;
    await p.setContent(html); await p.evaluate(() => document.fonts.ready);
    await p.locator('#c').screenshot({ path: `${__dirname}/slide${String(i + 1).padStart(2, '0')}.png` });
  }
  await b.close();
})();
