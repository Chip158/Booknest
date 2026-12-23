// F13: 8 simulated weeks give 8 different titles and no repeated sentence; quiet weeks still read well; shelf + card; backfill for an existing save
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const dir=process.argv[2]||'/tmp/v19/trackP';
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{const o=await open({dir,hour:22});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.f13,null,{timeout:120000});await p.waitForTimeout(3000);
  const t0=Date.now();
  const sim=await p.evaluate(async()=>{const M=__mocha,S=M.S,W=7*864e5,now=Date.now();S.born=now-8*W-2*864e5;const log=[];
    for(let w=0;w<8;w++){S.trip=null;const before=new Set(S.diary);M.catchUpSim(7);S.trip=null;let nw=S.diary.filter(e=>!before.has(e));if(w===3){nw.slice(2).forEach(e=>{const i=S.diary.indexOf(e);if(i>=0)S.diary.splice(i,1)});nw=nw.slice(0,2)}
      nw.forEach(e=>{e.t-= (8-w)*W});log.push(nw.length)}
    S.diary.sort((a,b)=>b.t-a.t);await M.f8.flush();await M.f8.load();return{log,all:M.f8.all()}});
  console.log('sim',JSON.stringify(sim),Math.round((Date.now()-t0)/1000)+'s');
  await p.evaluate(()=>__mocha.f13.reset());const made=await p.evaluate(()=>__mocha.f13.run());const C=await p.evaluate(()=>__mocha.f13.all());
  C.forEach(c=>console.log(`#${c.n} ${c.ti} | ${c.x} | who=${c.w}`));
  ok(C.length>=8,'chapters built for the weeks the save already has: '+C.length);
  const T=new Set(C.map(c=>c.ti));ok(T.size===C.length,'all titles different ('+T.size+'/'+C.length+')');
  const S=[];C.forEach(c=>(c.x.match(/[^.!?]+[.!?]+["”’)]*/g)||[]).forEach(s=>S.push(s.trim())));const dup=S.filter((s,i)=>S.indexOf(s)!==i);ok(!dup.length,'no repeated sentence ('+S.length+' sentences) '+JSON.stringify(dup.slice(0,3)));
  const cnt=C.map(c=>(c.x.match(/[^.!?]+[.!?]+["”’)]*/g)||[]).length);ok(cnt.every(n=>n>=4&&n<=6),'4 to 6 sentences each '+cnt.join(','));
  ok(C.every(c=>!/\b\d+\b/.test(c.x)&&!/undefined|null|\{/.test(c.x+c.ti)),'no stats, no raw ids');
  const Q=await p.evaluate(()=>{const ws=+new Date(2026,10,2);return[__mocha.f13.make(ws,[]),__mocha.f13.make(ws,[{t:ws+2*864e5+5e7,tag:'Home',text:'Stayed in and listened to the rain on the roof all afternoon. Made soup.',place:"Mocha's House"}])]});
  Q.forEach(c=>console.log('quiet: '+c.ti+' | '+c.x));ok(Q.every(c=>{const n=(c.x.match(/[^.!?]+[.!?]+["”’)]*/g)||[]).length;return n>=4&&n<=6&&c.ti}),'quiet weeks still read as a little story');
  const again=await p.evaluate(()=>__mocha.f13.run());ok(again===0,'running again builds nothing new');
  const by=await p.evaluate(()=>__mocha.f13.bytes());ok(by<9000,'chapters in the save: '+by+' bytes');
  await p.evaluate(()=>{document.querySelectorAll('#b29dsp,#b29card').forEach(e=>e.classList.add('hidden'));__mocha.openTab('diary')});await p.waitForTimeout(1500);
  const u=await p.evaluate(()=>({books:document.querySelectorAll('.f13bk').length}));ok(u.books===C.length,'shelf shows '+u.books+' books');
  await p.screenshot({path:'/tmp/v19/trackP-f13-shelf.png'});
  await p.evaluate(()=>document.querySelector('.f13bk').click());await p.waitForTimeout(800);const cd=await p.evaluate(()=>({vis:!document.querySelector('#f13card').classList.contains('hidden'),h:document.querySelector('#f13card h3').textContent}));ok(cd.vis,'tapping a book opens its chapter: '+cd.h);
  await p.screenshot({path:'/tmp/v19/trackP-f13-card.png'});
  ok(o.errs.length===0,'no page errors '+JSON.stringify(o.errs.slice(0,3)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
