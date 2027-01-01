module.exports=async(p,L)=>{ const docs=require('./docs.js'); const ord=[2,5,...docs.keys()].filter((v,i,a)=>a.indexOf(v)===i);
 const from=+process.env.FROM||0, to=+process.env.TO||99;
 for(const i of ord.slice(from,to)){ const d=docs[i];
  await p.setInputFiles('#echt-datei', L.D+'/muster/'+d.datei);
  const f=p.locator('form[data-form="echt"]'); await f.waitFor({timeout:8000});
  await f.locator('[name=titel]').fill(d.titel); await f.locator('[name=bereich]').fill(d.bereich); await f.locator('[name=datum]').fill(d.datum);
  for(const w of d.wer){ const cb=f.locator('label.wahlchip',{hasText:w}).locator('input'); if(await cb.count()) await cb.first().check(); else await f.locator('[name=zp_neu]').fill(w); }
  if(process.env.SHOT && i===ord[from]) await p.screenshot({path:L.D+'/x_form.png'});
  await f.locator('button[type=submit]').click();
  await f.waitFor({state:'detached',timeout:60000});
  await p.waitForTimeout(1200);
  console.log('ok',d.titel, '|', await p.evaluate(()=>{const t=document.querySelector('.toast,#toast');return t?t.innerText:''}));
 } };
