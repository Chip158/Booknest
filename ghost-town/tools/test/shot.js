// node shot.js <dir> <out> <hour> <w> <h> <js expr>
const {open}=require('./lib');(async()=>{const [,,dir,out,hour,w,h,js,wait]=process.argv;const o=await open({dir,hour:+hour,w:+w,h:+h,touch:+w<700});
await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await o.p.waitForTimeout(6000);
if(js){const r=await o.p.evaluate(js).catch(e=>'ERR '+e.message);console.log(out,JSON.stringify(r)||'')}
await o.p.waitForTimeout(+(wait||6000));await o.p.screenshot({path:out,timeout:120000});console.log(out,'errs',o.errs.length,o.errs.slice(0,3));await o.close()})().catch(e=>{console.error(process.argv[3],e.message);process.exit(1)});
