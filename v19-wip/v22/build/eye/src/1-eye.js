// ---- the eye: a camera that shows the town. Camera and drawing only: never writes G.act / G.target / G.mode ----
const eyOK=new URLSearchParams(location.search).get('eye')!=='0',eyT0=performance.now(),eyRMQ=matchMedia('(prefers-reduced-motion: reduce)');
var EYE={ok:eyOK,on:eyOK?1:0,/* on = this block is there (the glass asks for it); fl = the view follows him (the switch in the settings) */fl:eyOK&&SET.eye!==false?1:0,a:0,fov:53,D:8.3,P:.21,sh:.06,lead:.29,turn:.62,side:0,lx:0,lz:0,fs0:LENS.fs,lift:0,lm:null,op:0,up:0,vy:0,rm:0,rmT:-9,hs:null,h1:0,rest:{on:0,t:0,k:0,idle:0,yaw:0,sx:0,n:0,tT:0},go:null,woke:0,err:null,lk:0};
// x, z, height of what is worth seeing, how far away it still counts, weight for the postcard, name, and if it comes and goes: a function (now -> [x,z] or null)
const eyMd=()=>{const d=new Date();return(d.getMonth()+1)*100+d.getDate()},eyTree=()=>{const m=eyMd();return m>=1201||m<=106};
const EYEL=[[6,-72,46,95,3,'needle'],[-84,14,30,80,3,'wheel'],[-46,-8.5,11.5,30,2.4,'market sign'],[-47.5,33,17,34,1.6,'town hall'],[132,0,12,40,1.5,'station'],[-64,-104,20,60,2,'lighthouse'],[40,42,10,26,1.6,'his house'],[40,74,7,24,1.7,'your cabin'],[31,16,15,26,1.6,'cinema'],[30,-62,24,50,1.4,'Fogwell'],[122,-46,9,30,1.4,'troll'],[-30,33,4,18,1.2,'fountain'],[96,22,2,34,1.7,'lake'],[-150,10,14,150,1.1,'the water'],
 [2.7,9.6,9.5,24,2.2,'the tall tree',()=>eyTree()?[2.7,9.6]:null],[-23.6,38.9,9,22,2,'the town tree',()=>eyTree()?[-23.6,38.9]:null],
 [0,0,3,24,1.6,'the tram',()=>{try{const t=__PX.TR;return t&&isFinite(t.x)&&(t.on===undefined||t.on)?[t.x,0]:null}catch(e){return null}}],
 [2.7,5.2,2.6,24,3,'the singers',()=>{const h=hourAt(Date.now());return eyMd()===1224&&h>=17&&h<21.5?[2.7,5.2]:null}]];
const eyA=()=>EYE.fl&&!(LM.V&&(LM.V.k>0||LM.V.who()===YOU))&&camS.mode==='walk'&&!IN.on&&(!CAM.cur||FLLAY[CAM.cur.owner])&&!(STYLE.sx&&STYLE.sx.hold);
const eyBase=()=>{if(!EYE.fl||camS.mode!=='walk'||CAM.cur)return;camS.dist=EYE.D;camS.pitch=CTL.p=EYE.P};
// the scenes that hold the camera without a layer (Krampus): while one runs, this camera only watches
const eyScene=()=>{try{const R=KR.on;return !!(R&&(R.shot||R.cam))||TK.open&&TK.id==='krampus'}catch(e){return false}};
{const f=setCamMode;setCamMode=function(m){const w=camS.mode;LENS.fs=EYE.fs0;const r=f.apply(this,arguments);if(m==='walk')eyBase();eyRestOff();return r}}
// out of a door: the lens is behind him, so he sees the street he steps into (a thumb still held keeps walking straight on: flDoor)
{const f=inLeave;inLeave=function(q){const r=f.apply(this,arguments);eyBase();if(EYE.fl&&camS.mode==='walk'&&!CAM.cur&&q&&q.who==='you'&&q.dir==='out'&&!q.pid&&q.d&&!q.keep){CTL.h=camS.yaw=ctlN(YOU.yaw+Math.PI);CTL.oy=CTL.oyc=CTL.op=CTL.opc=0;FL.sel=0;FL.snap=1;EYE.h1=CTL.h}return r}}
// Settings: "The view follows me". Off is the old camera, exactly
function eySet(v){const E=EYE;v=E.ok&&v?1:0;if(v===E.fl)return;eyRestOff();E.fl=v;E.a=0;E.lift=E.lx=E.lz=E.op=E.up=E.vy=0;E.fx=0;LENS.fs=E.fs0;if(IN.on)try{flRefit();eyRoof(IN.P)}catch(e){}else if(camS.mode==='walk'&&!CAM.cur){FL.sel=0;CTL.oy=CTL.op=0;if(v)eyBase();else{camS.dist=7;CTL.p=CTLD}}}
// ---- walking: the view swings after him by itself, softly; a finger that looks wins for 2.2 s; along a street it lines up with the street; towards the camera nothing turns.
//      A stick held to the side for longer means "across the street", not "round and round": then the turning nearly stops ----
function eyTurn(dt){const E=EYE,C=CTL;if(dt>0){const w=Math.min(20,Math.hypot(YOU.x-(E.px||0),YOU.z-(E.pz||0))/dt);E.rv=(E.rv||0)+(w-(E.rv||0))*Math.min(1,dt*9);E.px=YOU.x;E.pz=YOU.z}const sd=Math.abs(C.jx)>.866*(Math.hypot(C.jx,C.jy)||9);E.side=sd&&STICK.id!==null?Math.min(2,E.side+dt):Math.max(0,E.side-dt*4);if(!E.a||CAM.cur||SET.camHold||T-C.lkT<2.2||V21.hold||E.hs)return;const v=Math.hypot(F2W.vx,F2W.vz);{const push=STICK.id!==null&&!TG.on&&C.jy<-.5&&Math.abs(C.jx)<.6;E.wt=!push?0:E.rv<1.2?Math.min(2,(E.wt||0)+dt):Math.max(0,(E.wt||0)-dt*.7);if(!E.wt)E.ws=0;
   /* pushing straight into a wall: after a moment the view (and with it his way) turns to the open side, so nobody stares at bricks */
   if((E.wt>.7||E.ws)&&!flNearDoor(2.2)){if(!((E.wc=(E.wc||0)-dt)>0)){E.wc=.2;const fy=navFloor(YOU.x,YOU.z)+1.6,ox=YOU.x+Math.sin(C.h)*.9,oz=YOU.z+Math.cos(C.h)*.9,b=a=>flBoom(ox,fy,oz,-Math.sin(C.h+a),0,-Math.cos(C.h+a),9);flNear(YOU.x,YOU.z,fy);const l=b(.8)+b(1.4)*.7,r=b(-.8)+b(-1.4)*.7;E.ws=b(0)>5.5?0:E.ws?E.ws:l>r?1:-1;if(!E.ws)E.wt=0}if(E.ws)C.h=ctlN(C.h+E.ws*Math.min(.75,Math.max(.2,E.wt-.5)*1.5)*dt)}}
  if(!(YOU.moving>.08)||v<1){E.lk=0;return}
  E.lk=Math.min(1,E.lk+dt*2.2);const tn=E.rm?.3:E.turn,q0=clamp((E.side-1.2)*2,0,1),tr=tn+(Math.min(tn,.25)-tn)*q0*q0*(3-2*q0),d=ctlN(Math.atan2(F2W.vx,F2W.vz)+Math.PI-C.h),ad=Math.abs(d);let r=0;
  if(TG.on)r=clamp(d*1.4,-1.2,1.2);// he walks by himself (you tapped a place): the view may come all the way round
  else if(ad<2.25)r=Math.sin(clamp(d,-1.571,1.571))*tr*clamp(v/5,.5,1.25);
  if(ad<.3&&!E.ws){const q=Math.round(C.h/(Math.PI/2))*Math.PI/2,e=ctlN(q-C.h);if(Math.abs(e)<.4)r+=clamp(e*1.4,-.22,.22)}// the streets of this town run north-south and east-west
  C.h=ctlN(C.h+r*E.lk*dt)}
// a scene has turned the view: when it is over and you still stand there, the view goes back to where you looked before
function eyBack(dt){const E=EYE,C=CTL,on=eyScene(),b=E.hs;
  if(on){if(!b)E.hs={h:E.h1,x:YOU.x,z:YOU.z,t:0,lk:C.lkT};else b.t=0;return}
  if(!b){E.h1=C.h;return}
  b.t+=dt;const e=ctlN(b.h-C.h);if(C.lkT>b.lk||b.t>2.4||YOU.moving>.08||Math.hypot(YOU.x-b.x,YOU.z-b.z)>5||Math.abs(e)<.01||!E.a){E.hs=null;E.h1=C.h;return}
  C.h=ctlN(C.h+clamp(e*3,-1.9,1.9)*Math.min(1,b.t*2)*dt)}
// ---- landmarks: the nearer you face something tall, the lower the camera and the higher it looks; standing still in front of it, more ----
const EYEN={k:0,L:null};function eyNeed(yaw,x,z){const hx=-Math.sin(yaw),hz=-Math.cos(yaw);let bw=0,be=0,bl=null;for(const L of EYEL){if(L[2]<9||L[6]&&!L[6]())continue;const dx=L[0]-x,dz=L[1]-z,d=Math.hypot(dx,dz);if(d>L[3]||d<3)continue;const c=(dx*hx+dz*hz)/d,w=clamp((c-.8)/.14,0,1)*clamp((L[3]-d)/(L[3]*.25),0,1);if(!w)continue;const e=Math.atan((L[2]-3)/(d+8));if(w*e>bw*be){bw=w;be=e;bl=L}}
  EYEN.L=bl;EYEN.k=clamp(be-.3,0,.62)*bw;return EYEN}
function eyLift(dt){const E=EYE,still=F2W.idle>.7,n=E.a&&!CAM.cur?eyNeed(camS.yaw,YOU.x,YOU.z):null,need=n?n.k:0,bl=n&&n.L;
  const mx=E.rest.on?.2:still?.36:.15,g=Math.min(need,mx);E.lm=g>.02?bl:null;E.lift+=(g-E.lift)*Math.min(1,dt*(still?1.5:2.4));if(E.lift<.0005)E.lift=0;
  const k=E.lift;E.op=-Math.min(EYE.P-.07,k*.75);E.up=k*7;E.fx=k*46}
{const f=ctlTick;ctlTick=function(dt){const E=EYE;if(E.ok&&E.fl!==(SET.eye!==false?1:0))eySet(SET.eye!==false);if(!E.fl)return f.apply(this,arguments);
  if(T-E.rmT>3||T<E.rmT){E.rmT=T;E.rm=eyRMQ.matches||document.body.classList.contains('calmMo')?1:0}
  E.a=eyA()?1:0;try{eyBack(dt);eyTurn(dt);eyLift(dt);eyRest(dt)}catch(e){E.err=e.message}
  LENS.fs+=((E.a||IN.on?eyFov()+(IN.on?0:E.fx||0):E.fs0)-LENS.fs)*(IN.on||camS.mode!=='walk'?1:Math.min(1,dt*3));const C=CTL,p=C.p,ff=SET.camFollow;if(E.a&&!CAM.cur){C.p=clamp(p+E.op,.06,1.1);C.fT=0;SET.camFollow=false}const p1=C.p;const r=f.apply(this,arguments);SET.camFollow=ff;C.p=C.p===p1?p:C.p;if(!E.hs)E.h1=C.h;return r}}
const eyFov=()=>innerWidth>innerHeight&&innerHeight<560?48:EYE.fov;// (a phone on its side: a little calmer)
{const f=ctlBasis;ctlBasis=function(){const s=SET.camFollow;if(EYE.a)SET.camFollow=false;try{return f.apply(this,arguments)}finally{SET.camFollow=s}}}
// ---- something behind him? Standing still the view may slip a hand's width to the side, tilt, or look past it; it never swings round to his face. Only with his back flat against something: a little further ----
{const f=flPick,A=[0,1,2,5,14,20,21],A2=[0,1,2,3,4,5,8,9,14,20,21],B=[0,1,2,3,4,5,8,9,14,21];flPick=function(yw,pi,D,ox,oy,oz,tx,ty,tz,S){if(EYE.a&&camS.mode==='walk'){FL.mn=6.6;FL.mk=3.2;if(S===FLCS){const a=FL.sel;if(YOU.moving>.08)S=B;else{const w=flReach(ox,oy,oz,tx,ty,tz,yw,pi,D);S=w<3.6?A2:A}if(S.indexOf(a)<0){FL.sel=0;FL.selT=T}}else if(S===FLCW)S=B}return f(yw,pi,D,ox,oy,oz,tx,ty,tz,S)}}
// ---- look-ahead: the aim runs in front of him, so the thumb never pushes him into the blind edge of a narrow phone ----
{const f=flCam;flCam=function(dt){const E=EYE;let tx=0,tz=0,sh=0;const D0=camS.dist;
  if(E.a&&!CAM.cur){const s=Math.sin(camS.yaw),c=Math.cos(camS.yaw),l=F2W.vx*c-F2W.vz*s,p=F2W.vx*s+F2W.vz*c,m=YOU.moving>.08?1:0,L=clamp(l*E.lead,-1.55,1.55)*m;tx=c*L;tz=-s*L;sh=clamp(p/5,0,1)*m;const R=E.rest;if(R.k>.001){tx+=c*R.sx*R.k;tz+=-s*R.sx*R.k}}
  const q=Math.min(1,dt*(E.rest.on?1:2.6)),k=Math.min(1,dt*8);E.lx+=(tx-E.lx)*q;E.lz+=(tz-E.lz)*q;E.vy+=(sh-E.vy)*Math.min(1,dt*2);if(Math.abs(E.lx)+Math.abs(E.lz)>.004){camS.tx+=E.lx*k;camS.tz+=E.lz*k}
  let r=f.apply(this,arguments);if(E.a&&!CAM.cur){const m=Math.min(D0*STYLE.fovK,FL.blkP?5.2:5.8);/* never his back in the lens: what is nearer than that is cut open anyway */if(r<m){r=FL.c=m;v2Near(r)}/* (the cut in front of the lens is made for the new place) */let up=clamp(r/7,.45,1)+E.up;if(E.up>.05){/* looking up at something tall: never so far that his feet leave the picture */const v=camera.fov*Math.PI/360,sp=Math.sin(camS.pitch)*r,cp=Math.cos(camS.pitch)*r,b=Math.atan((1.25+sp)/cp)-v*(.93-2*(E.sh+E.lift*.02));up=Math.max(clamp(r/7,.45,1),Math.min(up,sp-Math.tan(b)*cp))}FL.up=up}return r}}
// whatever is nearer than three and a half units to the lens is not drawn (a beam of a stall, a post, a branch): it used to be two and a half
{const f=v2Near;v2Near=function(D){if(!EYE.a||CAM.cur||IN.on)return f.apply(this,arguments);const w=FL.w0;FL.w0=Math.min(w,D-3.1);try{return f.apply(this,arguments)}finally{FL.w0=w}}}
{const f=flHoldIn;flHoldIn=function(you){if(!EYE.a||CAM.cur||!you)return f.apply(this,arguments);const s=Math.sin(camS.yaw),c=Math.cos(camS.yaw),dx=camS.tx-YOU.x,dz=camS.tz-YOU.z,l=dx*c-dz*s,p=dx*s+dz*c,ml=FL.c*(innerWidth<innerHeight?.16:.2),mp=FL.c*.14+.3,a=clamp(l,-ml,ml)-l,b=clamp(p,-mp,mp)-p;if(a||b){camS.tx+=c*a+s*b;camS.tz+=-s*a+c*b}}}
// the picture sits a little lower on the glass (sky and roofs above, his feet over the thumbs); coming towards you he moves up, so you see the ground before him
{const f=voTarget;voTarget=function(){f.apply(this,arguments);const E=EYE;if(!E.a||VO.tx||VO.ty)return;const h=innerHeight;VO.ty=Math.round(-h*(E.sh+E.lift*.02)+h*.17*E.vy)}}
// ---- arrivals: the picture of a place first, then 1.2 s of soft handover to the walking view, which already looks the same way ----
{const f=p21Go;p21Go=function(){const r=f.apply(this,arguments);if(r&&EYE.fl&&V21.hold&&camS.mode==='walk'){V21.hold.op=0;V21.hold.oy*=.75;CTL.p=EYE.P;eyBase()}return r}}
{const f=p21ArvEnd;p21ArvEnd=function(fast){const a=V21P.arv,was=a&&a.end,r=f.apply(this,arguments);if(a&&!was&&a.end&&EYE.fl){if(!fast)a.rel=1.2;if(a.f0)a.f0=LENS.fs}return r}}
eyBase();
