// node video.js <app> <url> <kartenname> <px-start> <px-detail>
const { start, scharf } = require('./lib.js');
const fs=require('fs');
(async()=>{
const [,,app,url,name]=process.argv;
const D=__dirname+'/'+app+'/';
fs.rmSync(D+'profil-video',{recursive:true,force:true}); fs.cpSync(D+'profil2',D+'profil-video',{recursive:true});
fs.rmSync(D+'video-roh',{recursive:true,force:true});
const t0=Date.now(); const T=(s)=>console.log(((Date.now()-t0)/1000).toFixed(2)+'s', s);
const { c, p } = await start(D+'profil-video', D+'video-roh');
const rollen = (px, ms)=>p.evaluate(([px,ms])=>new Promise(r=>{const el=[...document.querySelectorAll('*')].filter(e=>e.scrollHeight>e.clientHeight+50&&/(auto|scroll)/.test(getComputedStyle(e).overflowY)&&e.clientHeight>400&&e.checkVisibility()).sort((x,y)=>y.clientHeight-x.clientHeight)[0]||document.scrollingElement; window.__sc=(el.tagName+'.'+el.className+' '+el.scrollHeight); const a=el.scrollTop, t=performance.now(); const s=(n)=>{const k=Math.min(1,(n-t)/ms), e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2; el.scrollTop=a+px*e; k<1?requestAnimationFrame(s):r();}; requestAnimationFrame(s);}),[px,ms]);
await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
await p.waitForSelector('[data-a=rezept], .karte, .held',{timeout:30000}).catch(()=>{});
await scharf(p); T('Startseite scharf = brauchbar ab hier');
await p.waitForTimeout(800);
await rollen(620, 2600); T('Start gerollt '+await p.evaluate(()=>window.__sc)); await p.waitForTimeout(800);
const k = p.locator(process.argv[5]||'[data-a=rezept]', {hasText:name}).first();
await k.scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
await k.click(); T('Karte angetippt'); await p.waitForTimeout(400); await scharf(p); await p.waitForTimeout(500); T('Detail scharf');
await rollen(+process.argv[6]||760, 3000); T('Detail gerollt '+await p.evaluate(()=>window.__sc)); await p.waitForTimeout(900);
T('Ende');
const v = p.video(); await c.close(); const pf = await v.path(); fs.copyFileSync(pf, D+'aufnahme.webm'); console.log(pf);
})();
