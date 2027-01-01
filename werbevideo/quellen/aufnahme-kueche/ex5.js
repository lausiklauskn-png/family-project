const { start, dump, scharf } = require('./lib.js');
(async()=>{
const D=__dirname+'/rezeptbuch/';
const { c, p } = await start(D+'profil2');
await p.goto('https://lausiklauskn-png.github.io/Mein-Rezeptbuch/neu/',{waitUntil:'networkidle',timeout:60000}).catch(e=>console.log(e.message));
await p.waitForTimeout(2500);
console.log(await p.evaluate(()=>document.querySelector('#fensterort').innerText));
if(!(await p.locator('#fensterort .fenster').count())){ await p.locator('[data-a=erste-behalten]').click(); await p.waitForTimeout(1500);console.log(await p.evaluate(()=>document.querySelector('#fensterort').innerText));}
await p.screenshot({path:D+'x5.png'});
console.log(await p.evaluate(()=>[...document.querySelectorAll('#fensterort button')].map(b=>[...b.attributes].map(a=>a.name+'='+a.value).join(' ')+' | '+b.innerText).join('\n')));
await c.close();
})();
