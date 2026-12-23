const {open}=require('/tmp/r4/tools/lib.js');const fs=require('fs');
const [dir,hour,date,code]=process.argv.slice(2);
(async()=>{const o=await open({dir,hour:+hour,date:date||'2026-12-19',save:JSON.parse(fs.readFileSync('/tmp/r4/saves/save14.json','utf8'))});try{await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await o.p.waitForTimeout(4000);
  await o.p.touchscreen.tap(195,300);await o.p.waitForTimeout(1500);
  const r=await o.p.evaluate(c=>__ev(c),code);console.log(JSON.stringify(r,null,0).slice(0,6000));console.log('errs',o.errs.slice(0,5))}finally{await o.close()}})().catch(e=>{console.error(e);process.exit(1)});
