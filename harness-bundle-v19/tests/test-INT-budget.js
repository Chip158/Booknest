// INT19: phone budget for all of v19 together, base vs merged at PHONE size (390x844): draw calls in view per shot view (fresh save, 15:00),
// with every v19 visual switched on in the merged build (all 14 cabin jobs, the doodle on his wall), shader programs after boot and after the v19 surfaces
// (viewfinder shot, sit-a-while, Today, note card, doodle big view), and a JS heap check over 20 s idle (per-frame allocation shows up as steady growth).
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const dir=process.argv[2]||'/tmp/v19/merged';
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
const V=['town-overview','lantern-square','main-street','mocha-home','cabin-decor','winter-market','walker-front'];
(async()=>{const R={};for(const d of ['/tmp/v19/base',dir]){const o=await open({dir:d,hour:15});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await p.waitForTimeout(16000);
  const r={draws:{},on:{}};r.prog0=await p.evaluate(()=>{const M=__mocha;try{if(M.r16){M.r16.done();M.S.r16=1}}catch(e){}try{M.f6&&M.f6.close()}catch(e){}document.querySelectorAll('#b29dsp,#b29card').forEach(e=>e.classList.add('hidden'));try{return M.programs().n}catch(e){return null}});
  // townsfolk and stalls move, so each view is sampled 4 times 0.7 s apart and the median is kept
  const samp=async()=>{const a=[];for(let i=0;i<4;i++){a.push(await p.evaluate(()=>__mocha.drawCalls()));await p.waitForTimeout(700)}a.sort((x,y)=>x-y);return a[1]};
  for(const v of V){await p.evaluate(v=>__mocha.shotMode(v),v);await p.waitForTimeout(2600);r.draws[v]=await samp()}
  r.progV=await p.evaluate(()=>{try{return __mocha.programs().n}catch(e){return null}});
  if(d===dir){await p.evaluate(()=>{const M=__mocha;M.S.you.coins=5000;for(let i=0;i<14;i++)try{M.q11Done(i)}catch(e){}try{M.f18.make(M.f8&&undefined)}catch(e){}try{M.f18.backfill();M.f18.wall()}catch(e){}});
    for(const v of ['cabin-decor','mocha-home']){await p.evaluate(v=>__mocha.shotMode(v),v);await p.waitForTimeout(2600);r.on[v]=await samp()}
    r.surf=await p.evaluate(async()=>{const M=__mocha,w=ms=>new Promise(q=>setTimeout(q,ms)),out={};const pg=()=>{try{return M.programs().n}catch(e){return null}};
      try{M.shotMode('walker-front')}catch(e){}await w(800);try{M.r17.open('t');await w(600);M.r17.set({fr:'post',look:2,pose:1});await w(300);M.r17.shot();await w(500);M.r17.close()}catch(e){out.r17=String(e)}out.afterCam=pg();
      try{M.setCamMode('walk');__you().sit(12,0);await w(5000);out.calm=M.r9.st().calm;M.r9.exit('test')}catch(e){out.r9=String(e)}out.afterSit=pg();
      try{M.f6.show({noAway:1});await w(400);M.f6.close();M.q5Open({text:'a test note -Juniper',from:'juniper',keep:false});await w(400);M.q5Close();M.f18.big();await w(400);M.f18.close()}catch(e){out.ui=String(e)}out.afterUI=pg();return out})}
  r.heap=await p.evaluate(async()=>{if(!performance.memory)return null;const w=ms=>new Promise(q=>setTimeout(q,ms));try{__mocha.shotMode('town-overview')}catch(e){}await w(2000);const a=[];for(let i=0;i<11;i++){a.push(performance.memory.usedJSHeapSize);await w(2000)}return a});
  r.prog1=await p.evaluate(()=>{try{return __mocha.programs().n}catch(e){return null}});r.errs=o.errs.length;R[d]=r;console.log(d,JSON.stringify(r));await o.close()}
  const b=R['/tmp/v19/base'],m=R[dir];let worst=-1e9,wv='';for(const v of V){const dd=m.draws[v]-b.draws[v];if(dd>worst){worst=dd;wv=v}}
  for(const v in m.on){const dd=m.on[v]-b.draws[v];if(dd>worst){worst=dd;wv=v+' (all v19 visuals on)'}}
  console.log('draw deltas',JSON.stringify(V.map(v=>[v,m.draws[v]-b.draws[v]])),'with all on',JSON.stringify(Object.keys(m.on).map(v=>[v,m.on[v]-b.draws[v]])));
  ok(worst<=4,'at most +4 draw calls in view vs base (worst '+worst+' at '+wv+')');
  /* the count at 16 s depends on how far the boot prewarm got, so the builds are compared once every view has been drawn */ok(m.progV!=null&&m.progV===b.progV&&m.surf&&m.surf.afterCam===m.progV&&m.surf.afterSit===m.progV&&m.surf.afterUI===m.progV&&m.prog1===m.progV,'0 new shader programs from v19 (merged '+m.prog0+' at boot, '+m.progV+' after the views, '+JSON.stringify(m.surf)+', '+m.prog1+' at the end; base '+b.prog0+' -> '+b.progV+' -> '+b.prog1+': the one after the views is the base build\'s own)');
  const g=h=>h?((h[h.length-1]-h[0])/1024/20).toFixed(1):'n/a';console.log('idle heap growth KB/s: base',g(b.heap),'merged',g(m.heap));
  ok(!m.errs,'no page errors')})().catch(e=>{console.error(e);process.exit(1)});
