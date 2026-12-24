// node mem.js DIR [secs=60] : JS heap after two forced GCs, secs after the town shows (save14, 13:00 Oct 20). used = V8 objects, backing = typed arrays
const {open}=require('/tmp/v21/tools/lib');const fs=require('fs');(async()=>{const [dir,secs]=process.argv.slice(2);const save=JSON.parse(fs.readFileSync('/tmp/v21/saves/save14.json','utf8'));
const o=await open({dir,hour:13,date:'2026-10-20',w:390,h:844,save,touch:false});await o.p.waitForFunction(()=>window.__ev&&window.__ev('typeof BOOT==="object"&&BOOT.shown||0')>0,null,{timeout:120000});await o.p.waitForTimeout(1e3*(secs||60));
const c=await o.p.context().newCDPSession(o.p);await c.send('HeapProfiler.enable');await c.send('HeapProfiler.collectGarbage');await o.p.waitForTimeout(800);await c.send('HeapProfiler.collectGarbage');const u=await c.send('Runtime.getHeapUsage');const M=v=>v==null?'-':(v/1048576).toFixed(1);
const pm=await o.p.evaluate(()=>performance.memory&&performance.memory.usedJSHeapSize);
console.log(dir.split('/').slice(-3).join('/'),'used',M(u.usedSize),'backing',M(u.backingStorageSize),'embedder',M(u.embedderHeapUsedSize),'performance.memory',M(pm));
if(process.env.EV)console.log(await o.p.evaluate(q=>{try{return JSON.stringify(window.__ev(q))}catch(e){return e.message}},process.env.EV));
if(process.env.SNAP){const w=fs.createWriteStream(process.env.SNAP);c.on('HeapProfiler.addHeapSnapshotChunk',m=>w.write(m.chunk));await c.send('HeapProfiler.takeHeapSnapshot',{reportProgress:false});await new Promise(r=>w.end(r))}
await o.close();process.exit(0)})().catch(e=>{console.error(e.message);process.exit(1)})
