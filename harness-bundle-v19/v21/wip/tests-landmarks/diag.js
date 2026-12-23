// node diag.js DIR [hour] [date]: boots, prints errors and boot time
const {open}=require('/tmp/v21/tools/lib');(async()=>{const o=await open({dir:process.argv[2],hour:+(process.argv[3]||13),date:process.argv[4]||'2026-10-20'});const t=Date.now();
try{await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:90000});console.log('hook',Date.now()-t,await o.p.evaluate(()=>window.__ev('JSON.stringify({ms:BOOT.ms,gl:LM.gl,pl:LM.pl,prog:renderer.info.programs.length,lt:LM.ms})')))}catch(e){console.log('TIMEOUT',e.message.slice(0,80))}
console.log('errs',o.errs.slice(0,6));await o.close();process.exit(0)})()
