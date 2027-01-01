const {start,D}=require('./lib.js');
(async()=>{const {b,p}=await start();
await p.goto('https://lausiklauskn-png.github.io/Private-Akte/',{waitUntil:'networkidle'});
await p.waitForTimeout(2500);
await p.screenshot({path:D+'/x1.png'});
console.log(await p.evaluate(()=>document.body.innerText.slice(0,3000)));
console.log(await p.evaluate(()=>[...document.querySelectorAll('[data-a]')].filter(e=>e.checkVisibility()).map(e=>e.dataset.a+'|'+(e.innerText||e.title||e.getAttribute('aria-label')||'').slice(0,40).replace(/\n/g,' ')).join('\n')));
await b.close();})();
