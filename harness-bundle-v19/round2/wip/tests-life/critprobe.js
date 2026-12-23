// critic probe: node critprobe.js <file> <hour> <outdir> <tag> [rooms]
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');
const [,,file,hour,out,tag,rl]=process.argv;const rooms=(rl||'home,records,bookstore,cafe,grocery').split(',');
(async()=>{const o=await open({dir:'/tmp/r2/life',q:file,hour:+hour,w:390,h:844});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.inside,null,{timeout:180000});await p.waitForTimeout(12000);
await p.evaluate(()=>{const M=__mocha;try{if(M.r16){M.r16.done();M.S.r16=1}}catch(e){}try{M.f6&&M.f6.close()}catch(e){}const st=document.createElement('style');st.textContent='body *{visibility:hidden!important}canvas,#rsVig{visibility:visible!important}';document.head.appendChild(st)});
for(const r of rooms){const res=await p.evaluate(pid=>{const M=__mocha;try{if(M.inside().on)M.inside.exit({fade:false})}catch(e){}M.inside.enter(pid,{fade:false});M.inside.tick(30,.05);return 1},r);
 await p.waitForTimeout(3000);const d=await p.evaluate(pid=>{const M=__mocha,P=M.byId[pid];const l=M.life3?M.life3():{};return{dc:M.drawCalls(),walls:M.inside().walls,pend:(P.pend||[]).map(q=>[q.x,q.y,q.z]),halo:l.halo,disc:l.disc,err:l.err,prog:M.programs().n}},r);
 console.log(r,JSON.stringify(d));await p.screenshot({path:`${out}/${tag}-${r}.png`});
 // yaw drag both ways: halo state
 for(const off of [-.6,.6]){const h=await p.evaluate(off=>{const M=__mocha;const y0=M.cam().yaw;M.cam({yaw:y0+off});M.inside.tick(3,.02);const l=M.life3();const r={walls:M.inside().walls,halo:l.halo};return r},off);console.log('  yaw',off,JSON.stringify(h));await p.screenshot({path:`${out}/${tag}-${r}-y${off}.png`});await p.evaluate(off=>{const M=__mocha;M.cam({yaw:M.cam().yaw-off});M.inside.tick(3,.02)},off)}}
await p.evaluate(()=>{const M=__mocha;M.inside.exit({fade:false})});await p.waitForTimeout(800);console.log('out',JSON.stringify(await p.evaluate(()=>{const l=__mocha.life3();return{disc:l.disc,halo:l.halo}})));
console.log('errs',JSON.stringify(o.errs.slice(0,6)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
