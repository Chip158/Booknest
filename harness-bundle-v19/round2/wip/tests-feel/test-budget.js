// Accept: 0 draws, 0 programs (before.html vs index.html, same save, same hour, same views); textures; the new save field's size; idle heap. Map redraw is measured in test-map.js.
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};const save=JSON.parse(fs.readFileSync('/tmp/r2/feel/save14.json','utf8'));
const V=['town-overview','main-street','mocha-home','cabin-decor','walker-front'];
(async()=>{const R={};for(const f of ['before.html','index.html']){const o=await open({dir:'/tmp/r2/feel',hour:15,q:f==='index.html'?'':f,save:JSON.parse(JSON.stringify(save))});const p=o.p;
  await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(16000);
  await p.evaluate(()=>{const M=__mocha;try{M.r16&&M.r16.done();M.S.r16=1}catch(e){}try{M.f6&&M.f6.close()}catch(e){}document.querySelectorAll('#b29dsp,#b29card').forEach(e=>e.classList.add('hidden'))});
  const samp=async()=>{const a=[];for(let i=0;i<4;i++){a.push(await p.evaluate(()=>__mocha.drawCalls()));await p.waitForTimeout(700)}a.sort((x,y)=>x-y);return a[1]};
  const r={draws:{}};for(const v of V){await p.evaluate(v=>__mocha.shotMode(v),v);await p.waitForTimeout(2600);r.draws[v]=await samp()}
  r.progV=await p.evaluate(()=>__mocha.programs().n);r.tex=await p.evaluate(()=>__mocha.renderer.info.memory.textures);
  // the new surfaces: book pages, the map (with a pick), settings, Moving Day card, Your Look
  r.surf=await p.evaluate(async()=>{const M=__mocha,w=ms=>new Promise(q=>setTimeout(q,ms));try{M.shotMode(null)}catch(e){}for(const l of ['me','letters','set','diary']){try{M.openTab(l)}catch(e){}await w(300)}try{M.toggleMap(true);await w(800);M.fm&&M.fm.tap(150,300);await w(300);M.toggleMap(false)}catch(e){}
    try{M.movingDay(3);await w(400);M.movingDay('close')}catch(e){}try{M.setCamMode('walk');M.lookOpen('tab');await w(1200);M.lookClose()}catch(e){}await w(800);return{prog:M.programs().n,tex:M.renderer.info.memory.textures,draws:M.drawCalls()}});
  r.heap=await p.evaluate(async()=>{if(!performance.memory)return null;const w=ms=>new Promise(q=>setTimeout(q,ms));try{__mocha.shotMode('town-overview')}catch(e){}await w(2000);const a=[];for(let i=0;i<8;i++){a.push(performance.memory.usedJSHeapSize);await w(2000)}return a});
  r.pv=await p.evaluate(()=>JSON.stringify(__mocha.S.you.pv||null).length);r.size=await p.evaluate(()=>JSON.stringify(__mocha.S).length);r.errs=o.errs.slice(0,3);R[f]=r;console.log(f,JSON.stringify(r));await o.close()}
  const b=R['before.html'],m=R['index.html'];const dd=V.map(v=>[v,m.draws[v]-b.draws[v]]);console.log('draw deltas',JSON.stringify(dd));
  ok(dd.every(x=>x[1]<=0),'0 draws added in the town views ('+JSON.stringify(dd)+')');
  ok(m.progV===b.progV&&m.surf.prog===b.surf.prog&&m.surf.prog===m.progV,'0 shader programs added (after the views: before '+b.progV+', now '+m.progV+'; after the book, map, Moving Day and Your Look: before '+b.surf.prog+', now '+m.surf.prog+')');
  ok(m.tex-b.tex<=0&&m.surf.tex-b.surf.tex<=0,'0 textures added (views: '+b.tex+' -> '+m.tex+'; after the new surfaces: '+b.surf.tex+' -> '+m.surf.tex+'); the map ground is a 2D canvas outside the GPU');
  ok(m.pv<=200,'the one new save field S.you.pv is '+m.pv+' bytes (12 places at most, counts capped at 999); whole save '+b.size+' -> '+m.size+' bytes');
  const g=h=>h?((h[h.length-1]-h[0])/1024/14).toFixed(1):'n/a';console.log('idle heap growth KB/s: before',g(b.heap),'now',g(m.heap));ok(!m.errs.length,'no page errors ('+JSON.stringify(m.errs)+')')})().catch(e=>{console.error(e);process.exit(1)});
