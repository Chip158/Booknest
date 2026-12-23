// node run.js DIR hour date save|- w h script.js [out.png] : boots, waits, runs each step of script (array of [code, waitMs, shot?]) through __ev
const {open}=require('/tmp/r4/tools/lib');const fs=require('fs');
(async()=>{const [dir,h,date,sv,w,hh,sc,out]=process.argv.slice(2);let save=null;if(sv!=='-'){save=JSON.parse(fs.readFileSync(sv,'utf8'));if(save.state)save=JSON.parse(save.state);if(save.r16===0)save.r16=1}
const steps=require(require('path').resolve(sc));const o=await open({dir,hour:+h,date,w:+w,h:+hh,dsf:+(process.env.DSF||1),save,touch:+w<900});
const kill=setTimeout(()=>{console.log('TIMEOUT');o.close().then(()=>process.exit(2))},+(process.env.TMO||420000));
try{await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await o.p.waitForTimeout(+(process.env.BOOT||12000));
await o.p.evaluate(()=>{document.querySelectorAll('button').forEach(b=>{if(/^(Into town|×|✕)$/.test(b.textContent.trim())&&b.offsetParent)b.click()})});
let n=0,snap=0;for(const st of steps){if(steps.after&&snap<3){const g=await o.p.evaluate(()=>window._m||0);if(g&&performance.now){}if(g){const el=await o.p.evaluate(()=>performance.now()-window._m);if(el>8000+snap*5000){const r=await o.p.evaluate(x=>window.__ev(x),steps.after[0]);console.log('>',r);await o.p.screenshot({path:(process.env.OUT||'/tmp/x')+'-'+(++snap)+'.png'});console.log('shot',snap)}}}const [code,wait,shot]=Array.isArray(st)?st:[st,0,0];if(code){const r=await o.p.evaluate(x=>{try{const v=window.__ev(x);return typeof v==='string'?v:JSON.stringify(v)}catch(e){return 'ERR '+e.message+' '+(e.stack||'').split('\n')[1]}},code);console.log('>',String(r).slice(0,+(process.env.CUT||1500)))}
if(wait)await o.p.waitForTimeout(wait);if(shot){await o.p.screenshot({path:shot,timeout:120000});console.log('shot',shot)}}
if(out)await o.p.screenshot({path:out,timeout:120000});console.log('errs',JSON.stringify(o.errs.slice(0,8)))}catch(e){console.log('FAIL',e.message.slice(0,300),JSON.stringify(o.errs.slice(0,5)))}
clearTimeout(kill);await o.close();process.exit(0)})();
