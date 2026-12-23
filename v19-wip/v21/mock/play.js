// phone pictures: play.js HOUR DATE OUT step... step = name|js|wait
const {open}=require('/tmp/claude-0/s/506499491324/scratchpad/h/lib');const fs=require('fs');(async()=>{const [h,date,out,...L]=process.argv.slice(2);const save=JSON.parse(fs.readFileSync(process.env.SV,'utf8'));const s0=save.state?JSON.parse(save.state):save;
const o=await open({dir:'/tmp/claude-0/s/506499491324/scratchpad/m7/test',hour:+h,date,w:390,h:844,dsf:+process.env.DSF||1.5,save:s0});const ev=x=>o.p.evaluate(q=>{try{return window.__ev(q)}catch(e){return 'ERR '+e.message}},x);
await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await o.p.waitForTimeout(5000);await ev("F6.on&&f6Close();F6.pend=0;panelOpen(false);setCamMode('walk')");
for(const q of L){const [n,js,w]=q.split('|');console.log(n,JSON.stringify(await ev(js)));await o.p.waitForTimeout(+w||3000);await o.p.screenshot({path:`${out}-${n}.png`,timeout:120000})}
console.log('errs',o.errs.length,o.errs[0]||'');await o.close();process.exit(0)})().catch(e=>{console.error(e);process.exit(1)})
