const { start, dump, scharf } = require('./lib.js');
(async()=>{
const D=__dirname+'/mixarium/';
const { c, p } = await start(D+'profil2');
const shot = async(n)=>{ await p.mouse.move(2,2); await p.evaluate(()=>document.activeElement?.blur()); await p.waitForTimeout(600); await scharf(p); await p.screenshot({path:D+n}); };
await p.goto('https://lausiklauskn-png.github.io/Mein-Mixarium/neu/',{waitUntil:'networkidle',timeout:60000}).catch(e=>console.log(e.message));
await p.waitForTimeout(2500);
console.log(await p.evaluate(()=>document.body.innerText.slice(0,200)));
await shot('01-start.png');
await p.locator('[data-kat=mock]').click(); await p.waitForTimeout(1200);
await shot('03-kategorie-mocktails.png');
await p.locator('[data-kat=all]').click(); await p.waitForTimeout(600);
await p.locator('#suche').fill('ingwer'); await p.waitForTimeout(1500);
await shot('04-suche.png'); console.log(await p.evaluate(()=>document.querySelector('main,#app').innerText.slice(0,400)));
await p.locator('#suche').fill(''); await p.waitForTimeout(800);
await c.close();
})();
