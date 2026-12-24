// node ev.js DIR hour date 'js'... (SV=save or new.json) : boots and prints what the snippets return
const {open}=require('/tmp/v21/tools/lib');const fs=require('fs');(async()=>{const sv=JSON.parse(fs.readFileSync(process.env.SV||'/tmp/v21/saves/save14.json','utf8'));const s0=sv&&sv.state?JSON.parse(sv.state):sv;
const o=await open({dir:process.argv[2],hour:+process.argv[3],date:process.argv[4],w:390,h:844,save:s0,touch:false});const kill=setTimeout(()=>{console.log('TIMEOUT');process.exit(2)},240000);
const ev=x=>o.p.evaluate(q=>{try{const r=window.__ev(q);return typeof r==='string'?r:JSON.stringify(r)}catch(e){return 'ERR '+e.message}},x);
await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await o.p.waitForFunction(()=>window.__ev('BOOT.shown||0')>0,null,{timeout:90000});await o.p.waitForTimeout(2500);
for(const q of process.argv.slice(5)){if(q.startsWith('wait:')){await o.p.waitForTimeout(+q.slice(5));continue}console.log(await ev(q))}
console.log('errs',o.errs.length,JSON.stringify(o.errs.slice(0,4)).slice(0,800));clearTimeout(kill);await o.close();process.exit(0)})()
