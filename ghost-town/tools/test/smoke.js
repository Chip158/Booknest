const {open}=require('./lib');(async()=>{const o=await open({dir:process.argv[2],hour:+(process.argv[3]||13)});const t=Date.now();
await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});console.log('hook at',Date.now()-t);
for(let i=0;i<4;i++){await o.p.waitForTimeout(6000);console.log(i,await o.p.evaluate(()=>({f:__mocha.gov?__mocha.gov().frames:null,mode:__mocha.G.mode,act:__mocha.G.act&&__mocha.G.act.doing,btn:[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>(b.id||b.textContent).slice(0,24)).slice(0,24)})));}
await o.p.screenshot({path:process.argv[4]||'/tmp/s.png',timeout:120000});console.log('errs',o.errs);await o.close()})().catch(e=>{console.error(e);process.exit(1)});
