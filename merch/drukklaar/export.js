// node export.js → pdf/ (vector, ware grootte) en png/ (300 dpi, transparant) + preview.png
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs=require('fs'),path=require('path');
const S=path.join(__dirname,'svg'),P=path.join(__dirname,'pdf'),G=path.join(__dirname,'png');fs.mkdirSync(P,{recursive:true});fs.mkdirSync(G,{recursive:true});
(async()=>{const b=await chromium.launch();const pg=await b.newPage();
for(const f of fs.readdirSync(S).filter(x=>x.endsWith('.svg'))){
 const svg=fs.readFileSync(path.join(S,f),'utf8');const w=svg.match(/width="([\d.]+)mm"/)[1],h=svg.match(/height="([\d.]+)mm"/)[1];
 await pg.setContent(`<style>@page{size:${w}mm ${h}mm;margin:0}body{margin:0}svg{display:block}</style>${svg}`);
 await pg.pdf({path:path.join(P,f.replace('.svg','.pdf')),width:w+'mm',height:h+'mm',printBackground:true});
 const px=v=>Math.round(v/25.4*300);await pg.setViewportSize({width:px(w),height:px(h)});
 await pg.setContent(`<style>body{margin:0;background:transparent}svg{display:block;width:${px(w)}px;height:${px(h)}px}</style>${svg}`);
 await pg.locator('svg').screenshot({path:path.join(G,f.replace('.svg','-300dpi.png')),omitBackground:true});}
await b.close();})();
