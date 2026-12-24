// node progs.js DIR : shader programs across seasons, night, rain, rooms; says if any compile while walking
const {open}=require('/tmp/v21/tools/lib');const fs=require('fs');(async()=>{const dir=process.argv[2];const save=JSON.parse(fs.readFileSync('/tmp/v21/saves/save14.json','utf8'));
for(const [date,hour] of [['2026-10-20',13],['2026-10-20',20],['2026-10-20',22],['2026-12-22',13],['2026-12-22',17],['2027-04-20',13]]){
const o=await open({dir,hour,date,w:390,h:844,save,touch:false});const p=o.p;const ev=x=>p.evaluate(q=>{try{return window.__ev(q)}catch(e){return 'ERR '+e.message}},x);
try{await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.inside,null,{timeout:120000});await p.waitForFunction(()=>window.__ev('BOOT.shown||0')>0,null,{timeout:90000});await p.waitForTimeout(2500);
await ev("try{F6.on&&f6Close();F6.pend=0}catch(e){}try{panelOpen(false)}catch(e){}setCamMode('walk')");const P=[];const pr=async k=>P.push(k+':'+await ev('renderer.info.programs.length'));await pr('boot');
for(const [n,x,z,y] of [['door',40,56,0],['side',52,58,.6],['pink',18,61.5,3.14],['wend',14,54,0],['willa',116.5,59,-1.2],['blue',80,54.5,0]]){await ev(`(()=>{YOU.x=${x};YOU.z=${z};YOU.yaw=${y}+Math.PI;const M=window.__mocha;M.you(${x},${z});M.cam({yaw:${y},tx:${x},tz:${z},pitch:.18,dist:8});M.cam.tick&&M.cam.tick(80,.05);return 1})()`);await p.waitForTimeout(1500);await pr(n)}
for(const pid of ['home','neighbor']){await p.evaluate(pid=>{const M=__mocha;try{if(M.inside().on)M.inside.exit({fade:false})}catch(e){}M.inside.enter(pid,{fade:false});M.inside.tick(30,.05)},pid);await p.waitForTimeout(2500);await pr(pid)}
await p.evaluate(()=>{try{__mocha.inside.exit({fade:false})}catch(e){}});await p.waitForTimeout(2000);await pr('out');
console.log(date,hour,'wet',await ev('+(WEATHER.wet||0).toFixed(2)'),P.join(' '),'errs',o.errs.length,o.errs.slice(0,2).map(e=>e.slice(0,160)))}catch(e){console.log('FAIL',e.message.slice(0,200))}await o.close()}process.exit(0)})()
