const {open}=require('/tmp/claude-0/s/506499491324/scratchpad/h/lib');const fs=require('fs');(async()=>{const save=JSON.parse(fs.readFileSync(process.env.SV,'utf8'));const s0=save.state?JSON.parse(save.state):save;
const o=await open({dir:'/tmp/claude-0/s/506499491324/scratchpad/m7/test',hour:13,date:'2026-12-22',w:720,h:900,save:s0,touch:false});const ev=x=>o.p.evaluate(q=>{try{return window.__ev(q)}catch(e){return 'ERR '+e.message}},x);
await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await o.p.waitForTimeout(6000);
const code=fs.readFileSync(process.argv[2],'utf8');for(const c of code.split('\n//--\n')){const r=await ev(c);console.log(typeof r==='string'?r:JSON.stringify(r))}
console.log('errs',o.errs.slice(0,3));await o.close();process.exit(0)})().catch(e=>{console.error(e);process.exit(1)})
