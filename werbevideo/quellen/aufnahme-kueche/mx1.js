const { start, dump, scharf } = require('./lib.js');
const fs=require('fs');
(async()=>{
const D=__dirname+'/mixarium/';
fs.rmSync(D+'profil',{recursive:true,force:true});
const { c, p } = await start(D+'profil');
await p.goto('https://lausiklauskn-png.github.io/Mein-Mixarium/neu/',{waitUntil:'networkidle',timeout:60000}).catch(e=>console.log(e.message));
await p.waitForTimeout(2500);
await p.locator('.erste-k',{hasText:'Beispiele behalten'}).click(); await p.waitForTimeout(1200);
console.log('fenster:', await p.evaluate(()=>[...document.querySelectorAll('body > *')].map(e=>e.id+'.'+e.className).join(' ; ')));
await dump(p,20);
await p.screenshot({path:D+'x1.png'});
await c.close();
})();
