// Track Q save safety: an old save (no S.q19) loads with nothing lost; junk in S.q19 is fixed; bytes added after 60 simulated days (typical + worst case)
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const dir=process.argv[2];
(async()=>{const ok=[];const A=(c,m)=>ok.push((c?'PASS ':'FAIL ')+m);let o=await open({dir,hour:12});let p=o.p;let old=null,meta=null;try{
await p.waitForFunction(()=>window.__mocha&&__mocha.S,null,{timeout:120000});await p.waitForTimeout(3000);
const r=await p.evaluate(()=>{const M=__mocha,S=M.S;const b0=JSON.stringify(S).length;let n=0;for(let i=0;i<4;i++){try{M.catchUpDays(15)}catch(e){}}const typ=JSON.stringify(S.q19).length;
  // worst case: every project, every gift, 30 long notes, the key and a table gift
  S.q19.pj=16383;S.q19.pn=16383;for(const id in M.Q5G){M.q5Gift(id,2);M.q5Gift(id,4)}for(let i=0;i<40;i++)M.q5Open({from:'mocha',text:('a long note number '+i+' ').repeat(10),t:Date.now()-i*1e5});while(M.Q5.cur)M.q5Close();M.Q5.q.length=0;
  S.q19.key.t=Date.now();S.q19.key.tb=[Date.now(),'x'.repeat(160)];const worst=JSON.stringify(S.q19).length;M.save();
  const s=JSON.parse(localStorage.getItem('mocha-seattle-v1'));const meta={diary:s.diary.length,coins:s.you.coins,born:s.born,lv:s.you.home.lv};delete s.q19;return{typ,worst,b0,old:JSON.stringify(s),meta}});
console.log('q19 bytes: typical after 60 days',r.typ,'worst case',r.worst);A(r.worst<9000,'worst case S.q19 under 9 KB ('+r.worst+' B)');old=r.old;meta=r.meta;
}catch(e){console.log('ERR',e)}await o.close();
try{o=await open({dir,hour:12,save:JSON.parse(old)});p=o.p;await p.waitForFunction(()=>window.__mocha&&__mocha.S,null,{timeout:120000});await p.waitForTimeout(4000);
const r2=await p.evaluate(()=>{const S=__mocha.S;return{q:!!S.q19&&S.q19.v===1,diary:S.diary.length,coins:S.you.coins,born:S.born,lv:S.you.home.lv}});console.log(JSON.stringify(r2),JSON.stringify(meta));
A(r2.q&&r2.born===meta.born&&r2.diary>=meta.diary&&r2.lv===meta.lv,'a save without S.q19 loads, nothing lost, S.q19 created');
const r3=await p.evaluate(()=>{const M=__mocha,S=M.S;S.q19={pj:'x',ks:[1,[2],['a','b','c','d']],gf:{'bad key!':3,ok:99},tg:'no',key:{tb:'zz'},c:77};M.q19Fix(S);return S.q19});console.log(JSON.stringify(r3));
A(r3.pj===0&&r3.ks.length===1&&r3.gf.ok===(99&31)&&!('bad key!' in r3.gf)&&Array.isArray(r3.tg)&&r3.key.tb===null&&r3.c===-1,'junk in S.q19 is fixed by q19Fix');
}catch(e){console.log('ERR2',e)}console.log(ok.join('\n'));console.log('errs',o.errs);await o.close()})();
