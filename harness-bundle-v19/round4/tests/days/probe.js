// node probe.js <srcdir> "<js run inside the closure after setup>"  (fake clock Dec 3 11:00, 8-day save if given as 3rd arg)
const {mksim,open,SETUP}=require('./simlib');const fs=require('fs');
(async()=>{const sim=mksim(process.argv[2],'/tmp/r4/d/runs/probe-page');const t0=new Date((process.argv[5]||'2026-12-03T11:00:00')+'-08:00').getTime();
 const o=await open({dir:sim,t0,save:process.argv[4]?fs.readFileSync(process.argv[4],'utf8'):null});await o.p.waitForTimeout(6000);await o.p.evaluate(s=>__ev(s),SETUP);
 const r=await o.p.evaluate(js=>{try{return __ev(js)}catch(e){return 'ERR '+e.message+' '+e.stack}},process.argv[3]);console.log(typeof r==='string'?r:JSON.stringify(r,null,1));console.log('errs',o.errs.slice(0,5));await o.close();process.exit(0)})();
