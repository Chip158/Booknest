// node cpu3.js DIR DATE HOUR sv thr OUT [until: shown|built|N seconds after shown] : sampled profile, phone-like
const L=require('./plib'),fs=require('fs');(async()=>{const [dir,date,h,sv,thr,out,till='shown']=process.argv.slice(2);
const o=await L.open({dir,date,hour:+h,thr:+thr||1,nogpu:2,khr:1,save:L.sv(sv),until:'commit',pre:async c=>{await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{interval:500});await c.send('Profiler.start')}});
const t0=Date.now();let sh=0;while(Date.now()-t0<90000){const s=await o.p.evaluate(()=>{try{return window.__ev?window.__ev('BOOT.shown?(LM.built?2:1):0'):0}catch(e){return 0}}).catch(()=>0);if(s&&!sh)sh=Date.now();if(till==='shown'&&s||till==='built'&&s>1||+till&&sh&&Date.now()-sh>1000*till)break;await o.p.waitForTimeout(60)}
const pr=(await o.cdp.send('Profiler.stop')).profile;fs.writeFileSync(out,JSON.stringify(pr));const e=JSON.parse(await o.ev("({t0:BOOT.t0,ms:BOOT.ms,shown:BOOT.shown,now:performance.now()})"));
// the profile clock: performance.now() of the last sample is about e.now
const T0=e.now-(pr.endTime-pr.startTime)/1000;console.log(JSON.stringify({done:Math.round(e.t0+e.ms-T0),shown:Math.round(e.t0+e.shown-T0),end:Math.round(e.now-T0)}));await o.close();process.exit(0)})().catch(e=>{console.log('FAIL',e.message.slice(0,300));process.exit(1)});
