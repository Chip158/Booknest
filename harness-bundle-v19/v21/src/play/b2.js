// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// 10.1 EVERY ARRIVAL IS A PICTURE. V21.arrive[id] = {you:[x,z],cam:[x,y,z],look:[x,y,z],snd} (or KIT's {from,to}); jobs fill it, this table is the stand-in.
// For 2.4 s a camera layer holds the picture (the name card and one sound of the place), you walk the last three steps, then the normal camera takes over.
// A finger ends it at once. Only the camera and your own walker move: nothing of his.
const P21ARR={cabin:{cam:[45,2.8,55],look:[40,4,74],top:11,fov:58,snd:'creak'},market:{you:[-35.8,2.6],cam:[-36,2.8,17],look:[-35,6,-12],top:17,fov:60,snd:'gull'},gumwall:{cam:[-52,2.3,-24.3],look:[-36,1.6,-24.8],snd:'plip'},
 needle:{you:[8.6,-58],cam:[12,2.2,-47.5],look:[6,21,-72],top:47,snd:'elevator'},wheel:{cam:[-52,2.8,40],look:[-84,13,14],top:32,snd:'chime1'},ferry:{cam:[-60,3,53.5],look:[-92,3,45],top:7,snd:'ferry'},
 lighthouse:{cam:[-46,2.8,-76],look:[-64,10,-104],top:29,snd:'foghorn'},troll:{cam:[98,2.4,-42],look:[122,3,-46.5],top:6,snd:'creak'},hill:{cam:[-48,15,-117],look:[8,10,-70],top:49,snd:'chickadee'},
 conservatory:{cam:[107,2.6,64],look:[122,4,82],top:11,snd:'plip'},park:{cam:[74,2.8,34],look:[96,1.5,20],top:9,snd:'bubbles'},square:{cam:[-19,3,20],look:[-31,2.5,35],top:9,fov:60,snd:'chime'},
 station:{cam:[112,2.6,3],look:[140,6,-1],top:15,snd:'chime4'},library:{cam:[27.5,2.4,1],look:[26,5.5,-17],top:13,fov:62,snd:'page'},home:{cam:[37.2,2.6,68],look:[40,4.5,48],top:15,fov:64,snd:'creak'}};
const P21AV={c0:new THREE.Vector3(),c1:new THREE.Vector3(),l0:new THREE.Vector3(),l1:new THREE.Vector3(),cp:new THREE.Vector3(),lp:new THREE.Vector3(),m:new THREE.Vector3()};
function p21Spec(p){const id=p.id,a=V21.arrive[id];let r=null;
  if(a&&a.you&&a.cam&&a.look)r={you:a.you.slice(0,2),cam:a.cam.slice(0,3),look:a.look.slice(0,3),snd:a.snd||null,top:a.top};
  else if(a&&a.from&&a.to){const t=a.to,f=a.from,d=Math.hypot(t[0]-f[0],t[2]-f[2])||1,u=Math.min(4.5,d*.45);r={you:a.you||[f[0]+(t[0]-f[0])/d*u,f[2]+(t[2]-f[2])/d*u],cam:f.slice(0,3),look:t.slice(0,3),snd:a.snd||null}}
  else if(P21ARR[id]){r=JSON.parse(JSON.stringify(P21ARR[id]));r.you=r.you||[r.cam[0],r.cam[2]]}
  else{const d=fmDoor(p);if(d){const sx=-d.nz,sz=d.nx;r={you:[d.wx+d.nx*3.2,d.wz+d.nz*3.2],cam:[d.wx+d.nx*14+sx*1.2,2.3,d.wz+d.nz*14+sz*1.2],look:[d.wx,4.0,d.wz],snd:'bell',shop:1}}}
  if(!r)return null;if(Array.isArray(r.snd))r.snd=r.snd[0];if(r.top==null)r.top=P21ARR[id]&&P21ARR[id].top!=null?P21ARR[id].top:r.shop?(p.h||7)+1.5:null;if(r.fov==null)r.fov=a&&a.fov||(P21ARR[id]&&P21ARR[id].fov)||(p.interior?62:0);// a shop's whole sign fits
  // you stand on the line from the camera to the place, so the picture always has you in its lower middle
  {const c=r.cam,l=r.look,dx=l[0]-c[0],dz=l[2]-c[2],L=Math.hypot(dx,dz)||1,ux=dx/L,uz=dz/L,inF=()=>{const vx=r.you[0]-c[0],vz=r.you[1]-c[2],d=Math.hypot(vx,vz)||1;return(vx*ux+vz*uz)/d>.995&&d>4.5&&d<16};
   if(!inF()||!(walkable(r.you[0],r.you[1])&&youFree(r.you[0],r.you[1])))for(const w of[8,7,9,6.5,10,6,11,5.5,12]){const x=c[0]+ux*w,z=c[2]+uz*w;if(walkable(x,z)&&youFree(x,z)&&!inFoot(x,z,.3)){r.you=[x,z];break}}}
  // the spot must be free ground: else the nearest free point on the line from the camera
  let [x,z]=r.you;if(!(walkable(x,z)&&youFree(x,z))){let ok=null;for(let k=1;k<=12&&!ok;k++)for(const s of[1,-1]){const u=x+(r.cam[0]-x)*k/14*s,v=z+(r.cam[2]-z)*k/14*s;if(walkable(u,v)&&youFree(u,v)){ok=[u,v];break}}if(!ok)ok=fmLand(x,z);if(ok){r.you=ok;r.moved=1}}
  return r}
function p21Go(spec,name){if(!spec)return false;const A=P21AV,[yx,yz]=spec.you,c=spec.cam,l=spec.look,yaw=Math.atan2(l[0]-yx,l[2]-yz);
  // three steps back along the way you face, if that ground is free
  let sx=yx-Math.sin(yaw)*2.1,sz=yz-Math.cos(yaw)*2.1;if(!(walkable(sx,sz)&&youFree(sx,sz))){sx=yx;sz=yz}
  YOU.x=sx;YOU.z=sz;YOU.yaw=yaw;try{visitor.rotation.y=yaw}catch(e){}camS.tx=YOU.x;camS.tz=YOU.z;try{CTL.h=yaw+Math.PI}catch(e){}
  A.c0.set(c[0],c[1],c[2]);A.l0.set(l[0],l[1],l[2]);
  // framing: your feet near the bottom of the picture and the top of the place near its top. A tall place gets a wider lens; you always stay whole
  let fv=0;if(spec.top!=null){const f0=camera.fov||46,Q=Math.PI/180,w=Math.max(1.5,Math.hypot(yx-c[0],yz-c[2])),fe=Math.atan2(navFloor(yx,yz)-c[1],w),D=Math.max(2,Math.hypot(l[0]-c[0],l[2]-c[2])),tp=Math.atan2(spec.top-c[1],D);
   fv=Math.max(f0,innerWidth>innerHeight?0:spec.fov||0,Math.min(innerWidth>innerHeight?58:84,(tp-fe)*1.14/Q));const hv=fv*Q/2,p=Math.min(fe+hv*.84,Math.max(tp-hv*.9,fe+hv*.62));A.l0.y=c[1]+Math.tan(p)*D}
  camS.yaw=yaw+Math.PI;camS.pitch=.3;
  if(V21P.arv&&V21P.arv.f0){camera.fov=V21P.arv.f0;camera.updateProjectionMatrix()}V21P.arv={tk:spec.track||null,f0:fv?camera.fov:0,fv,ok:spec.moved?0:1,t:0,dur:spec.dur||2.4,sx,sz,yx,yz,yaw,name:name||'',pid:spec.p?spec.p.id:'',k:1,end:0,snd:spec.snd,mo:spec.mo||0};
  if(spec.snd)setTimeout(()=>{try{sfx(spec.snd,{x:(c[0]+l[0])/2,z:(c[2]+l[2])/2,g:.7})}catch(e){}},250);
  if(spec.p){let ok=false;try{POP.front=spec.p;ok=popName(spec.p,undefined,true)}catch(e){}if(!ok&&name)setTimeout(()=>{const a=V21P.arv;if(a&&a.pid===spec.p.id&&!(POP.nc.on&&POP.nc.key===spec.p.id))p21Card(name,spec.sub||'',1)},900)}else if(name)p21Card(name,spec.sub||'');return true}
// while the picture holds, no other place's name takes the banner
{const n0=ncShow;ncShow=function(t,s,key){const a=V21P.arv;if(a&&!a.end&&a.pid&&key!==a.pid)return false;return n0.apply(this,arguments)}}
// the name card: small paper on the lower third, 2 s
function p21Card(t,sub,hi){let el=document.getElementById('p21card');if(!el){el=document.createElement('div');el.id='p21card';el.setAttribute('role','status');document.body.appendChild(el)}el.innerHTML=`<b>${esc(t)}</b>${sub?`<small>${esc(sub)}</small>`:''}`;el.classList.remove('on');el.classList.toggle('hi',!!hi);void el.offsetWidth;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),Math.max(2100,String(t).length*70))}
function p21ArvEnd(fast){const a=V21P.arv;if(!a||a.end)return;a.end=1;a.rel=fast?.25:.6;a.rt=0;YOU.x=a.yx;YOU.z=a.yz}
addEventListener('pointerdown',e=>{if(V21P.arv&&!V21P.arv.end&&V21P.arv.t>.15){V21P.arvT=performance.now();p21ArvEnd(true)}},true);
// camera layer: just before the bend centre is taken from the camera (fsBend) the picture is set; it lets go over .6 s into the normal camera
{const b0=fsBend;fsBend=function(){try{const a=V21P.arv;if(a){const A=P21AV,n=performance.now(),dt=Math.min(.25,Math.max(0,(n-(a.pn||n))/1000));a.pn=n;a.t+=dt;let k=1;if(a.end){a.rt+=dt;k=1-wdE(a.rt/a.rel);if(k<=0){V21P.arv=null;k=0}}if(a.f0){camera.fov=a.f0+(a.fv-a.f0)*k;camera.updateProjectionMatrix()}if(!a.end&&a.t>=a.dur)p21ArvEnd(false);
   if(V21P.arv&&k>0){A.cp.copy(camera.position);camera.getWorldDirection(A.m);A.lp.copy(camera.position).addScaledVector(A.m,20);
    if(a.tk)try{a.tk(A.l0)}catch(e){}const dr=wdCalm()?0:Math.min(1,a.t/2.2),c0=A.c0;A.c1.set(c0.x,c0.y,c0.z);A.c1.x+=(A.l0.x-c0.x)*.035*dr;A.c1.z+=(A.l0.z-c0.z)*.035*dr;// a slow push in
    camera.position.lerpVectors(A.cp,A.c1,k);A.l1.lerpVectors(A.lp,A.l0,k);camera.lookAt(A.l1);skyDome.position.copy(camera.position)}}}catch(e){p21E(e,'arv cam');V21P.arv=null}return b0.apply(this,arguments)}}
// your walker takes the last three steps while the picture holds
{const u0=updateYou;updateYou=function(dt,t){const a=V21P.arv;if(a&&!a.end&&a.t>.7){const f=Math.min(1,(a.t-.7)/1.3),e=f*f*(3-2*f);YOU.x=a.sx+(a.yx-a.sx)*e;YOU.z=a.sz+(a.yz-a.sz)*e;YOU.yaw=a.yaw;const r=u0.apply(this,arguments);YOU.moving=f<1?.6:0;try{animateVisitor(t,YOU.moving)}catch(e){}return r}return u0.apply(this,arguments)}}
{const g0=fmGoPlace;fmGoPlace=function(p,why){const ok=g0.apply(this,arguments);try{if(ok&&p&&why!=='quiet'){const s=p21Spec(p);if(s){s.p=p;p21Go(s,p.id==='cabin'?'Your cabin':p.name);if(FM.went)Object.assign(FM.went,{x:s.you[0],z:s.you[1],arv:1})}}}catch(e){p21E(e,'arrive')}return ok}}
// to Mocha: 4 in front of him on open ground, the camera behind you on his face; he turns and waves (a look and a habit, his plan untouched)
{const g0=fmGoMocha;fmGoMocha=function(){if(G.mode==='trip'||IN.on||placeOf&&(()=>{try{const pl=placeOf(G.x,G.z);return pl&&inBuilding(pl,G.x,G.z)}catch(e){return false}})())return g0.apply(this,arguments);
  try{const fy=G.yaw;for(let i=0;i<16;i++){const a=fy+(i%2?1:-1)*Math.ceil(i/2)*.39,d=4-(i>9?1:0),x=G.x+Math.sin(a)*d,z=G.z+Math.cos(a)*d;if(!(walkable(x,z)&&youFree(x,z)))continue;
     if(!fmTele(x,z))break;const ux=YOU.x,uz=YOU.z,yaw=Math.atan2(G.x-ux,G.z-uz),cx=ux-Math.sin(yaw)*5+Math.cos(yaw)*1.9,cz=uz-Math.cos(yaw)*5-Math.sin(yaw)*1.9;
     p21Go({you:[ux,uz],cam:[cx,navFloor(ux,uz)+2.3,cz],look:[G.x,G.y+.5,G.z],dur:2.6,mo:1,track:v=>v.set(G.x*.62+ux*.38,G.y+.5,G.z*.62+uz*.38)},'');FM.went={id:'mocha',x:ux,z:uz,why:'mocha',arv:1};
     setTimeout(()=>p21Body('wave',{turn:2.6}),450);return true}}catch(e){p21E(e,'goM')}return g0.apply(this,arguments)}}
// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// HIS BODY ANSWERS (an overlay on top of what he does): turn toward you, lean in, drift a little closer, one of his own habits (wave, nod, hop, twirl, warm, sigh, sip),
// a squish aside when you walk into him. Drawn after updateMocha; G is read, never written.
function p21Body(k,o){o=o||{};const B=V21P.body=Object.assign({k,t:0,dur:o.dur||3.2,turn:o.turn||3,lean:o.lean||0,near:o.near||0},o);
  try{const V=moV;if(k&&moBD&&moBD[k]!=null){V.b=k;V.bt=0;V.bd=moBD[k]*(k==='nod'||k==='sigh'?1.4:1);V.bs=1;V.bk2=0}}catch(e){}if(o.emo)try{emote(mocha,o.emo,1.8)}catch(e){}return B}
{const u0=updateMocha;updateMocha=function(dt,t){const r=u0.apply(this,arguments);try{const B=V21P.body;if(B&&mocha.visible){B.t+=dt;const e=Math.min(1,B.t/.45)*Math.min(1,Math.max(0,(B.dur-B.t)/.6));
    const dx=YOU.x-G.x,dz=YOU.z-G.z,d=Math.hypot(dx,dz)||1;if(B.t<B.turn&&camS.mode==='walk'&&d<14){const y=Math.atan2(dx,dz)-G.yaw,tg=clamp(Math.atan2(Math.sin(y),Math.cos(y)),-1.2,1.2);body.rotation.y+=(tg-body.rotation.y)*Math.min(1,dt*5)}
    if(B.lean)body.rotation.x+=B.lean*e;if(B.near&&d>1.4&&camS.mode==='walk'){const m=Math.min(B.near,d-1.3)*e;mocha.position.x+=dx/d*m;mocha.position.z+=dz/d*m}
    if(B.t>=B.dur)V21P.body=null}
   // you walk into him: he squishes aside with a small "oop"
   if(camS.mode==='walk'&&mocha.visible&&!G.sleep&&G.mode!=='trip'&&!G.ride){const dx=G.x-YOU.x,dz=G.z-YOU.z,d=Math.hypot(dx,dz);if(d<1.05&&YOU.moving){const now=performance.now();if(now-V21P.oopT>6000){V21P.oopT=now;moV.sv-=2.2;try{sfx('boo',{x:G.x,z:G.z,g:.35,k:1.5})}catch(e){}if(bubbleT<=0)say('oop!',1.2);0}}
     const q=V21P.sq||(V21P.sq={o:0});const want=d<1.15?Math.min(.55,1.15-d):0;q.o+=(want-q.o)*Math.min(1,dt*8);if(q.o>.005){const l=d||1;mocha.position.x+=dx/l*q.o;mocha.position.z+=dz/l*q.o}}}catch(e){p21E(e,'body')}return r}}
