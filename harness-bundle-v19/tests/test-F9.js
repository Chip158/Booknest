// F9: sit a while. composed frames for every seat (no wall or roof in front), controls back in < 200 ms on a touch (touch eaten), nothing twice in 5 minutes
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const dir=process.argv[2]||'/tmp/v19/trackR',shots=process.argv[3]||'';
(async()=>{const W=+(process.env.W||390),HH=+(process.env.HH||844);const o=await open({dir,hour:+(process.env.H||15),w:W,h:HH,touch:W<700||HH<500});const p=o.p;let fail=0;const ok=(c,m,x)=>{console.log((c?'PASS ':'FAIL ')+m,x!==undefined?JSON.stringify(x):'');if(!c)fail++};
await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await p.waitForTimeout(2500);
await p.evaluate(()=>{const m=__mocha;try{m.r16.done()}catch(e){}m.setCamMode('walk');m.r9.out()});await p.waitForTimeout(1000);
// frames: every seat outdoors gets one; each is checked with real raycasts from the camera to both slots (head and chest height)
const fr=await p.evaluate(()=>__mocha.r9.frames());const out=fr.filter(f=>f.has);ok(out.length>=12,'at least 12 composed seat frames',{n:out.length,hand:out.filter(f=>f.hand).length,none:fr.filter(f=>!f.has).map(f=>f.id)});
const occ=await p.evaluate(async()=>{const m=__mocha,T=m.THREE,cam=m.camera,res=[];const L=[];m.scene.traverse(o=>{if((o.isMesh||o.isInstancedMesh)&&!o.isPoints&&o.name!=='pq-halo'&&!(o.material&&o.material.transparent&&o.material.opacity<.5))L.push(o)});
  const vis=o=>{for(let q=o;q;q=q.parent){if(!q.visible)return false;if(q.userData&&(q.userData.you||q.userData.castId!=null))return false}return true};
  const inFoot=(x,y,z)=>{for(const F of m.FOOT){const p=F.p;if(p.kind==='lot')continue;const ox=x-F.x,oz=z-F.z,lx=ox*F.c-oz*F.s,lz=ox*F.s+oz*F.c;if(Math.abs(lx)<F.hw+.35&&Math.abs(lz)<F.hd+.35&&y<(p.h||6)+4)return p.id}return null};
  const rc=new T.Raycaster(),v=new T.Vector3(),d=new T.Vector3();
  for(const s of m.SEATS){if(s.view==='room')continue;const f=m.r9.frame(s.id)||{hand:'room'};try{__you().stand()}catch(e){}__you().sit(s.id,0);m.r9.enter();m.cam.tick(700,.05);cam.updateMatrixWorld();const hits=[];
    for(let i=0;i<Math.min(2,s.cap||1);i++){const q=m.seatSlot(s,i);for(const hy of [.45,.95]){v.set(q.x,(s.y0||0)+s.h+hy,q.z);d.copy(v).sub(cam.position);const D=d.length();d.normalize();rc.set(cam.position,d);rc.far=D-.5;
      const h=rc.intersectObjects(L,false).find(q=>vis(q.object)&&Math.hypot(q.point.x-s.x,q.point.z-s.z)>1.3);if(h){const b=inFoot(h.point.x,h.point.y,h.point.z);hits.push({slot:i,hy,obj:(h.object.name||h.object.userData.batch||h.object.type),bld:b,at:h.point.toArray().map(x=>+x.toFixed(1)),dist:+h.distance.toFixed(1),of:+D.toFixed(1)})}}}
    m.r9.exit('test');res.push({id:s.id,p:s.p,top:m.r9.st().top,hand:f.hand,cam:cam.position.toArray().map(x=>+x.toFixed(1)),hits})}
  try{__you().stand()}catch(e){}return res});
const bad=occ.filter(r=>r.hits.some(h=>h.bld));ok(!bad.length,'no wall or roof between the camera and the seat, for every framed seat',bad.map(b=>({id:b.id,p:b.p,cam:b.cam,hits:b.hits.filter(h=>h.bld)})));
const other=occ.filter(r=>r.hits.length&&!r.hits.some(h=>h.bld));console.log('INFO non-building hits (trees, lamps, props):',JSON.stringify(other.map(r=>({id:r.id,h:r.hits.map(h=>h.obj+'@'+h.at.join(','))}))));
// enter: sit by request at a promenade bench and wait: the view eases into the frame, buttons fade
await p.evaluate(()=>{__you().sit(12,0)});await p.waitForTimeout(5000);
let st=await p.evaluate(()=>({...__mocha.r9.st(),dock:getComputedStyle(document.querySelector('#dock')).opacity,near:getComputedStyle(document.querySelector('#near')).opacity}));
ok(st.calm===1&&st.top==='sitwhile'&&/r9calm/.test(st.cls),'sitting still eases into the sit-while frame',{calm:st.calm,top:st.top});
ok(+st.dock<.05,'buttons faded',{dock:st.dock,near:st.near});
if(shots)await p.screenshot({path:shots+'-calm.png'});
// a touch: everything back in < 200 ms, still seated (the touch is eaten)
await p.evaluate(()=>{window.__r9t={dt:null};const R9=__mocha.r9.R9,el=document.querySelector('#dock'),t1=performance.now();const f=()=>{if(R9.lastExit==='touch'&&+getComputedStyle(el).opacity>=.99){window.__r9t.dt=performance.now()-R9.inT;return}if(performance.now()-t1>6000)return;requestAnimationFrame(f)};requestAnimationFrame(f)});
await p.touchscreen.tap(200,420);await p.waitForTimeout(800);
st=await p.evaluate(()=>({t:window.__r9t,st:__mocha.r9.st(),seat:__you().seat,dock:getComputedStyle(document.querySelector('#dock')).opacity}));
ok(st.t&&st.t.dt!=null&&st.t.dt<200,'controls return in under 200 ms',st.t);ok(st.st.calm===0&&st.st.top!=='sitwhile'&&st.st.lastExit==='touch','the touch ends the scene',{calm:st.st.calm,top:st.st.top});ok(st.seat&&st.seat.id===12,'and does not stand you up or walk you off',st.seat);
if(shots)await p.screenshot({path:shots+'-back.png'});
// small things: 10 simulated minutes in the scene, nothing twice within 5 minutes
const sim=await p.evaluate(()=>{const m=__mocha;m.r9.reset();m.r9.enter();const ev=m.r9.sim(600,1);m.r9.exit('test');return ev});
const rep=[];const lastK={};for(const [t,k] of sim){if(lastK[k]!=null&&t-lastK[k]<300)rep.push([k,lastK[k],t]);lastK[k]=t}
ok(sim.length>=3&&!rep.length,'small things happen, none twice in 5 minutes',{events:sim,rep});
// each small thing can really play (where it can)
const kinds=await p.evaluate(()=>{const m=__mocha;const r={};for(const k of ['bird','wave','ferry','snow','gulls','quiet']){m.r9.reset();try{r[k]=m.r9.happen(k)||''}catch(e){r[k]='ERR '+e.message}}return{r,bird:m.r9.st().bird,snow:m.r9.st().snow}});console.log('INFO kinds',JSON.stringify(kinds));
ok(kinds.r.bird&&kinds.bird,'a bird can land',kinds.r.bird);
// standing up pops the scene
let r=await p.evaluate(async()=>{__mocha.r9.enter();__you().stand();await new Promise(r=>setTimeout(r,300));return __mocha.r9.st()});ok(r.calm===0&&r.top!=='sitwhile','standing ends it',{calm:r.calm,top:r.top});
console.log('errs',o.errs);await o.close();console.log(fail?'F9 FAIL '+fail:'F9 ALL PASS');process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(1)});
