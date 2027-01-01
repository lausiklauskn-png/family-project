const { chromium } = require('playwright');
const docs = require('./docs.js');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const d of docs){ await p.setContent(`<html><body style="font-family:sans-serif;padding:40px"><div style="color:#b00;font-size:28px;border:3px solid #b00;display:inline-block;padding:4px 14px;transform:rotate(-4deg)">MUSTER</div><h1>${d.titel}</h1><p style="font-size:15px;line-height:1.6">${d.text}</p><p style="color:#777">Erfundenes Musterdokument. Alle Namen, Nummern und Beträge sind frei erfunden.</p></body></html>`);
 await p.pdf({path:__dirname+'/muster/'+d.datei, format:'A4'}); }
await b.close();})();
