const { start, dump, scharf } = require('./lib.js');
const fs=require('fs');
(async()=>{
const D=__dirname+'/mixarium/';
fs.rmSync(D+'profil2',{recursive:true,force:true});
const { c, p } = await start(D+'profil2');
const ruhe = async()=>{ await p.mouse.move(2,2); await p.evaluate(()=>document.activeElement?.blur()); await p.waitForTimeout(600); await scharf(p); };
const shot = async(n)=>{ await ruhe(); console.log(n, 'toast:', await p.evaluate(()=>[...document.querySelectorAll('[id*=toast],[class*=toast],[class*=meld]')].filter(e=>e.checkVisibility()&&e.innerText.trim()).map(e=>e.innerText).join('|'))); await p.screenshot({path:D+n}); };
await p.goto('https://lausiklauskn-png.github.io/Mein-Mixarium/neu/',{waitUntil:'networkidle',timeout:60000}).catch(e=>console.log(e.message));
await p.waitForTimeout(2500);
await p.locator('.erste-k',{hasText:'Beispiele behalten'}).click(); await p.waitForTimeout(4000);
await shot('01-start.png');
await p.locator('.karte',{hasText:'Bora Bora'}).first().click(); await p.waitForTimeout(1500);
await shot('02-getraenk.png');
// umrechnen: 4 Portionen, oz
await p.locator('[data-a=plus]').click(); await p.waitForTimeout(300); await p.locator('[data-a=plus]').click(); await p.waitForTimeout(300);
await p.locator('[data-e=ml]').click(); await p.waitForTimeout(600);
await p.evaluate(()=>scrollBy(0,330)); await p.waitForTimeout(600);
await shot('05-umrechnen.png');
await p.evaluate(()=>scrollTo(0,0));
await p.locator('[data-go=mix]').click(); await p.waitForTimeout(1500);
await shot('06-mixen.png'); await dump(p,30);
await c.close();
})();
