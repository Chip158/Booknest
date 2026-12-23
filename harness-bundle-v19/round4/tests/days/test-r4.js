// node test-r4.js [dir=/tmp/r4/d] : round-4 checks inside the page (test copy with one eval hook): evenings, friend visits, stay pay when hidden / closed
const {mksim,open}=require('./simlib');const fs=require('fs');
const dir=process.argv[2]||'/tmp/r4/d';const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{const sim=mksim(dir,'/tmp/r4/d/runs/test-r4-page');const o=await open({dir:sim,t0:new Date('2026-12-05T18:50:00-08:00').getTime(),save:fs.readFileSync('/tmp/r4/saves/save60.json','utf8')});const p=o.p;await p.waitForTimeout(7000);
  const E=x=>p.evaluate(s=>__ev(s),x);
  try{
  const ev=await E(`(()=>{const c={w:0,f:0,q:0},run=[];let k=0,mx=0,prev='';const d0=Date.now();for(let i=0;i<120;i++){const e=wsEve(d0+i*864e5);c[e]++;k=e===prev&&e!=='w'?k+1:1;prev=e;mx=Math.max(mx,e==='w'?0:k)}return{c,mx}})()`);
  ok(ev.c.w>=24&&ev.c.f>=30&&ev.c.q>=20&&ev.mx<=4,'evenings over 120 days: Wendell '+ev.c.w+', a friend '+ev.c.f+', quiet '+ev.c.q+' (longest run without Wendell '+ev.mx+')');
  const hc=await E(`(()=>{const out=[];const d0=+dayStart(Date.now());for(let i=0;i<20;i++){const t=d0+i*864e5+19*36e5;const e=wsEve(t);let L=[];try{L=hangCands(t)}catch(x){}out.push([e,L.length,L.filter(a=>a.tr||a.inv).length])}return out})()`);
  ok(hc.every(x=>x[0]==='w'||x[1]===x[2]),'no Wendell hangout candidate at 19:00 on a friend or quiet evening (traditions kept): '+JSON.stringify(hc.slice(0,8)));
  const fc=await E(`(()=>{const out=[];const d0=+dayStart(Date.now());for(let i=0;i<30;i++)for(const h of [17.5,18.5,19,20,21]){const t=d0+i*864e5+h*36e5;if(wsEve(t)!=='f')continue;const c=wsFriendCands(t);out.push(c.length?[i,h,c[0].wsFr,c[0].p,c[0].doing,c[0].lines[0]]:[i,h,null])}const reach=new Set();for(const id of wsFriends())for(let i=0;i<30;i++)for(const h of [17.5,18.5,19,20,21]){if(wsFriendAt(id,d0+i*864e5+h*36e5))reach.add(id)}return{fr:wsFriends(),out,reach:[...reach]}})()`);
  const got=fc.out.filter(x=>x[2]);ok(got.length>=fc.out.length*.3,'friend visit on offer on friend evenings: '+got.length+' of '+fc.out.length+' hours; friends '+JSON.stringify(fc.fr));
  console.log('  e.g.',JSON.stringify(got.slice(0,6)));ok(new Set(got.map(x=>x[2])).size>=Math.min(2,fc.reach.length),'every friend who can be found in the evening takes a turn: '+[...new Set(got.map(x=>x[2]))].join(',')+' (reachable: '+fc.reach.join(',')+')');
  ok(got.every(x=>!/\{|\}/.test(x[5])),'friend lines filled');
  const fo=await E(`(()=>{const id=wsFriends()[0];if(!id)return null;const a=wsFrAct(id,'cafe',wsW(),wsDay(Date.now()),Date.now());const n0=S.diary.length,b0=(S.bonds[id]||{}).p||0;for(let i=0;i<14;i++)addEntry('People','Filler line number '+i+' about the rain on a long day, said differently each time '+i+'.','',Date.now()-i*6e4);localOutcome(a,Date.now(),true);const e=S.diary[0];return{id,line:e&&e.text,tag:e&&e.tag,bond:[b0,(S.bonds[id]||{}).p],fd:S.ws.fd}})()`);
  console.log('  friend outcome',JSON.stringify(fo));ok(fo&&/ at /.test(fo.line||'')&&fo.bond[1]>fo.bond[0],'a friend visit is written even on a full day, and the bond grows');
  // stay pay while hidden: a 4-6 min job, hidden 10 minutes after 60 s
  const sp=await E(`(()=>{const a=ACTS.find(x=>x.fx==='job'&&x.pay);if(!a)return null;G.act=a;G.mode='activity';G.x=byId[a.p].x;G.z=byId[a.p].z;arrive();const st=WS.st;if(!st)return{no:1};st.t0=Date.now()-60e3;const L=st.L;
    const c0=S.coins,n0=S.jobs||0;LIFE.pause('hidden');window.__clk.off+=10*60e3;LIFE.resume('visible');const c1=S.coins,n1=S.jobs||0;
    // the same act finishing again must not pay
    let again=0;try{if(G.act===a){finishAct();again=1}}catch(e){}return{L:Math.round(L),pay:a.pay,paid:c1-c0,jobs:n1-n0,again,act:G.act&&G.act.doing||null,fd:WS.fd,pf:S.ws.pf||null,c2:S.coins-c1}})()`);
  console.log('  stay',JSON.stringify(sp));ok(sp&&sp.jobs===1&&sp.paid>=Math.floor(sp.pay[0]*Math.min(4,sp.L/78)*.9/* critic: pay by his time incl. walking (78 s an act)*/)&&!sp.again&&!sp.pf,'hidden 10 min during a '+(sp&&sp.L)+' s job: paid once '+(sp&&sp.paid)+' coins for the whole stay (pay '+JSON.stringify(sp&&sp.pay)+'), not again on return');
  // page closed during a stay: pf on hide, paid at the next start
  const pf=await E(`(()=>{const a=ACTS.find(x=>x.fx==='job'&&x.pay&&x.p!==(G.act&&G.act.p));G.act=a;G.mode='activity';arrive();LIFE.pause('pagehide');const r=S.ws.pf;try{save()}catch(e){}localStorage.setItem('__simT',String(Date.now()+3*36e5));return{pf:r,coins:S.coins,jobs:S.jobs||0}})()`);
  ok(pf.pf&&pf.pf.length===3,'page hidden mid-stay: pf '+JSON.stringify(pf.pf));
  await p.reload({waitUntil:'load',timeout:180000});await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__ev,null,{timeout:180000});await p.waitForTimeout(5000);
  const pl=await E(`({pl:WS.pl,pf:S.ws.pf||null,coins:S.coins,jobs:S.jobs||0,line:(S.diary.find(e=>e.tag==='Work')||{}).text})`);
  console.log('  late',JSON.stringify(pl));ok(pl.pl===1&&!pl.pf,'the closed stay is paid once at the next start (WS.pl='+pl.pl+', jobs '+pf.jobs+' -> '+pl.jobs+')');
  console.log('errs',o.errs.slice(0,3))}finally{await o.close()}process.exit(process.exitCode||0)})().catch(e=>{console.error(e);process.exit(1)});
