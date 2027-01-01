module.exports=async(p,L)=>{ const S=n=>p.screenshot({path:L.D+'/fa_'+n+'.png'}); const U='https://lausiklauskn-png.github.io/Meine-Familienakte/';
 const T=async(n,fn)=>{try{await fn(); await p.waitForTimeout(2500); await S(n); console.log('==',n,p.url(),'\n',await p.evaluate(()=>document.body.innerText.slice(0,700).replace(/\n+/g,' | ')));}catch(e){console.log('ERR',n,e.message.slice(0,200))} await p.goto(U,{waitUntil:'networkidle'}); await p.waitForTimeout(2500);};
 await p.waitForTimeout(2000);
 await T('personen',()=>p.click('button:has-text("Familie & Personen")'));
 await T('akte',()=>p.click('button:has-text("Akte")'));
 await T('kal',()=>p.click('button[aria-label*="Mein Kalender"],button[title*="Mein Kalender"]'));
 await T('haus',()=>p.click('button:has-text("Haus & Wohnung")'));
 await T('start',async()=>{});
};
