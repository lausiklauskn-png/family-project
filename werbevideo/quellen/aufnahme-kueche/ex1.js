const { start, dump, scharf } = require('./lib.js');
(async()=>{
const { c, p } = await start(__dirname+'/rezeptbuch/profil');
await p.goto('https://lausiklauskn-png.github.io/Mein-Rezeptbuch/neu/',{waitUntil:'networkidle',timeout:60000}).catch(e=>console.log(e.message));
await p.waitForTimeout(2500);
const g = p.locator('.erste-k', {hasText:'Geschenk behalten'});
if (await g.count()) { await g.first().click(); await p.waitForTimeout(1500); }
await p.screenshot({path:__dirname+'/rezeptbuch/x1.png'});
console.log('--- nach Geschenk'); await dump(p, 25);
console.log(await p.evaluate(()=>[...document.images].slice(0,8).map(i=>i.className+' '+i.src.slice(-60)+' '+i.naturalWidth+' '+getComputedStyle(i).filter).join('\n')));
console.log(await p.evaluate(()=>document.querySelector('.held')?.outerHTML.slice(0,800)));
await c.close();
})();
