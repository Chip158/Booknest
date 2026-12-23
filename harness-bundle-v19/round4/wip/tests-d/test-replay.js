// node test-replay.js <dir> <save.json> : for every story beat in the save's diary, the replay's plan for the 12 hours around it (wdPlan); is the beat's place one of its stops?
const {open}=require('/tmp/r4/tools/lib.js');const fs=require('fs');
const [dir,sv]=process.argv.slice(2);const save=JSON.parse(fs.readFileSync(sv,'utf8'));const last=Math.max(...save.diary.map(e=>+e.t));const d=new Date(last+36e5);
const iso=d.toLocaleString('sv-SE',{timeZone:'America/Los_Angeles'});
(async()=>{const o=await open({dir,hour:+iso.slice(11,13)+(+iso.slice(14,16))/60,date:iso.slice(0,10),save});try{await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.wsT,null,{timeout:180000});await o.p.waitForTimeout(6000);
  const r=await o.p.evaluate(()=>{const S=__mocha.S,A=__mocha.wsT.WSARC,P=new Set();for(const id in A){for(const b of A[id].b)for(const l of b.lines)P.add(l.slice(0,40))}
    const beats=S.diary.filter(e=>e&&P.has(String(e.text).slice(0,40)));return beats.map(e=>({t:+e.t,tag:e.tag,place:e.place,text:e.text.slice(0,60)}))});
  const out=[];for(const b of r){const res=await o.p.evaluate(b=>{try{const L=window.__mocha;return null}catch(e){return null}},b);out.push(b)}
  console.log(JSON.stringify({beats:r.length}));
  // the plan needs the page's own closure: run it through the debug hook if the copy has one
  const hasEv=await o.p.evaluate(()=>typeof window.__ev==='function');
  if(hasEv){let hit=0;for(const b of r){const q=await o.p.evaluate(b=>__ev(`(()=>{const from=${b.t}-10*36e5,to=${b.t}+2*36e5;try{wdPlan(from,to)}catch(e){return {err:String(e)}}const st=(wdL.st||[]).map(s=>({pid:s.pid,t:s.t,t1:s.t1,sc:+(s.sc||0).toFixed(2)}));const pid=wdPid({place:${JSON.stringify(b.place)}});return {pid,st,hit:st.some(s=>s.pid===pid&&s.t<=${b.t}+6e4&&(s.t1||s.t)>=${b.t}-6e4)}})()`),b);if(q&&q.hit)hit++;console.log(new Date(b.t).toISOString().slice(5,16),b.tag,b.place,'->',q&&q.pid,q&&q.hit?'IN THE REPLAY':'not picked',JSON.stringify(q&&q.st))}
    console.log('beats in the replay',hit,'of',r.length)}
  console.log('errs',o.errs.slice(0,3))}finally{await o.close()}})().catch(e=>{console.error(e);process.exit(1)});
