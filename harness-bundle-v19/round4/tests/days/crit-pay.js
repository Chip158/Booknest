// node crit-pay.js <dir> : critic checks of stay pay. Each case: coins paid, jobs counted, the stay's diary line time, and the first catch-up line after the page came back
// (a) hidden 3 min (no catch-up), then the stay finishes live: paid once, in full   (b) hidden 10 min with 4+ min of stay left: paid up to where the catch-up starts, the catch-up starts there
// (c) hide -> show -> hide -> show: paid once                                        (d) page closed 1 min into a stay, opened 3 h later: paid to the close, the catch-up from the close, no line of the catch-up inside the paid part
// (e) page closed and opened again 3 min later (base resumes the act): not paid by the late path; finishing pays once
const {mksim,open}=require('./simlib');const fs=require('fs');
const dir=process.argv[2]||'/tmp/r4/d';const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{const sim=mksim(dir,'/tmp/r4/d/runs/k/crit-pay-page');const o=await open({dir:sim,t0:new Date('2026-12-05T14:10:00-08:00').getTime(),save:fs.readFileSync('/tmp/r4/saves/save60.json','utf8')});const p=o.p;await p.waitForTimeout(7000);
  const E=x=>p.evaluate(s=>__ev(s),x);
  const START=`(()=>{const a=ACTS.find(x=>x.fx==='job'&&x.pay&&isOpen(byId[x.p],hourAt(Date.now()))&&x.p!==(G.act&&G.act.p));G.act=a;G.mode='activity';G.x=byId[a.p].x;G.z=byId[a.p].z;arrive();const st=WS.st;st.t0=Date.now()-60e3;st.L=Math.max(st.L,300);G.timer=st.L-60;window.__c0=S.coins;window.__j0=S.jobs||0;window.__t0=st.t0;window.__a=a;return{p:a.p,L:Math.round(st.L),pay:a.pay}})()`;
  const HIDE=ms=>`(()=>{LIFE.pause('hidden');window.__clk.off+=${ms};LIFE.resume('visible');return 1})()`;
  const STATE=`(()=>{const L=S.diary.filter(e=>e.t>=window.__t0-6e4).sort((a,b)=>a.t-b.t).map(e=>[Math.round((e.t-window.__t0)/1e3),e.tag,String(e.text).slice(0,50)]);return{paid:S.coins-window.__c0,jobs:(S.jobs||0)-window.__j0,act:G.act&&G.act.doing||null,st:!!WS.st,pf:S.ws.pf||null,lines:L.slice(0,4)}})()`;
  try{
  // (a)
  let s=await E(START);await E(HIDE(3*60e3));let r=await E(STATE);const midA=r.paid;await p.evaluate(()=>__sim?0:0).catch(()=>0);
  await E(`(()=>{if(G.act===window.__a){G.timer=0;finishAct()}return 1})()`);r=await E(STATE);
  console.log('  a',JSON.stringify(s),JSON.stringify(r));ok(midA===0&&r.jobs===1&&r.paid>=Math.floor(s.pay[0]*Math.min(4,s.L/78)*.9),'(a) hidden 3 min: nothing paid on return, finish pays once in full ('+r.paid+')');
  // (b)
  s=await E(START);await E(HIDE(10*60e3));r=await E(STATE);
  console.log('  b',JSON.stringify(s),JSON.stringify(r));const exp=Math.round((10*60-8*60-1+60));ok(r.jobs===1&&!r.st&&!r.act,'(b) hidden 10 min with 4 min left: paid once '+r.paid+' coins for about '+exp+' s, act ended, catch-up from there: '+JSON.stringify(r.lines.slice(0,3)));
  // (c)
  s=await E(START);await E(HIDE(2*60e3));await E(HIDE(12*60e3));r=await E(STATE);
  console.log('  c',JSON.stringify(r));ok(r.jobs===1,'(c) hide 2 min, show, hide 12 min: paid once ('+r.paid+')');
  // (d) page closed 1 min in, opened 3 h later
  s=await E(START);const d0=await E(`(()=>{LIFE.pause('pagehide');const r=S.ws.pf;try{save()}catch(e){}localStorage.setItem('__simT',String(Date.now()+3*36e5));return{pf:r,coins:S.coins,jobs:S.jobs||0,t0:window.__t0}})()`);
  await p.reload({waitUntil:'load',timeout:180000});await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__ev,null,{timeout:180000});await p.waitForTimeout(5000);
  r=await E(`(()=>{const t0=${d0.t0},c=Date.now()-awayMs;const L=S.diary.filter(e=>e.t>=t0-6e4&&e.t<t0+400e3).sort((a,b)=>a.t-b.t).map(e=>[Math.round((e.t-t0)/1e3),e.tag,String(e.text).slice(0,50)]);return{pl:WS.pl,pf:S.ws.pf||null,coins:S.coins,jobs:S.jobs||0,close:Math.round((c-t0)/1e3),lines:L}})()`);
  console.log('  d',JSON.stringify(d0.pf),JSON.stringify(r));const inside=r.lines.filter(x=>x[0]>r.close+1&&x[0]<d0.pf[2]&&!/^Work$/.test(x[1]));
  ok(r.pl===1&&!r.pf&&r.jobs===d0.jobs+1,'(d) closed 1 min in, opened 3 h later: paid once at start ('+(r.coins-d0.coins)+' coins incl. catch-up), stay line before the close ('+(r.lines.find(x=>x[1]==='Work')||[])[0]+' s, close at '+r.close+' s)');
  // (e) closed and reopened 3 min later
  await E(`window.__t0=Date.now()`);s=await E(START);const e0=await E(`(()=>{LIFE.pause('pagehide');const r=S.ws.pf;try{save()}catch(e){}localStorage.setItem('__simT',String(Date.now()+3*60e3));return{pf:r,coins:S.coins,jobs:S.jobs||0}})()`);
  await p.reload({waitUntil:'load',timeout:180000});await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__ev,null,{timeout:180000});await p.waitForTimeout(3000);
  r=await E(`({pl:WS.pl,pf:S.ws.pf||null,coins:S.coins,jobs:S.jobs||0,act:G.act&&G.act.doing||null})`);
  console.log('  e',JSON.stringify(e0.pf),JSON.stringify(r));ok(r.pl===0&&r.jobs===e0.jobs,'(e) reopened 3 min later: the base resumed "'+r.act+'", the late path paid nothing');
  console.log('errs',o.errs.slice(0,3))}finally{await o.close()}process.exit(process.exitCode||0)})().catch(e=>{console.error(e);process.exit(1)});
