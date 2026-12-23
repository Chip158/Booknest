// node drive.js <file> <hour> <script.js> [w h] [save:fresh|60|14|18] ; script.js exports async (p,T)=>{} ; T.enter(pid), T.shot(path), T.ev(js)
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');
const [,,file,hour,sc,w,h,sv]=process.argv;
(async()=>{let save=null;if(sv&&sv!=='fresh'){const f={'60':'/tmp/r3/save60.json','14':'/tmp/r3/save14.json','18':'/tmp/r3/save-v18.json'}[sv];save=JSON.parse(fs.readFileSync(f,'utf8'));const pnow=Date.parse('2026-12-22T'+String(Math.floor(+hour)).padStart(2,'0')+':00:00-08:00');save.lastSeen=pnow-2*36e5;if(save.presence)save.presence.l=pnow-2*36e5}
const o=await open({dir:'/tmp/r3/b',q:file,hour:+hour,w:+w||390,h:+h||844,save});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.inside,null,{timeout:180000});await p.waitForTimeout(12000);
await p.evaluate(()=>{const M=__mocha;try{if(M.r16){M.r16.done();M.S.r16=1}}catch(e){}try{M.f6&&M.f6.close()}catch(e){}try{M.prewarmNow()}catch(e){}const st=document.createElement('style');st.textContent='body *{visibility:hidden!important}canvas,#rsVig{visibility:visible!important}';document.head.appendChild(st)});
const T={p,o,
 enter:async(pid,wait)=>{const r=await p.evaluate(pid=>{const M=__mocha;try{if(M.inside().on)M.inside.exit({fade:false})}catch(e){}const r=M.inside.enter(pid,{fade:false});M.inside.tick(30,.05);return{on:M.inside().on,pid:M.inside().pid}},pid);await p.waitForTimeout(wait||3500);return r},
 shot:async f=>p.screenshot({path:f}),ev:async js=>p.evaluate(js),wait:ms=>p.waitForTimeout(ms)};
try{await require(require('path').resolve(sc))(p,T)}catch(e){console.log('SCRIPT ERR',e.message)}
console.log('errs',JSON.stringify(o.errs.slice(0,8)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
