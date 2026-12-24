// node heap.js DIR... : JS heap after a forced GC (CDP), 13:00 Oct 20, save14, 6 s after the town shows
const {open}=require('/tmp/v21/tools/lib');const fs=require('fs');(async()=>{const save=JSON.parse(fs.readFileSync('/tmp/v21/saves/save14.json','utf8'));
for(const dir of process.argv.slice(2)){const o=await open({dir,hour:13,date:'2026-10-20',w:390,h:844,save,touch:false});const p=o.p;
await p.waitForFunction(()=>window.__ev&&window.__ev('BOOT.shown||0')>0,null,{timeout:150000});await p.waitForTimeout(6000);
const c=await p.context().newCDPSession(p);for(let i=0;i<3;i++){await c.send('HeapProfiler.collectGarbage');await p.waitForTimeout(500)}const h=await c.send('Runtime.getHeapUsage');
const hm=await p.evaluate(()=>window.__ev("(()=>{let v=0,n=0;const seen=new Set();for(const g of [HMS.shell,...(HMS.shellLR||[]),...(HMS.shellW||[]),HMS.yardG,HMS.backG,HMS.leafG].filter(Boolean))g.traverse(o=>{if(o.isMesh&&!seen.has(o.geometry)){seen.add(o.geometry);for(const k in o.geometry.attributes){const a=o.geometry.attributes[k].array;if(a)v+=a.byteLength}if(o.geometry.index)v+=o.geometry.index.array.byteLength;n++}});return JSON.stringify({ownGeoMB:+(v/1048576).toFixed(2),meshes:n})})()")).catch(()=>'-');
console.log(dir,'used MB',(h.usedSize/1048576).toFixed(1),'total MB',(h.totalSize/1048576).toFixed(1),hm);await o.close()}process.exit(0)})()
