const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});const p=await c.newPage();
for(const app of ['nb','rz']) for(const lage of ['knopf','hoert','antwort']){await p.goto('file://'+__dirname+'/nachbau.html?app='+app+'&lage='+lage);await p.waitForTimeout(300);await p.screenshot({path:`${__dirname}/NACHBAU-${app}-${lage}.png`});}
await b.close();})();
