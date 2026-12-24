K.job='landmarks';
// the lids over the ferry pier and the Needle's deck look for their pieces in the late groups
V21.tick.push(()=>{const g=LM.parts.dock;if(!g||!LM.parts.needle||LM.lid)return;LM.lid=1;for(const p of FLX.L)if(/^lmcar|^booth/.test(p.id))p.root=g;else if(p.id==='deck')p.root=LM.parts.needle});
// v21 landmarks: what moves
try{LM.cabTick()}catch(e){}
V21.tick.push(LM.fogTick,()=>{const c=camera.position;let d=0;for(const q of LM.nr){const m=q[0],b=m.geometry.boundingSphere,o=b.center,w=Math.hypot(c.x-o.x,c.y-o.y,c.z-o.z)-b.radius<q[1];if(m.visible!==(w===!!q[2])){m.visible=!m.visible;d=1}}if(d)shcDirty('landmarks')});LM.fogP[0].traverse(o=>{if(o.material===PBM.vc&&PBM.vcS)o.material=PBM.vcS});
V21.tick.push(dt=>{const w=byId.wheel;if(w&&w.obj&&Math.hypot(camera.position.x-w.x,camera.position.z-w.z)<230)LM.cabTick()});
// the lift: a white and gold capsule, its twin goes the other way
try{const N=NEL,cap=()=>K.part(()=>{K.cyl('#F4F1EA',0,-.95,0,.8,.42,{n:14});K.cyl('#C9A06A',0,-.68,0,.82,.12,{n:14});K.cyl('#9EC3CF',0,.05,0,.74,1.35,{n:14,open:1});for(let k=0;k<6;k++){const a=k/6*Math.PI*2;K.box('#E9E3D6',Math.cos(a)*.74,.05,Math.sin(a)*.74,.07,1.35,.07,{e:0})}K.cyl('#C9A06A',0,.78,0,.82,.12,{n:14});K.lathe('#F4F1EA',0,.84,0,[[.8,0],[.6,.22],[.2,.32],[0,.34]],14);K.glow('night',1.3,()=>K.cyl('#FFE9B8',0,-.62,0,.6,.04,{n:10}))});
 N.m.material.visible=false;N.m.castShadow=false;N.m.add(cap());const p=N.p,q=toWorld(p,-2.2,0),g=cap();g.position.set(q.x,0,q.z);scene.add(g);LM.cap2=g;
 V21.tick.push(()=>{const k=1-NEL.k,s=k*k*(3-2*k);LM.cap2.position.y=NEL.yb+(NEL.yt-NEL.yb)*s+1.15})}catch(e){console.warn('LM lift',e)}
// the hubcap's glint follows you a little; at night it holds the moon
V21.tick.push(()=>{const g=LM.eye;if(!g)return;const t=byId.troll,dx=camera.position.x-t.x,dz=camera.position.z-t.z;if(dx*dx+dz*dz>3600){g.visible=false;return}g.visible=true;const c=Math.cos(t.ry),s=Math.sin(t.ry),lx=dx*c-dz*s;g.position.x=-1.02+Math.max(-.18,Math.min(.18,lx*.012));g.material.opacity=.55+.4*nightAmt});
// the ferry's foam only while it moves
{let lx=null;V21.tick.push(dt=>{if(!LM.wake)return;const x=ferry.position.x,v=lx==null||dt<=0?0:Math.abs(x-lx)/dt;lx=x;LM.wake.visible=v>.6;LM.wake.scale.z=.6+Math.min(1,v/6)*.6})}
// at dusk they wake one after another
V21.night.push(k=>{const L=[[LM.gN,.22,.32],[LM.gC,.42,.32]];for(const [i,t,a] of L)if(i>=0&&i!=null)glowSet(i,k>t?a*Math.min(1,(k-t)*4):0)});
// ---- boarding: pier, tunnel mouth, car deck, sun deck. Only where he walks; when and whether stays his
LM.dockK=()=>Math.abs(ferry.position.x-FERRY.dockX)<.6;
LM.tun={x:0,z:0,d:0,v:0,in:0};
LM.board=()=>{const q=LM.tun,fx=ferry.position.x,fz=ferry.position.z,m=fx+16;q.in=G.x<m+.5?1:0;q.x=q.in?fx+2.4:m;q.z=fz+(q.in?0:-.5);const r=q.in?0:m-fx-2.4;q.d=Math.hypot(q.x-G.x,q.z-G.z);q.v=clamp((q.d+r)/Math.max(.4,(.097-ferryPh())*FERRY.period),6,13);return q};
V21.floorFn.push({id:'lmtunnel',x0:FERRY.dockX-14,x1:FERRY.dockX+15.5,z0:FERRY.dockZ-2.6,z1:FERRY.dockZ+2.6,f:()=>LM.dockK()?1:NaN});
// ---- the postcard: on the terrace the camera steps back behind you, wide lens, Needle in the left third. Turned to the view once a visit, after that your finger turns it
const LMV={k:0,on:0,done:0,st:0,q:new THREE.Quaternion(),p:new THREE.Vector3(),o:new THREE.Object3D(),R:11.8,Y:5.6,P0:.48,d0:0,b:260};
LM.V=LMV;LENS.cl.lmview=1;
LMV.who=()=>{if(IN.on)return null;const c=CAM.cur,w=camS.mode==='walk',h=byId.hill;if(c&&!(w&&(c.owner==='seat'||c.owner==='sitwhile')&&YOU.seat&&(YOU.seat.s.y0||0)>8))return null;const s=w?YOU:G;return Math.abs(s.x-h.x)<8.3&&Math.abs(s.z-h.z)<4.8&&(w||G.mode==='activity')?s:null};
// yaw (from him to the camera) that puts the Needle's mast in the left third
LMV.aim=(x,z)=>{let y=-2.4;const n=byId.needle;for(let i=0;i<4;i++){const b=Math.atan2(n.x-(x+Math.sin(y)*LMV.R),n.z-(z+Math.cos(y)*LMV.R));y=b-(innerWidth>innerHeight?.27:.105)+Math.PI}return ctlN(y)};
LMV.pose=(x,z,yaw,pit)=>{const V=LMV,s=Math.sin(yaw),c=Math.cos(yaw),r=V.R*(V.d0&&(camS.mode==='walk'||FL.own)?clamp(camS.dist/V.d0,.6,1.6):1),dp=pit-V.P0;let px=x+s*r,pz=z+c*r;const lx=px+64,lz=pz+104,ld=Math.hypot(lx,lz);if(ld<5){px=-64+lx/(ld||1)*5;pz=-104+lz/(ld||1)*5}V.p.set(px,LM.hill.H+V.Y+dp*8,pz);const t=.03-dp*1.1+(camS.mode!=='walk'&&!FL.own?.11:0);V.o.position.copy(V.p);V.o.up.set(0,1,0);V.o.lookAt(px+s*Math.cos(t),V.p.y-Math.sin(t),pz+c*Math.cos(t));return V};
{const h=byId.hill,x=-43.6,z=-110.6,V=LMV,y=V.aim(x,z);V.pose(x,z,y,V.P0);const p=V.p;V21.arrive.hill={you:[x,z],cam:[p.x,p.y,p.z],look:[p.x-Math.sin(y)*60,p.y+1.8,p.z-Math.cos(y)*60],snd:'chickadee'};
 const f=placeCam;placeCam=function(dt){const s=V.who();
  if(s){if(!V.on){V.on=1;V.st=0;V.d0=camS.dist}V.k=Math.min(1,V.k+dt*1.1);
   if(s===YOU&&CAM.cur)V.sy=V.y;else if(s===YOU){if(V.sy!=null){CTL.h=camS.yaw=V.sy;V.sy=null}const j=V.lx!=null&&Math.hypot(s.x-V.lx,s.z-V.lz)>5,lk=T-CTL.lkT<.3,mv=YOU.moving>.05||JOY.x||JOY.y;if(j)V.done=0;if(lk&&!mv||V.tn&&mv){if(V.tn)CTL.h=camS.yaw;V.tn=0;V.done=1}V.st=mv?0:V.st+dt;if(!V.done&&(j||V.st>.3)){V.done=V.tn=1;CTL.h=V.aim(s.x,s.z);CTL.p=V.P0;CTL.lkT=-9;if(j||moCalm()){V.k=1;camS.yaw=CTL.h;camS.pitch=V.P0}}if(V.tn&&Math.abs(ctlN(CTL.h-camS.yaw))<.03)V.tn=0}
  }else{V.k=Math.max(0,V.k-dt*1.4);if(!V.k)V.on=0}
  {const q=camS.mode==='walk'?YOU:G;V.lx=q.x;V.lz=q.z;if(Math.hypot(q.x+43,q.z+112)>34)V.done=0}
  f(dt);if(!V.k)return;const q=s||(camS.mode==='walk'?YOU:G),e=V.k*V.k*(3-2*V.k),h=CAM.cur&&CAM.cur.owner==='sitwhile';if(!h){const m=camS.mode==='follow'&&!FL.own&&s,y=m?V.aim(q.x,q.z):camS.yaw,t=m?V.P0:camS.pitch,w=m?Math.min(1,dt*2.5):1;if(V.y==null||V.k<.03)V.y=camS.yaw,V.pt=camS.pitch;V.y=ctlN(V.y+ctlN(y-V.y)*w);V.pt+=(t-V.pt)*w}V.pose(q.x,q.z,V.y,V.pt);camera.position.lerp(V.p,e);camera.quaternion.slerp(V.o.quaternion,e);skyDome.position.copy(camera.position)};
 const l=lensTick;lensTick=function(dt,top){const on=V.on&&V.who(),L=LENS,f=L.fs;if(!on||L.fb===64)return l(dt,on?'lmview':top);L.fs=58;try{return l(dt,'')}finally{L.fs=f}};
 const b=fsBend;fsBend=function(){if(V.k){const e=V.k*(WEATHER.kind==='fog'?0:WEATHER.kind==='clear'||WEATHER.kind==='cloudy'?1:.55),F=scene.fog;F.near=Math.max(F.near,F.near+(115-F.near)*e);F.far=Math.max(F.far,F.far+(330-F.far)*e)}const r=b.apply(this,arguments);if(V.k)BEND.value.y=Math.max(BEND.value.y,BEND.value.y+(60-BEND.value.y)*V.k);return r};
 {const f=fmGoPlace;fmGoPlace=function(p){if(p&&p.id==='hill')V.lx=1e4;return f.apply(this,arguments)}}
 // the bench: from behind, over your shoulder
 const c=seatCam;seatCam=function(q,i){if((q.y0||0)<8||Math.abs(q.x-h.x)>8.3||Math.abs(q.z-h.z)>4.8)return c.apply(this,arguments);const y=V.aim(q.x,q.z);CAM.push('seat',{prio:1,tx:q.x,ty:q.y0,tz:q.z,dist:10,pitch:V.P0,yaw:y,ease:2,range:[6,16]});V.done=1};
 const g=flGoal;flGoal=function(){g();if(V.on&&camS.mode==='follow'){FLG.y=V.aim(G.x,G.z);FLG.p=V.P0;FLG.d=13}else if(G.mode==='activity'&&!G.ride&&Math.abs(G.x+68)<3&&Math.abs(G.z-45.5)<2.6){FLG.y=2.05;FLG.p=.26;FLG.d=9}}}// at the ferry hut: from the open side, never through the hut
// while he goes aboard or lands you watch from the pier (the follow view would stand in the hull)
{const f=placeCam,C={k:0,x:0,z:0,p:new THREE.Vector3(),o:new THREE.Object3D()};placeCam=function(dt){f(dt);const on=camS.mode==='follow'&&!CAM.cur&&!IN.on&&(G.ride==='ferryq'||G.act&&G.act.bd&&!G.act.onb?G.x<FERRY.dockX+26:G.mode==='travel'&&!G.ride&&G.x<FERRY.dockX+17&&Math.abs(G.z-FERRY.dockZ)<2.6)&&LM.dockK();C.k=clamp(C.k+(on?dt*1.3:-dt*1.5),0,1);if(!C.k)return;if(on){C.x=G.x;C.z=G.z}const e=C.k*C.k*(3-2*C.k);C.p.set(FERRY.dockX+27.5,3.3,FERRY.dockZ+.9);C.o.position.copy(C.p);C.o.lookAt(2*C.p.x-C.x,2*C.p.y-2.1,2*C.p.z-C.z);camera.position.lerp(C.p,e);camera.quaternion.slerp(C.o.quaternion,e);skyDome.position.copy(camera.position)}}
// from up there nobody sees what stands far behind the first streets
V21.hide.push({in:[-80,-20,-150,-98,60],cut:(x,y,z,r)=>r<70&&Math.hypot(x+52,z+119)>(y<6?139:165)});
// the Fogwell's lobby: B39 builds floor 1 as before (lift, stair door, clock, ferns, parcels); its bare floor, panels and few chairs stay out and LM.lobG comes in. Furniture is solid only while floor 1 is shown
{const P=byId.fogwell,f=fwBuild,sf=[[-8.6,-2.3,1],[-3.05,-3.25,-1],[-3.05,-1.35,-1]].map(([x,z,r])=>{const w=toWorld(P,x,z);return[seatAdd('fogwell',-9e3,w.z,r*Math.PI/2+P.ry,'the fire',{tag:'foglobby',y0:FWY[1],h:.58,b:0}),w.x]}),
// the seats keep their numbers (YS.no and Mocha's act hold one); they lie far away while floor 1 is not shown
 solids=n=>{if(n!==1&&YOU.seat&&YOU.seat.s.tag==='foglobby')youStand();for(const [q,x] of sf)if(n===1||!q.occ.some(Boolean))q.x=n===1?x:-9e3;const s=n===1?LM.lobS:[];if((P.solX||[]).length!==s.length){P.solX=s;regrid(P)}};
 fwBuild=function(n){if(n!==1){solids(n);return f(n)}const b=fwB,c=catMerge;let F;try{fwB=function(){const o=b(),{box,pl,lit}=o;o.box=(w,h,d,k,x,y,z,r)=>{if(z>-6.3||w>9||w===1.42)box(w,h,d,k,x,y,z,r)};o.lit=(w,h,d,k,x,y,z,r)=>{if(z>0)lit(w,h,d,k,x,y,z,r)};o.flat=o.hero=()=>{};
   o.pl=(k,w,h,x,y,z,r)=>{if(k!=='mail')return pl(k,w,h,x,y,z,r);pl(k,3.4,1.9,4.2,1.2,-3.415,0);pl('chart',1.7,1.1,-5.5,2.5,-6.6,0);for(const q of [1,7.4*.85])pl('win',1.35,2.2,q,2.55,-6.6,0)};return o};
   catMerge=(L,o)=>c(L.filter(q=>/mns|fig|gfc/.test(q.code)),o);F=f(1)}finally{fwB=b;catMerge=c}
  F.add(LM.lobG);solids(1);return F};
 const d=fwDrop;fwDrop=function(){d.apply(this,arguments);solids(0)}}
