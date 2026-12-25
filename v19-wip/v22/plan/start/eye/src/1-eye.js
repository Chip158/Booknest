// ---- the eye: camera only
{const Q22=new URLSearchParams(location.search),T22=performance.now();
var EYE={on:Q22.get('eye')!=='0'?1:0,a:0,fov:53,D:8.3,P:.21,sh:.06,lead:.29,turn:.62,lx:0,lz:0,fs0:LENS.fs,lift:0,lw:0,lm:null,op:0,up:0,vy:0,vx:0,st:0,rest:{on:0,t:0,k:0,yaw:0,y0:0,i:0,n:0,tT:0},go:null,err:null,lk:0};
// x, z, height of what you want to see, how far away it still counts, weight for the postcard
const EYL=[[6,-72,46,95,3,'needle'],[-84,14,30,80,3,'wheel'],[-46,-8.5,11.5,30,2.4,'market sign'],[-47.5,33,17,34,1.6,'town hall'],[132,0,12,40,1.5,'station'],[-64,-104,20,60,2,'lighthouse'],[40,42,10,26,1.6,'his house'],[31,16,15,26,1.6,'cinema'],[30,-62,24,50,1.4,'Fogwell'],[122,-46,9,30,1.4,'troll'],[-30,33,4,18,1.2,'fountain'],[96,22,2,34,1.6,'lake'],[-150,10,14,150,1.1,'the water']];
const eyA=()=>EYE.on&&!(LM.V&&(LM.V.k>0||LM.V.who()===YOU))&&camS.mode==='walk'&&!IN.on&&(!CAM.cur||FLLAY[CAM.cur.owner])&&!(STYLE.sx&&STYLE.sx.hold);
const eyBase=()=>{if(!EYE.on||camS.mode!=='walk'||CAM.cur)return;camS.dist=EYE.D;camS.pitch=CTL.p=EYE.P};
{const f=setCamMode;setCamMode=function(m){const w=camS.mode;LENS.fs=EYE.fs0;const r=f.apply(this,arguments);if(m==='walk'&&w!=='walk'||m==='walk')eyBase();eyRestOff();return r}}
{const f=inLeave;inLeave=function(q){const r=f.apply(this,arguments);eyBase();return r}}
{const f=inEnter;inEnter=function(){LENS.fs=EYE.fs0;return f.apply(this,arguments)}}
// ---- walking: the view swings after him by itself, softly; a finger that looks wins for 2.2 s; along a street it lines up with the street; towards the camera nothing turns ----
function eyTurn(dt){const E=EYE,C=CTL;if(!E.a||CAM.cur||SET.camHold||T-C.lkT<2.2||V21.hold)return;const v=Math.hypot(F2W.vx,F2W.vz);if(!(YOU.moving>.08)||v<1){E.lk=0;return}
  E.lk=Math.min(1,E.lk+dt*2.2);const d=ctlN(Math.atan2(F2W.vx,F2W.vz)+Math.PI-C.h),ad=Math.abs(d);let r=0;
  if(TG.on)r=clamp(d*1.4,-1.2,1.2);// he walks by himself (you tapped a place): the view may come all the way round
  else if(ad<2.25)r=Math.sin(clamp(d,-1.571,1.571))*E.turn*clamp(v/5,.5,1.25);
  if(ad<.3&&!IN.on){const q=Math.round(C.h/(Math.PI/2))*Math.PI/2,e=ctlN(q-C.h);if(Math.abs(e)<.4)r+=clamp(e*1.4,-.22,.22)}// the streets of this town run north-south and east-west
  C.h=ctlN(C.h+r*E.lk*dt)}
// ---- landmarks: the nearer you face something tall, the lower the camera and the higher it looks; standing still in front of it, more ----
function eyLift(dt){const E=EYE,x=YOU.x,z=YOU.z,hx=-Math.sin(camS.yaw),hz=-Math.cos(camS.yaw);let bw=0,be=0,bl=null;const still=F2W.idle>.7;
  if(E.a&&(!CAM.cur))for(const L of EYL){if(L[2]<9)continue;const dx=L[0]-x,dz=L[1]-z,d=Math.hypot(dx,dz);if(d>L[3]||d<3)continue;const c=(dx*hx+dz*hz)/d,w=clamp((c-.8)/.14,0,1)*clamp((L[3]-d)/(L[3]*.25),0,1);if(!w)continue;const e=Math.atan((L[2]-3)/(d+8));if(w*e>bw*be){bw=w;be=e;bl=L}}
  const need=clamp(be-.3,0,.62)*bw,mx=E.rest.on?.2:still?.36:.15,g=Math.min(need,mx);E.lm=g>.02?bl:null;E.lift+=(g-E.lift)*Math.min(1,dt*(still?1.5:2.4));if(E.lift<.0005)E.lift=0;
  const k=E.lift;E.op=-Math.min(EYE.P-.07,k*.75);E.up=k*7;E.fx=k*46}
{const f=ctlTick;ctlTick=function(dt){const E=EYE;E.a=eyA()?1:0;if(E.on)try{eyTurn(dt);eyLift(dt);eyRest(dt)}catch(e){E.err=e.message}
  LENS.fs+=((E.a?E.fov+(E.fx||0):E.fs0)-LENS.fs)*(IN.on||camS.mode!=='walk'?1:Math.min(1,dt*3));const C=CTL,p=C.p;if(E.a&&!CAM.cur)C.p=clamp(p+E.op,.06,1.1);const p1=C.p;const r=f.apply(this,arguments);C.p=C.p===p1?p:C.p;return r}}
{const f=flPick,Q=L=>L.filter(i=>Math.abs(FLY[i])<=1.4),A=Q(FLCS),B=Q(FLCW);/* standing still it may look past a wall, but never swing right round to his face */flPick=function(yw,pi,D,ox,oy,oz,tx,ty,tz,S){if(EYE.a&&camS.mode==='walk'){FL.mn=6.6;FL.mk=3.2;S=S===FLCS?A:S===FLCW?B:S}return f(yw,pi,D,ox,oy,oz,tx,ty,tz,S)}}
// ---- look-ahead: the aim runs in front of him, so the thumb never pushes him into the blind edge of a narrow phone ----
{const f=flCam;flCam=function(dt){const E=EYE;let tx=0,tz=0,sh=0;const D0=camS.dist;
  if(E.a&&!CAM.cur){const s=Math.sin(camS.yaw),c=Math.cos(camS.yaw),l=F2W.vx*c-F2W.vz*s,p=F2W.vx*s+F2W.vz*c,m=YOU.moving>.08?1:0,L=clamp(l*E.lead,-1.55,1.55)*m;tx=c*L;tz=-s*L;sh=clamp(p/5,0,1)*m;const R=E.rest;if(R.k>.001){const q=Math.sin((T-R.t)*.12)*.5;tx+=c*R.sx*R.k;tz+=-s*R.sx*R.k}}
  const q=Math.min(1,dt*2.6),k=Math.min(1,dt*8);E.lx+=(tx-E.lx)*q;E.lz+=(tz-E.lz)*q;E.vy+=(sh-E.vy)*Math.min(1,dt*2);if(Math.abs(E.lx)+Math.abs(E.lz)>.004){camS.tx+=E.lx*k;camS.tz+=E.lz*k}
  let r=f.apply(this,arguments);if(E.a&&!CAM.cur){const m=Math.min(D0*STYLE.fovK,FL.blkP?4.6:5.6);/* never his back in the lens: what is nearer than that dissolves anyway */if(r<m)r=FL.c=m;FL.up=clamp(r/7,.45,1)+E.up}return r}}
{const f=flHoldIn;flHoldIn=function(you){if(!EYE.a||CAM.cur||!you)return f.apply(this,arguments);const s=Math.sin(camS.yaw),c=Math.cos(camS.yaw),dx=camS.tx-YOU.x,dz=camS.tz-YOU.z,l=dx*c-dz*s,p=dx*s+dz*c,ml=FL.c*(innerWidth<innerHeight?.16:.2),mp=FL.c*.14+.3,a=clamp(l,-ml,ml)-l,b=clamp(p,-mp,mp)-p;if(a||b){camS.tx+=c*a+s*b;camS.tz+=-s*a+c*b}}}
// the picture sits a little lower on the glass (sky and roofs above, his feet over the thumbs); coming towards you he moves up, so you see the ground before him
{const f=voTarget;voTarget=function(){f.apply(this,arguments);const E=EYE;if(!E.a||VO.tx||VO.ty)return;const h=innerHeight;VO.ty=Math.round(-h*(E.sh+E.lift*.02)+h*.17*E.vy)}}
// ---- the living postcard: hands off for a while (or sitting down), and the screen empties itself; the camera finds a picture with something worth seeing in it and drifts, until you touch it ----
function eyRestOff(){const R=EYE.rest;R.t=0;R.idle=0;if(!R.on)return;R.on=0;R.off=T;document.body.classList.remove('v22rest');if(camS.mode==='walk'&&!CAM.cur){CTL.h=ctlN(camS.yaw);CTL.oy=CTL.oyc=0;camS.dist=clamp(FL.c||EYE.D,6,EYE.D+3);ZM.tgt=EYE.D;CTL.p=EYE.P}}
function eyPick(first){const E=EYE,R=E.rest,x=YOU.x,z=YOU.z,fy=navFloor(x,z),D=11.5*STYLE.fovK/1;let b=-1e9,by=camS.yaw,bs=0;flNear(x,z,fy+1);
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2+.08,r=flReach(x,fy+1.6,z,x,fy+1.2,z,a,.16,D);if(r<D*.86)continue;const hx=-Math.sin(a),hz=-Math.cos(a);let s=r/D*.8-Math.abs(ctlN(a-camS.yaw))*(first?.28:-.1),side=0;
    const o=flBoom(x,fy+2.4,z,hx,.06,hz,26);s+=Math.min(1,o/26)*.9;if(o<5)s-=1.2;
    for(const L of EYL){const dx=L[0]-x,dz=L[1]-z,d=Math.hypot(dx,dz);if(d<5||d>L[3]*1.15)continue;const an=ctlN(Math.atan2(-dx,-dz)-a);if(Math.abs(an)<.3){const fr=Math.min(13,d-3),hy=((L[2]*.62)-fy-2.4)/d,hq=Math.hypot(1,hy),cl=flBoom(x,fy+2.4,z,dx/d/hq,hy/hq,dz/d/hq,fr)>=fr-.1;s+=L[4]*(1-Math.abs(an)/.45)*(cl?1:.12);side+=an*L[4]}}
    if(mocha.visible){const dx=G.x-x,dz=G.z-z,d=Math.hypot(dx,dz);if(d<14&&Math.abs(ctlN(Math.atan2(-dx,-dz)-a))<.22)s+=1.5}
    if(R.last!=null&&Math.abs(ctlN(R.last-a))<.5)s-=1.6;if(s>b){b=s;by=a;bs=side}}
  R.last=R.yaw=by;R.sx=(bs>=0?-1:1)*1.05;R.tT=T+22;R.n++}
function eyRest(dt){const E=EYE,R=E.rest,seat=!!YOU.seat,ok=camS.mode==='walk'&&!IN.on&&!TK.open&&!POP.busy&&!F2U.fan&&STICK.id===null&&!ptrs.size&&!TG.on&&!(YOU.moving>.08)&&!CAM.cur&&!YOU.seat&&!R9.calm&&!document.body.classList.contains('b35fishing');
  if(!ok){if(R.on||R.idle)eyRestOff();R.k=Math.max(0,R.k-dt*1.5);return}
  R.idle=(R.idle||0)+dt;if(!R.on&&R.idle>(seat?3.5:11)){R.on=1;R.t=T;document.body.classList.add('v22rest');R.last=null;R.k0=0;if(!CAM.cur){eyPick(1)}}
  if(!R.on){R.k=Math.max(0,R.k-dt*1.5);return}R.k=Math.min(1,R.k+dt*.45);if(CAM.cur)return;
  if(T>R.tT)eyPick(0);const e=ctlN(R.yaw+Math.sin((T-R.t)*.16)*.06-CTL.h),q=R.k*R.k*(3-2*R.k);CTL.h=ctlN(CTL.h+clamp(e*.7,-.34,.34)*q*dt);CTL.oy=CTL.oyc=0;CTL.p+=(.165-CTL.p)*Math.min(1,dt*.7)*q;camS.dist+=(10.6-camS.dist)*Math.min(1,dt*.5)*q;CTL.lkT=T-3}
addEventListener('pointerdown',()=>{if(EYE.rest.on){eyRestOff();EYE.woke=performance.now()}EYE.rest.idle=0},{capture:true,passive:true});
// ---- sitting down and standing up are movements now, not cuts: his picture glides to the seat in a third of a second with a small dip (only the drawing moves; the seat logic stays as it is) ----
{const Z=EYE.sit={k:1,x:0,z:0,r:0},go=(x,z,r)=>{const dx=x-YOU.x,dz=z-YOU.z;if(Math.hypot(dx,dz)<.05||Math.hypot(dx,dz)>3)return;Z.k=0;Z.x=dx;Z.z=dz;Z.r=ctlN(r-YOU.yaw)};
 const a=youSit;youSit=function(){const x=YOU.x,z=YOU.z,q=YOU.yaw,r=a.apply(this,arguments);if(r&&EYE.on)go(x,z,q);return r};const b=youStand;youStand=function(){const x=YOU.x,z=YOU.z,q=YOU.yaw,r=b.apply(this,arguments);if(EYE.on)go(x,z,q);return r};
 const f=placeCam;placeCam=function(dt){const r=f.apply(this,arguments);if(Z.k<1&&camS.mode==='walk'){Z.k=Math.min(1,Z.k+dt/.34);const e=1-Z.k*Z.k*(3-2*Z.k);visitor.position.x+=Z.x*e;visitor.position.z+=Z.z*e;visitor.position.y+=Math.sin(Z.k*Math.PI)*.1;visitor.rotation.y+=Z.r*e}return r}}
eyBase();EYE.ms=+(performance.now()-T22).toFixed(1);try{EYE.f={eyTurn,eyLift,eyPick};window.__eye=EYE}catch(e){}}
