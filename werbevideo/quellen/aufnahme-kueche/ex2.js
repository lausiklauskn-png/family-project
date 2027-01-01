const { start, dump, scharf } = require('./lib.js');
(async()=>{
const { c, p } = await start(__dirname+'/rezeptbuch/profil');
const D=__dirname+'/rezeptbuch/';
await p.goto('https://lausiklauskn-png.github.io/Mein-Rezeptbuch/neu/',{waitUntil:'networkidle',timeout:60000}).catch(e=>console.log(e.message));
await p.waitForTimeout(2000);
const w = p.locator('[data-a=erste-weg]'); console.log('erste-weg', await w.count());
if (await w.count()) { await w.click(); await p.waitForTimeout(800); }
await dump(p,12);
await scharf(p);
await p.screenshot({path:D+'x2-start.png'});
await p.locator('[data-a=rezept]', {hasText:'Linsen-Curry'}).first().click();
await p.waitForTimeout(1500); await scharf(p);
await p.screenshot({path:D+'x2-rezept.png'});
console.log('--- rezept'); await dump(p,80);
console.log(await p.evaluate(()=>document.querySelector('#main').innerText.slice(0,1500)));
await c.close();
})();
