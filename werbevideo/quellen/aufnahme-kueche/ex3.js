const { start, dump, scharf } = require('./lib.js');
(async()=>{
const { c, p } = await start(__dirname+'/rezeptbuch/profil');
const D=__dirname+'/rezeptbuch/';
await p.goto('https://lausiklauskn-png.github.io/Mein-Rezeptbuch/neu/',{waitUntil:'networkidle',timeout:60000}).catch(e=>console.log(e.message));
await p.waitForTimeout(2000);
await p.locator('[data-a=rezept]', {hasText:'Linsen-Curry'}).first().click();
await p.waitForTimeout(1500);
await p.locator('[data-a=auf-liste]').click(); await p.waitForTimeout(1500);
await p.screenshot({path:D+'x3-aufliste.png'}); console.log('--- auf-liste'); await dump(p,60);
console.log(await p.evaluate(()=>document.querySelector('#fensterort').innerText.slice(0,800)));
await c.close();
})();
