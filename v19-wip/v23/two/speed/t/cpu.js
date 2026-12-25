// node cpu.js DIR DATE HOUR sv OUT : sampled profile from opening the page until the first picture (BOOT gone), saved + summary
const L=require('./lib2');const fs=require('fs');
(async()=>{const [dir,date,h,sv='save14',out,till='first']=process.argv.slice(2);
const o=await L.open({dir,date,hour:+h,save:L.sv(sv),pre:async(p,c)=>{await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{interval:1000});await c.send('Profiler.start')}});
let R={};for(let i=0;i<600;i++){const r=await o.ev("JSON.stringify([+(performance.now()/1000).toFixed(2),!BOOT.el?1:0,LM.built?1:0,Math.round(BOOT.t0),BOOT.ms,Math.round(BOOT.shown||0)])");let a;try{a=JSON.parse(r)}catch(e){await o.p.waitForTimeout(100);continue}if(a[1]&&!R.first)R={first:a[0],t0:a[3],ms:a[4],shown:a[5]};if(till==='first'&&a[1])break;if(a[2]&&a[1]){R.built=a[0];break}await o.p.waitForTimeout(100)}
const pr=(await o.cdp.send('Profiler.stop')).profile;fs.writeFileSync(out,JSON.stringify(pr));console.log(dir,date,JSON.stringify(R));await o.close();process.exit(0)})().catch(e=>{console.log('FAIL',e.message.slice(0,300));process.exit(1)});
