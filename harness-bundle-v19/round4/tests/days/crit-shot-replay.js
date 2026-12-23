// node shot-replay.js <dir> <save.json> <fromISO> <toISO> <outprefix> : the replay of the missed hours over a window that holds a story beat (started with __mocha.lapse, the game's own debug call),
// one picture every 0.8 s at 390x844, with the stop the light is at; prints the stops
const {open}=require('/tmp/r4/tools/lib.js');const fs=require('fs');
const [dir,sv,f0,t0,out]=process.argv.slice(2);const save=JSON.parse(fs.readFileSync(sv,'utf8'));const last=Math.max(...save.diary.map(e=>+e.t));const d=new Date(last+40*6e4);
const iso=d.toLocaleString('sv-SE',{timeZone:'America/Los_Angeles'});
(async()=>{const o=await open({dir,hour:+iso.slice(11,13)+(+iso.slice(14,16))/60,date:iso.slice(0,10),save});try{await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.lapse,null,{timeout:180000});await o.p.waitForTimeout(14000);for(let k=0;k<3;k++){try{await o.p.keyboard.press('Escape')}catch(e){}try{await o.p.evaluate(()=>{for(const b of document.querySelectorAll('button,[role=button],.x,.close'))if(/^\s*[×✕x]\s*$/i.test(b.textContent||'')&&b.offsetParent)b.click()})}catch(e){}await o.p.waitForTimeout(700)}
  const from=new Date(f0+'-08:00').getTime(),to=new Date(t0+'-08:00').getTime();
  const info=await o.p.evaluate(([from,to])=>__mocha.lapse({from,to,dur:9}),[from,to]);console.log('stops',JSON.stringify(info.st));
  for(let i=0;i<16;i++){await o.p.waitForTimeout(800);const s=await o.p.evaluate(()=>{const L=__mocha.lapse();return{on:L.on,s:L.s,hour:L.hour,cap:(document.querySelector('#wdcap')||{}).textContent||''}});console.log(i,JSON.stringify(s));await o.p.screenshot({path:out+'-'+String(i).padStart(2,'0')+'.png'});if(!s.on&&i>2)break}
  console.log('errs',o.errs.slice(0,3))}finally{await o.close()}})().catch(e=>{console.error(e);process.exit(1)});
