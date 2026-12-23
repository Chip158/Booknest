// builds /tmp/r2/feel/save14.json: a two-week save made inside the page (its faked clock, 2026-12-22 12:00 PT): born 15 days ago, two weeks of catch-up with the first week's pages shifted back
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');
(async()=>{const o=await open({dir:'/tmp/r2/feel',hour:12});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(12000);
 const r=await p.evaluate(async()=>{const M=__mocha,S=M.S;try{if(M.r16){M.r16.done();S.r16=1}}catch(e){}S.born=Date.now()-15*864e5;const w=7*864e5;
  for(let k=0;k<2;k++){S.trip=null;const before=new Set(S.diary);M.catchUpSim(7);S.trip=null;S.diary.filter(e=>!before.has(e)).forEach(e=>{e.t-=(1-k)*w})}S.diary.sort((a,b)=>b.t-a.t);
  try{if(M.f8){await M.f8.flush();await M.f8.load();await M.f13.run();M.f18.backfill();for(let i=0;i<6;i++)M.f8.star(i*3)}}catch(e){}
  try{S.discovered=Array.from(new Set((S.discovered||[]).concat(['hill'])))}catch(e){}
  try{S.you.flags.moved=1;S.you.flags.box=7}catch(e){}
  try{S.you.pv={cafe:5,bookstore:3,records:2,neighbor:1}}catch(e){}
  try{M.save()}catch(e){}return{json:JSON.stringify(S),diary:S.diary.length,mail:(S.mail||[]).length,posts:(S.posts||[]).length,paint:(S.paintings||[]).length,ints:Object.keys(S.interests||{}).length,disc:S.discovered,toTell:(S.toTell||[]).length,days:Math.round((Date.now()-S.born)/864e5)}});
 fs.writeFileSync('/tmp/r2/feel/save14.json',r.json);delete r.json;console.log(JSON.stringify(r),'errs',JSON.stringify(o.errs.slice(0,4)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
