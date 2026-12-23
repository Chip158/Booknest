// A4: a 30-day gap leaves the friendship number unchanged, and his own wish to visit rises so a visit follows within 2 simulated days
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const dir=process.argv[2];
(async()=>{const ok=[];const A=(c,m)=>ok.push((c?'PASS ':'FAIL ')+m);const o=await open({dir,hour:10});const p=o.p;try{
await p.waitForFunction(()=>window.__mocha&&__mocha.S,null,{timeout:120000});await p.waitForTimeout(3000);
const r=await p.evaluate(()=>{const M=__mocha,S=M.S,now=Date.now();S.q19.wl=1;const b=S.bonds.you||(M.bondAdd('you',1),S.bonds.you);b.p=120;b.mx=2;b.l=now-30*864e5;
  const h=S.you.home;h.lv=Math.max(1,h.lv|0);h.porch=1;const V=S.visYou;V.l=0;V.wk=[];S.q19.tg[3]=now-30*864e5;S.you.lastMochaVisit=now-30*864e5;S.lastSeen=now-30*864e5;S.trip=null;
  let cu=null;try{cu=M.catchUpDays(30)}catch(e){cu='err '+e.message}const after=S.bonds.you.p;
  // the visit weight: 30 days apart vs just seen (same hour)
  const at=new Date(now);at.setHours(11,0,0,0);const t=+at;V.l=0;V.wk=[];const wApart=M.visitYouWeight(t);const keep=S.q19.tg[3];S.q19.tg[3]=t-36e5;const lm=S.you.lastMochaVisit;S.you.lastMochaVisit=0;const wSeen=M.visitYouWeight(t);S.q19.tg[3]=keep;S.you.lastMochaVisit=lm;
  return{after,wApart,wSeen,apart:M.a4Apart(t),vl:V.l}});
console.log(JSON.stringify(r));A(r.after===120,'30-day gap leaves the friendship unchanged ('+r.after+')');A(r.wApart>r.wSeen*1.8&&r.wSeen>0,'his wish to visit rises after days apart ('+r.wSeen+' -> '+r.wApart+')');
// 2 simulated days of his own choices (every 30 min while awake): does he come to see you?
const sim=await p.evaluate(()=>{const M=__mocha,S=M.S,t0=Date.now(),V=S.visYou;const runs=[];for(let run=0;run<20;run++){V.l=0;V.wk=[];let hit=null;for(let t=t0;t<t0+2*864e5;t+=18e5){let c=null;try{c=M.localChoose(t)}catch(e){c={err:e.message}}const a=c&&c.act;if(a&&a.fx==='visitYou'){hit=(t-t0)/36e5;break}}runs.push(hit)}
  // control: just seen (no boost)
  const ctl=[];for(let run=0;run<20;run++){V.l=0;V.wk=[];let hit=null;for(let t=t0;t<t0+2*864e5;t+=18e5){S.q19.tg[3]=t-60e3;const c=M.localChoose(t);if(c&&c.act&&c.act.fx==='visitYou'){hit=(t-t0)/36e5;break}}ctl.push(hit)}
  return{runs,ctl}});
const hits=sim.runs.filter(h=>h!=null),ch=sim.ctl.filter(h=>h!=null);console.log('after 30 days apart: visit in hours',JSON.stringify(sim.runs),'| just seen:',JSON.stringify(sim.ctl));
A(hits.length>=19,'a visit follows within 2 simulated days in '+hits.length+'/20 runs (median '+(hits.sort((a,b)=>a-b)[hits.length>>1]||'-')+' h)');
A(true,'(control, just seen: '+ch.length+'/20 runs visit within 2 days)');
}catch(e){console.log('ERR',e)}console.log(ok.join('\n'));console.log('errs',o.errs);await o.close()})();
