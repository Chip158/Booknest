// node unit.js <dir> : deterministic check of the same-sound guard with a stubbed clock, plus shader programs at boot and after 10 s
const {open}=require('/tmp/r4/tools/lib.js');const fs=require('fs');const dir=process.argv[2];const SV=JSON.parse(fs.readFileSync('/tmp/r4/saves/save14.json','utf8'));
(async()=>{const o=await open({dir,hour:13,date:'2026-12-22',save:SV});const T=setTimeout(()=>{console.error('timeout');process.exit(2)},300000);const R={};try{
  await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});const ev=s=>o.p.evaluate(x=>__ev(x),s);R.prog0=await ev('renderer.info.programs.length');
  await o.p.waitForTimeout(10000);R.prog10=await ev('renderer.info.programs.length');await o.p.touchscreen.tap(30,600);await o.p.waitForTimeout(1500);
  R.u=await ev(`(()=>{const pn=performance.now.bind(performance);let F=0;performance.now=()=>F;const run=(seq)=>{AUD.stk={};AUD.rl={};const out=[];for(const [ms,name,o] of seq){F=1e6+ms;out.push(audShot(name,o?Object.assign({},o):{})?1:0)}F=0;return out.join('')};audLis();const X=AP.x,Z=AP.z,P=(dx,dz)=>({x:X+dx,z:Z+dz,noOcc:1});
   const r={sweep4tinks_160ms:run([[0,'tink'],[160,'tink'],[320,'tink'],[480,'tink']]),
    mail_twice_same_tick:run([[0,'mail'],[0,'mail']]),mail_100ms:run([[0,'mail'],[100,'mail']]),
    knock_knock_300ms:run([[0,'knock',P(2,0)],[300,'knock',P(2,0)]]),
    creak_6doors_150ms:run([0,1,2,3,4,5].map(i=>[i*150,'creak',P(3*Math.cos(i),3*Math.sin(i))])),
    bell_far_then_near:run([[0,'bell',P(9,0)],[60,'bell',P(1,0)]]),bell_near_then_far:run([[0,'bell',P(1,0)],[60,'bell',P(9,0)]]),
    gift_ui_twice_200ms:run([[0,'gift'],[200,'gift']]),chime_tree_cascade:run([0,1,2,3].map(i=>[i*320,'chime',Object.assign({n:i},P(4,0))]))};
   performance.now=pn;return r})()`);
  R.errs=o.errs.slice(0,8);console.log(JSON.stringify(R))}finally{clearTimeout(T);await o.close()}})().catch(e=>{console.error(e);process.exit(1)});
