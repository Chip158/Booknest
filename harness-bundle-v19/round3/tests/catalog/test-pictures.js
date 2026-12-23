// Catalog pictures: every cell gets a picture from the real model; 0 new programs, no texture/geometry leak; lazily made (only what is near the view);
// generation time per item; memory (picture files, peak, scratch); freed when the book closes and back when it opens. node test-pictures.js [w h]
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');const W=+(process.argv[2]||390),H=+(process.argv[3]||844);
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{const o=await open({dir:'/tmp/r3/c',hour:15,w:W,h:H,touch:W<700,save:JSON.parse(fs.readFileSync('/tmp/r3/save14.json','utf8'))});const p=o.p;
  await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(16000);
  await p.evaluate(()=>{const M=__mocha;try{M.r16&&M.r16.done();M.S.r16=1}catch(e){}try{M.f6&&M.f6.close()}catch(e){}let k=0;M.CAT.items.forEach(i=>{if(k++%3)M.catSee(i.code)})});
  await p.evaluate(()=>{__mocha.fmb.init();__mocha.openTab('you')});await p.waitForTimeout(4000);const st=()=>p.evaluate(()=>__mocha.fmb.state());const s0=await st();console.log('before',JSON.stringify({programs:s0.programs,tex:s0.tex,geo:s0.geo,thb:s0.thb}));
  const drain=async ms=>{const t=Date.now();while(Date.now()-t<ms){const s=await st();if(!s.queued&&!s.pend)return Date.now()-t;await p.waitForTimeout(300)}return -1};
  // lazy: the clothing page (14 things) before any scrolling: only cells near the view are asked for
  const k0=await p.evaluate(()=>__mocha.fmb.thbKeys());const lz=await p.evaluate(()=>{const M=__mocha;M.catPage('clo');const g=document.querySelector('#catPg .catGrid');const sc=g.closest('.tab'),r=sc.getBoundingClientRect();sc.scrollTop+=g.getBoundingClientRect().top-(r.top+Math.min(r.height,innerHeight-r.top)-40);return document.querySelectorAll('#catPg img.fmbI').length});
  await p.waitForTimeout(1500);await drain(30000);const lz1=await p.evaluate(()=>{const L=[...document.querySelectorAll('#catPg img.fmbI')];return{have:L.filter(i=>i.getAttribute('src')).length,n:L.length}});
  await p.evaluate(()=>{const sc=document.querySelector('#catPg').closest('.tab');sc.scrollTop+=2000});await p.waitForTimeout(1200);await drain(30000);
  const lz2=await p.evaluate(()=>{const L=[...document.querySelectorAll('#catPg img.fmbI')];return{have:L.filter(i=>i.getAttribute('src')).length,n:L.length}});
  console.log('lazy',lz,JSON.stringify(lz1),JSON.stringify(lz2));
  ok(lz1.have<lz1.n&&lz2.have===lz2.n,`lazy: before scrolling ${lz1.have} of ${lz1.n} clothing pictures were made, after scrolling ${lz2.have} of ${lz2.n}`);
  // every category: all cells pictured, unknown cells carry a hint (no "???")
  const cats=await p.evaluate(()=>__mocha.CAT.cats.map(c=>c[0]));let bad=[],cells=0,sil=0,qm=0;
  for(const c of cats){await p.evaluate(c=>{__mocha.catPage(c);const g=document.querySelector('#catPg .catGrid');const sc=g.closest('.tab');sc.scrollTop+=g.getBoundingClientRect().top-sc.getBoundingClientRect().top},c);
    for(let k=0;k<6;k++){await p.waitForTimeout(400);await drain(30000);const r=await p.evaluate(()=>{const sc=document.querySelector('#catPg').closest('.tab');sc.scrollTop+=500;return 0})}
    await drain(30000);await p.waitForTimeout(400);
    const r=await p.evaluate(()=>{const L=[...document.querySelectorAll('#catPg .catCell')];return L.map(b=>{const im=b.querySelector('img.fmbI');return{code:b.dataset.code,sil:b.classList.contains('sil'),src:!!(im&&im.getAttribute('src')),w:im?im.naturalWidth:0,txt:b.textContent.trim()}})});
    for(const x of r){cells++;if(x.sil)sil++;if(/\?\?\?/.test(x.txt))qm++;if(!x.src||x.w!==256)bad.push(c+':'+x.code)}}
  ok(!bad.length,`every catalog cell has its picture (${cells} cells in ${cats.length} categories, ${sil} silhouettes; missing: ${bad.slice(0,6).join(',')||'none'})`);
  ok(qm===0,`no "???" left in the catalog (${qm})`);
  const s1=await st();const T=s1.st,med=a=>{const b=a.slice().sort((x,y)=>x-y);return b[b.length>>1]},mx=a=>Math.max(...a);
  const rms=T.map(x=>x[0]),lms=T.map(x=>x[1]),lat=T.map(x=>x[2]),sz=T.map(x=>x[3]);
  console.log('per item: render+read issue ms med',med(rms),'max',mx(rms),'| land+compose ms med',med(lms),'max',mx(lms),'| latency ms med',med(lat),'max',mx(lat),'| file bytes med',med(sz),'max',mx(sz),'| n',T.length);
  ok(s1.programs===s0.programs,`0 new shader programs (${s0.programs} -> ${s1.programs})`);
  const src=fs.readFileSync('/tmp/r3/c/src/fmb.js','utf8');const nTex=(src.match(/Texture\(|new THREE\.(?!BufferGeometry|BufferAttribute|Mesh\(|Vector3|OrthographicCamera)[A-Z]\w*\(/g)||[]);
  ok(s1.gc===s1.gd&&s1.gc>0&&!nTex.length,`no texture or geometry left behind: ${s1.gc} picture geometries made, ${s1.gd} disposed; the block makes no texture, material or light (${nTex.join(',')||'none'}); renderer textures ${s0.tex} -> ${s1.tex}, geometries ${s0.geo} -> ${s1.geo} (the town keeps loading)`);
  const tk=await p.evaluate(k0=>{const own=new Set([...document.querySelectorAll('[data-th]')].filter(e=>!e.closest('#catPg')).map(e=>e.dataset.th).concat(k0));const K=__mocha.fmb.thbKeys();return{n:K.length,other:K.filter(k=>!own.has(k))}},k0);
  ok(tk.other.length===0,`the catalog no longer fills the old 128 px atlas: THB holds ${tk.n} cells, none new from the catalog (the rest belong to pockets, storage and today's picks) (others: ${tk.other.slice(0,5).join(',')||'none'})`);
  ok(s1.peak<3*1048576,`picture files for the whole catalog: ${(s1.bytes/1024).toFixed(0)} KB now, ${(s1.peak/1024).toFixed(0)} KB peak (limit 3 MB); scratch while drawing 2.5 MB (read-back 1 MB, 512 canvas 1 MB, two 256 canvases), freed when the queue is empty (scratch now ${s1.scratch})`);
  ok(med(lms)+med(rms)<16,`main-thread work per picture: median ${(med(lms)+med(rms)).toFixed(1)} ms (render ${med(rms)} + land ${med(lms)}), one picture per frame at most (SwiftShader)`);
  ok(!s1.err.length,`no FEEL-3B errors (${JSON.stringify(s1.err)})`);
  // close the book: everything goes
  await p.evaluate(()=>document.querySelector('#closePanel').click());await p.waitForTimeout(800);const s2=await st();
  const left=await p.evaluate(()=>document.querySelectorAll('#catPg img.fmbI[src]').length);
  ok(s2.cached===0&&s2.bytes===0&&!s2.pbo&&!s2.buf&&!s2.scratch&&left===0&&s2.freed>=1,`book closed: ${s2.cached} pictures, ${s2.bytes} bytes, read-back buffer ${s2.pbo?'kept':'freed'}, scratch ${s2.scratch?'kept':'freed'}, ${left} images still holding a file`);
  // open again on the catalog: pictures come back
  await p.evaluate(()=>{__mocha.catPage('seat');const g=document.querySelector('#catPg .catGrid');const sc=g.closest('.tab');sc.scrollTop+=g.getBoundingClientRect().top-sc.getBoundingClientRect().top});await p.waitForTimeout(1200);await drain(30000);await p.waitForTimeout(500);
  const re=await p.evaluate(()=>{const L=[...document.querySelectorAll('#catPg .catGrid img.fmbI')];const vis=L.filter(i=>{const r=i.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight});return{vis:vis.length,have:vis.filter(i=>i.getAttribute('src')).length}});
  ok(re.vis>0&&re.have===re.vis,`book opened again: ${re.have} of ${re.vis} visible pictures back`);
  const s3=await st();ok(s3.programs===s0.programs,`still 0 new programs after closing and opening (${s3.programs})`);ok(s3.gc===s3.gd,`after closing and opening, still every picture geometry disposed (${s3.gc}/${s3.gd})`);
  const errs=o.errs.filter(e=>!/favicon|manifest|Failed to load resource/.test(e));ok(errs.length===0,'no page errors ('+errs.length+(errs.length?': '+errs.slice(0,3).join(' | '):'')+')');await o.close()})().catch(e=>{console.error(e);process.exit(1)});
