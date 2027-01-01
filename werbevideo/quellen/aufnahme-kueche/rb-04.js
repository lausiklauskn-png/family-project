const { start, scharf } = require('./lib.js');
(async()=>{
const D=__dirname+'/rezeptbuch/';
const { c, p } = await start(D+'profil2');
await p.goto('https://lausiklauskn-png.github.io/Mein-Rezeptbuch/neu/',{waitUntil:'networkidle',timeout:60000}).catch(e=>console.log(e.message));
await p.waitForTimeout(2000);
console.log('erste?', await p.locator('[data-a=erste-weg]').count());
await p.locator('[data-a=leiste-auf]').click(); await p.waitForTimeout(500); await p.locator(`[data-a=geh][data-zu=einkauf]`).click(); await p.waitForTimeout(2500);
await p.mouse.move(2,2); await scharf(p); await p.waitForTimeout(1500);
await p.screenshot({path:D+'04-einkaufszettel.png'});
await c.close();
})();
