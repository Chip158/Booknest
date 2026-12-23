// INT19: build a simulated 60-day save (9 weeks of catch-up with pages shifted back, chapters, doodles, stars, some cabin jobs, keepsakes, Today) on base and on the merged build;
// write the merged one to /tmp/v19/save60.json; report bytes added by v19 and the account copy size (must stay under DOC_MAX = 240 KB, under the 256 KB cap)
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');const dir=process.argv[2]||'/tmp/v19/merged',out=process.argv[3]||'/tmp/v19/save60.json';
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{const res={};for(const d of ['/tmp/v19/base',dir]){const o=await open({dir:d,hour:12});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await p.waitForTimeout(12000);
  const r=await p.evaluate(async()=>{const M=__mocha,S=M.S;try{if(M.r16){M.r16.done();S.r16=1}}catch(e){}S.born=Date.now()-61*864e5;const w=7*864e5;
    for(let k=0;k<9;k++){S.trip=null;const before=new Set(S.diary);M.catchUpSim(7);S.trip=null;S.diary.filter(e=>!before.has(e)).forEach(e=>{e.t-=(8-k)*w})}S.diary.sort((a,b)=>b.t-a.t);
    if(M.f8){await M.f8.flush();await M.f8.load();await M.f13.run();M.f18.backfill();M.f6.show();M.f6.close();for(let i=0;i<20;i++)M.f8.star(i*3)}
    if(M.q11Done){S.you.coins=(S.you.coins|0)+400;for(const i of [0,1,3,4,5,9,12])M.q11Done(i);for(let i=0;i<24;i++){try{M.q5Open({text:'thank you for the help today! come by anytime. -Juniper',from:'juniper',t:Date.now()-i*864e5})}catch(e){}try{M.q5Close()}catch(e){}}
      try{const b=S.bonds.you||(M.bondAdd('you',.1),S.bonds.you);b.p=Math.max(b.p,420)}catch(e){}try{M.q10KeyGive('mail',Date.now()-5*864e5)}catch(e){}}
    try{M.save()}catch(e){}const by={};for(const k of ['f8q','f8s','chapters','f6','q19','r16'])by[k]=S[k]!=null?JSON.stringify(S[k]).length:0;
    return{total:JSON.stringify(S).length,by,diary:S.diary.length,acct:M.int19?M.int19.acct():null,S:M.int19?JSON.stringify(S):null}});
  if(r.S){fs.writeFileSync(out,r.S);delete r.S}res[d]=r;console.log(d,JSON.stringify(r),'errs',JSON.stringify(o.errs.slice(0,3)));await o.close()}
  const m=res[dir],b=res['/tmp/v19/base'];console.log('bytes added by v19 after 60 simulated days:',m.total-b.total,'(base',b.total,'merged',m.total,')');
  ok(m.acct&&m.acct.sent!=null&&m.acct.sent<=m.acct.max,'the account copy fits ('+(m.acct&&m.acct.sent)+' of '+(m.acct&&m.acct.max)+' bytes; raw '+(m.acct&&m.acct.raw)+')');ok(m.acct&&m.acct.raw<256*1024,'the whole 60-day save is under 256 KB even before shedding ('+(m.acct&&m.acct.raw)+')')})().catch(e=>{console.error(e);process.exit(1)});
