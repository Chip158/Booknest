// Track P budget: draw calls in view (base vs track P), shader programs after boot, bytes added to the save after 60 simulated days
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const dir=process.argv[2]||'/tmp/v19/trackP';
(async()=>{for(const d of ['/tmp/v19/base',dir]){const o=await open({dir:d,hour:20});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await p.waitForTimeout(14000);
  const r=await p.evaluate(async()=>{const M=__mocha,info=()=>{const g=M.gov&&M.gov();return g};const pr0=M.GOV&&M.GOV.r?null:null;
    const prog=()=>{try{return M.lf3?M.lf3().programs:null}catch(e){return null}};
    const S=M.S;S.born=Date.now()-61*864e5;const w=7*864e5;let s0=JSON.stringify(S).length;
    // 60 days, a week at a time, then shift the pages back
    for(let k=0;k<9;k++){S.trip=null;const before=new Set(S.diary);M.catchUpSim(7);S.trip=null;S.diary.filter(e=>!before.has(e)).forEach(e=>{e.t-=(8-k)*w})}S.diary.sort((a,b)=>b.t-a.t);
    if(M.f8){await M.f8.flush();await M.f8.load();await M.f13.run();M.f18.backfill();M.f6.show();M.f6.close();for(let i=0;i<20;i++)M.f8.star(i*3)}
    const keys=['f8q','f8s','chapters','f6'],by={};keys.forEach(k=>by[k]=S[k]?JSON.stringify(S[k]).length:0);by.doodles=JSON.stringify(S.diary.filter(e=>e.tag==='Doodle')).length;
    return{total:JSON.stringify(S).length,by,pages:M.f8?M.f8.all():S.diary.length}});
  await p.evaluate(()=>{document.querySelectorAll('#f6card,#b29dsp').forEach(e=>e.classList.add('hidden'));__mocha.shotMode('mocha-home')});await p.waitForTimeout(3000);
  const dr=[];for(const v of ['mocha-home','town-overview','lantern-square']){await p.evaluate(v=>__mocha.shotMode(v),v);await p.waitForTimeout(2500);dr.push(v+':'+await p.evaluate(()=>__mocha.drawCalls()))}const pg=await p.evaluate(()=>{try{return __mocha.programs().n}catch(e){return null}});
  console.log(d,JSON.stringify(r),JSON.stringify(dr),pg,'errs',o.errs.length);await o.close()}})().catch(e=>{console.error(e);process.exit(1)});
