// node run.js <stepfile> [shot]
const L=require('./lib.js');
(async()=>{const {c,p}=await L.start(process.env.PROF||'prof');
try{ if(!process.env.NOGOTO){await p.goto(process.env.U||L.URL,{waitUntil:'networkidle'}); await p.waitForTimeout(2000);}
 await require('./'+process.argv[2])(p,L);
 await p.waitForTimeout(800);
 if(process.argv[3]) await p.screenshot({path:L.D+'/'+process.argv[3]});
 if(!process.env.QUIET) await L.dump(p, +process.env.N||2500);
}catch(e){console.log('ERR',e.message.slice(0,600)); await p.screenshot({path:L.D+'/err.png'});}
await c.close();})();
