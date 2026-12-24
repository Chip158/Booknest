const {open}=require('/tmp/v21/tools/lib');const fs=require('fs');(async()=>{const save=JSON.parse(fs.readFileSync(process.env.SV||'/tmp/v21/saves/save14.json','utf8'));
const o=await open({dir:process.argv[2],hour:13,date:'2026-10-20',w:390,h:844,save,touch:false});
await o.p.waitForFunction(()=>window.__ev,null,{timeout:120000,polling:20});
const r=await o.p.evaluate(()=>new Promise(res=>{const L=[];const t0=performance.now();const f=()=>{let s=0,n=0,inn=0;try{s=window.__ev('BOOT.shown||0');n=window.__ev('HMS.nestT||0');inn=window.__ev('IN.on?IN.pid:0')}catch(e){}L.push([Math.round(performance.now()-t0),s?1:0,n,inn]);if(L.length>400||(n&&s&&L.length>5))res(L);else setTimeout(f,25)};f()}));
const fs1=r.find(q=>q[1]),fn=r.find(q=>q[2]);console.log('first shown',JSON.stringify(fs1),'nest',JSON.stringify(fn),'last',JSON.stringify(r[r.length-1]));await o.close();process.exit(0)})()
