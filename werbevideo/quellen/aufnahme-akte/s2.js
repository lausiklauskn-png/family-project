module.exports=async(p)=>{ await p.click('[data-a="ak"]:has-text("Unterlagen")'); await p.waitForTimeout(1500); };
