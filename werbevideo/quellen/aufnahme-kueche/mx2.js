const { start, dump, scharf } = require('./lib.js');
(async()=>{
const D=__dirname+'/mixarium/';
const { c, p } = await start(D+'profil');
await p.goto('https://lausiklauskn-png.github.io/Mein-Mixarium/neu/',{waitUntil:'networkidle',timeout:60000}).catch(e=>console.log(e.message));
await p.waitForTimeout(2000); await scharf(p);
await p.screenshot({path:D+'x2-start.png'});
await p.locator('.fl-griff').click(); await p.waitForTimeout(700);
await p.screenshot({path:D+'x2-leiste.png'}); console.log('--- leiste');
console.log(await p.evaluate(()=>[...document.querySelectorAll('[role=menu] button, .fl-knoepfe button')].map(b=>[...b.attributes].filter(a=>a.name.startsWith('data-')).map(a=>a.name+'='+a.value).join(' ')+' | '+b.innerText).join('\n')));
await p.keyboard.press('Escape'); await p.waitForTimeout(300);
if (await p.locator('.fl-zu').count()) await p.locator('.fl-zu').click();
await p.locator('.karte',{hasText:'Bora Bora'}).first().click(); await p.waitForTimeout(1500); await scharf(p);
await p.screenshot({path:D+'x2-getraenk.png'}); console.log('--- getränk'); await dump(p,60);
console.log(await p.evaluate(()=>document.body.innerText.slice(0,1500)));
await c.close();
})();
