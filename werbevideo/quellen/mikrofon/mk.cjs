const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:794,height:1123}});await p.goto('file://'+__dirname+'/prospekt.html');await p.pdf({path:__dirname+'/muster-prospekt.pdf',format:'A4',printBackground:true});await p.screenshot({path:__dirname+'/muster-prospekt.png'});await b.close();})();
