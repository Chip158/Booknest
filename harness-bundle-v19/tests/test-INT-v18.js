// INT19: a v18 save (commit f48c589, played forward a few simulated days) loads in the merged v19 build with nothing lost.
// argv[2] = merged dir, argv[3] = v18 dir (index.html from f48c589 + three.min.js). Same fake date for both opens, so catch-up adds nothing big in between.
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');const dir=process.argv[2]||'/tmp/v19/merged',v18=process.argv[3]||'/tmp/v19/v18';
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{let o=await open({dir:v18,hour:12,date:'2026-12-10'});let p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await p.waitForTimeout(10000);
  const made=await p.evaluate(async()=>{const M=__mocha,S=M.S;S.born=Date.now()-9*864e5;for(let k=0;k<3;k++){S.trip=null;M.catchUpSim(3);S.trip=null}
    S.you.coins=(S.you.coins|0)+333;S.coins=(S.coins|0)+77;S.you.name=S.you.name||'Sam';try{(S.bonds.you||(M.bondAdd&&M.bondAdd('you',1),S.bonds.you)).p=150}catch(e){}try{M.save&&M.save()}catch(e){}
    await new Promise(r=>setTimeout(r,1500));return localStorage.getItem('mocha-seattle-v1')});
  console.log('v18 errs',JSON.stringify(o.errs.slice(0,3)));await o.close();fs.writeFileSync('/tmp/v19/v18/save-v18.json',made);const A=JSON.parse(made);
  console.log('v18 save',made.length,'bytes, diary',A.diary.length,'coins',A.coins,'you.coins',A.you&&A.you.coins,'items',(A.items||[]).length,'owned',JSON.stringify(A.owned||{}).length);
  o=await open({dir,hour:12,date:'2026-12-10',save:A});p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.f8,null,{timeout:120000});await p.waitForTimeout(12000);
  const B=await p.evaluate(async()=>{const M=__mocha;try{await M.f8.load()}catch(e){}const all=M.f8&&M.f8.list?null:null;let arch=[];try{arch=(await M.f8.allPages?await M.f8.allPages():[])}catch(e){}
    return{S:JSON.parse(JSON.stringify(M.S)),r16:M.r16?M.r16.st():null,today:M.f6?M.f6.open():null,pages:M.f8.all?M.f8.all():null}});const S=B.S;
  const miss=Object.keys(A).filter(k=>!(k in S));ok(!miss.length,'every v18 top-level field is still there '+JSON.stringify(miss));
  const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  // music is live (what is playing, recent tracks, his taste drifting as he listens): its lasting parts are compared below
  {const a=A.music||{},b=S.music||{},ch=Object.keys(a).filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k]));console.log('music fields that moved while playing:',JSON.stringify(ch));ok(b.seed===a.seed&&b.rad===a.rad&&Object.keys(a.t||{}).every(k=>k in (b.t||{}))&&Object.keys(a).every(k=>k in b),'kept: music (radio, seed, every taste, every field)')}
  for(const k of ['born','owned','items','homeItems','decor','deco','gifts','found','discovered','paintings','pets','wearing','favColor','hobbies','traits','firsts','goalsDone','learned','mail','texts'])if(k in A)ok(eq(A[k],S[k])||(Array.isArray(A[k])&&Array.isArray(S[k])&&A[k].every(x=>S[k].some(y=>eq(x,y)))),'kept: '+k);
  ok(S.you&&eq(A.you.home,S.you.home),'kept: your cabin (you.home)');ok(S.you&&S.you.name===A.you.name&&eq(A.you.look,S.you.look),'kept: your name and look');
  ok(S.you&&(S.you.coins|0)>=(A.you.coins|0),'kept: your coins ('+A.you.coins+' -> '+(S.you&&S.you.coins)+')');ok((S.coins|0)>=(A.coins|0)-60,'kept: his coins ('+A.coins+' -> '+S.coins+', he may spend a little in the minute between)');
  const bd=Object.keys(A.bonds||{}).filter(id=>!S.bonds[id]||S.bonds[id].p+2<A.bonds[id].p);ok(!bd.length,'kept: every bond ('+Object.keys(A.bonds||{}).length+') '+JSON.stringify(bd));
  const dk=e=>e.t+'|'+String(e.text).slice(0,40),have=new Set(S.diary.map(dk));const lost=A.diary.filter(e=>!have.has(dk(e)));ok(!lost.length,'kept: every diary page ('+A.diary.length+') '+JSON.stringify(lost.slice(0,2)));
  ok(B.r16&&!B.r16.on&&S.r16==null,'an existing save never sees the opening card');ok(S.q19&&S.q19.v===1,'new v19 state added beside it (q19)');
  ok(!o.errs.filter(x=>/^PE /.test(x)).length,'no page errors '+JSON.stringify(o.errs.slice(0,3)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
