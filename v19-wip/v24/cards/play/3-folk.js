// THE PEOPLE. Whoever is hit (or called) becomes a player for a while: his legs, arms and face belong to the game, his place in the day waits for him. Passers-by and neighbours are treated alike.
(()=>{try{
const {hy,rnd,pk,rr,wrap,sm,nz,burst,stick,P2,armP,grip,head}=PLY,V=new THREE.Vector3(),X_=()=>window.__PX;
const BY=new Map(),F=PLY.F={on:0,by:BY,A:[],t:0,fT:0,fin:0,st:'',err:0,str:[],ball:null};
const free=PLY.free=(x,z,r=.36)=>walkable(x,z)&&!COL.hit(x,z,r)&&!inFoot(x,z,r);
const fl=PLY.fl=(x,z)=>{try{return navFloor(x,z)}catch(e){return 0}};
const face=PLY.face=(A,eye,mouth,d)=>{try{setFaceB18(A.o,{eye,mouth},d||1)}catch(e){}};
const say=PLY.say=(A,t,d)=>{try{PLY.sayT=T+(d||2.4);PLY.sayA=A;if(window.HAP&&window.HAP.say){if(A.k!=='px')A.o.wh=(A.u.top||1.9)+.25;window.HAP.say(A.k==='px'?A.ref:A.o,t,d||2.4);return}if(A.k==='px')X_().tell(A.ref,t,d||2.4);else npcSay(A.id,t,d||2.6)}catch(e){}};
PLY.bub=()=>!!(kBub&&kBub.t>.3)||T<(PLY.sayT||0)+.3;
const bones=(A)=>{const u=A.u,t=T,R=u.wk.R,y=A.ry,c=Math.cos(y),n=Math.sin(y),e=A.rc*Math.abs(A.rc)*.46;armP(u,{w:A.w,k:A.kk,sc:A.sc,dk:A.dk,rx:(A.lx*n+A.lz*c)*e,rz:-(A.lx*c-A.lz*n)*e});const H=u.head,a=u.arms;
 if(A.sh>0){const s=Math.min(1,A.sh*2.4);H.rotation.y+=Math.sin(t*41)*.5*s;R.ch.rotation.y+=Math.sin(t*41+.6)*.12*s}
 if(A.lg>0&&A.w<.1&&A.kk<0){const s=Math.min(1,A.lg*2),q=Math.sin(t*23+A.ph);R.ch.rotation.x+=(.20+.09*q)*s;R.pv.scale.y*=1+.022*q*s;H.rotation.x-=(.22+.05*q)*s;if(A.sc<.2){a[0].rotation.x+=(-.95-a[0].rotation.x)*s;a[0].rotation.z+=(.28-a[0].rotation.z)*s;if(A.pt){a[1].rotation.x+=(-1.45-a[1].rotation.x)*s;a[1].rotation.z+=(-.05-a[1].rotation.z)*s}else{a[1].rotation.x+=(-.95-a[1].rotation.x)*s;a[1].rotation.z+=(-.28-a[1].rotation.z)*s}}}
 if(A.up>.01){H.rotation.x-=.62*A.up;R.ch.rotation.x-=.16*A.up;a[1].rotation.x+=(-2.45-a[1].rotation.x)*A.up*.95;a[1].rotation.z+=(-.45-a[1].rotation.z)*A.up*.95}
 if(A.wv>0){a[1].rotation.x=-2.75;a[1].rotation.z=.25+Math.sin(t*11)*.35}
 if(A.ln>.01){R.pv.rotation.z+=.36*A.ln*A.ls;H.rotation.z-=.22*A.ln*A.ls}
 if(A.pose)A.pose(u,R,t)};
// ---------- to take somebody and to give him back ----------
PLY.take=(ref,k)=>{let A=BY.get(ref);if(A)return A;const px=k==='px',o=px?ref.g:ref===W?wObj:ref.c.obj,u=o&&o.userData;if(!u||!u.wk||!u.wk.R)return null;
 if(px){const p=ref,X=X_();if(p.role)return null;if(p.mate){const m=p.mate;m.mate=null;m.lead=null;if(m.ps==='seat')return null;p.mate=null;p.lead=null;m.t=4;m.st='idle'}if(p.poi){p.poi.by=null;p.poi=null}if(p.seat){p.seat.occ[p.so]=null;if(p.two)p.seat.occ[1]=null;p.two=0;p.seat=null;if(p.sx){p.x=p.sx[0];p.z=p.sx[1]}p.lx=p.x;p.lz=p.z}
  for(const t of p.th.slice())if(!/dog|leash/.test(t.kind))X.drop(p,t);p.umb=p.lamp=null;p.u.st.umb=0;p.u.st.box=0;p.walk=0;p.side=null;p.hm=null;p.ps=null;p.arm=null;p.wv=0;p.pz=0;p.tilt=0;p.ry1=null}
 else{if(ref===W)return null;const n=ref.n;if(n.sv||n.chat||n.inP||n.hide)return null;/* what he carried is put down */try{const q=X_().OUT&&X_().OUT.get(ref.c.id);if(q&&q.h)while(q.h.th.length)X_().drop(q.h,q.h.th[0])}catch(e){}u.st.box=0}
 A={ref,k:px?'px':'np',o,u,id:px?'px'+ref.i:ref.c.id,x:px?ref.x:ref.n.x,z:px?ref.z:ref.n.z,ry:px?ref.ry:ref.n.ry,vx:0,vz:0,sp:px&&ref.kid?4.7:4.1,kid:px?ref.kid:0,st:'',t:0,dk:0,dt_:0,w:0,wT:0,kk:-1,sc:0,scT:0,rc:0,lx:0,lz:0,ball:0,sh:0,lg:0,up:0,upT:0,ln:0,ls:1,wv:0,ph:rnd()*9,y0:null,tx:0,tz:0,sk:rr(.3,.62),hits:0,n:0,nav:0,cool:0,side:rnd()<.5?1:-1};A.s=o.scale.y||1;
 if(px){ref.role={ply:1,busy:1,sp:null,step:p=>{p.x=A.x;p.z=A.z;p.ry=A.ry;p.y0=A.y0;p.run=hy(A.vx,A.vz)>2.4?1:0;p.lk=A.lk||null},arm:p=>{if(A.on!==0)try{bones(A)}catch(e){plErr(e,'bones')}}}}
 else{const r=ref.r;A.r=r;A.dr=r.drive;A.po=r.post;A.vb=ref.n.verb;ref.n.verb=null;r.drive=(r,dt,t)=>{const st=u.st,v=hy(A.vx,A.vz);r.mv=st.mv=v>.25?1:0;st.pace=Math.max(1,Math.min(4.5,v));st.run=v>2.4?1:0;st.pose=null;st.umb=0;st.look=0;st.fl=0;castTalk(st,kBub&&kBub.k&&kBub.k.obj===r.obj,t)};r.post=()=>{try{bones(A)}catch(e){plErr(e,'bones')}}}
 BY.set(ref,A);F.A.push(A);return A};
PLY.give=A=>{if(!BY.has(A.ref))return;BY.delete(A.ref);const i=F.A.indexOf(A);if(i>=0)F.A.splice(i,1);A.on=0;if(A.k==='px'){const p=A.ref;if(p.role&&p.role.ply){p.role=null;p.y0=null;p.run=0;p.lk=null;p.ps=null;p.st='idle';p.t=.6+rnd()*2;p.life=2;p.poi=null;p.arm=null;if(A.book){try{X_().drop(p,A.book)}catch(e){}}p.u.st.eye='open'}}else{const n=A.ref.n;A.r.drive=A.dr;A.r.post=A.po;A.o.position.y=fl(A.x,A.z);n.pin=0;n.key=null;n.verb=null;n.walk=false}};
// ---------- walking: straight, round what is in the way; long ways on the streets ----------
const go=PLY.go=(A,x,z,far)=>{A.tx=x;A.tz=z;A.sk_=0;A.nav=0;A.gt=0;if(far||hy(x-A.x,z-A.z)>7){const a=A.k==='px'?A.ref.a:A.ref.a;if(a)try{const v=navTo(a,A.x,A.z,x,z,{grass:true});A.nav=v&&v.n>1?1:0}catch(e){A.nav=0}}};
const OF=[0,.45,-.45,.9,-.9,1.4,-1.4,2,-2];
PLY.walk=(A,dt,sp)=>{sp=sp||A.sp;let dx=A.tx-A.x,dz=A.tz-A.z,d=hy(dx,dz);A.gt+=dt;if(d<.18||A.gt>12){A.vx=A.vz=0;return true}
 if(A.nav&&d>3.2){let s=null;try{s=navStep(A.ref.a,A.x,A.z,dt)}catch(e){}if(!s||s.done)A.nav=0;else if(!s.hold){dx=s.x-A.x;dz=s.z-A.z}}
 const h=Math.atan2(dx,dz),l=Math.min(d,sp*dt),R=BY;let ok=0;for(const o of OF){const a=h+o*(A.side||1),nx=A.x+Math.sin(a)*Math.max(.06,l),nz=A.z+Math.cos(a)*Math.max(.06,l);if(!A.nav&&!free(nx,nz,.3)&&free(A.x,A.z,.3))continue;let b=0;const y=hy(nx-YOU.x,nz-YOU.z);if(y<.95&&y<hy(A.x-YOU.x,A.z-YOU.z))b=1;if(!b)for(const q of R.values())if(q!==A&&hy(q.x-nx,q.z-nz)<.72&&hy(q.x-nx,q.z-nz)<hy(q.x-A.x,q.z-A.z)){b=1;break}if(b)continue;const k=l/Math.max(.06,l);A.vx=(nx-A.x)*k/dt;A.vz=(nz-A.z)*k/dt;A.x+=(nx-A.x)*k;A.z+=(nz-A.z)*k;A.ry+=wrap(Math.atan2(A.vx,A.vz)-A.ry)*Math.min(1,dt*11);ok=1;break}
 if(!ok){A.vx=A.vz=0;if((A.sk_+=dt)>.35)return true}return false};
const turn=PLY.turn=(A,x,z,dt,k=9)=>{A.ry+=wrap(Math.atan2(x-A.x,z-A.z)-A.ry)*Math.min(1,dt*k)};
// where does one stand well? In the picture, in the open, with nobody before him and nobody behind him: f units before the player, inside the frame (LD = the lens behind him)
PLY.spot=(A,r0=3.5,r1=9.2,wide=1)=>{const y=F.on?F.y:camS.yaw,s=Math.sin(y),c=Math.cos(y),LD=F.on?5.6:6.2,hf=Math.tan(25*Math.PI/180)*camera.aspect,inn=(x,z)=>{const dx=x-YOU.x,dz=z-YOU.z,f=-(dx*s+dz*c);return[f,(dx*c-dz*s)/((f+LD)*hf)]},O=[];for(const q of BY.values())if(q!==A)O.push([...inn(q.tx||q.x,q.tz||q.z),q.tx||q.x,q.tz||q.z,1]);if(A!==PLY.M&&PLY.M&&PLY.M.on){const m=PLY.M,t=m.tx||[m.x,m.z];O.push([...inn(t[0],t[1]),t[0],t[1],1.7])}
 if(F.on&&F.W)O.push([...inn(F.W.x,F.W.z),F.W.x,F.W.z,2.2]);
 let b=null,bs=-99;for(let i=0;i<44;i++){const f=rr(r0,r1),w=(f+LD)*hf,u=rr(-.80,.80)/(wide>1?1.25:1),x=YOU.x-s*f+c*u*w,z=YOU.z-c*f-s*u*w;if(!free(x,z,.42*wide)||inFoot(x,z,.2))continue;let q=rnd()*.5-hy(x-A.x,z-A.z)*.035+(f<7.2?.3:0)-Math.abs(u)*.15-(Math.abs(u)<(wide>1?.40:.24)&&f<8?(wide>1?1.6:.9):0);for(let k=1;k<6;k++)if(inFoot(YOU.x+(x-YOU.x)*k/6,YOU.z+(z-YOU.z)*k/6,0)){q-=4;break}for(const o of O){const d=Math.abs(o[1]-u),e=Math.abs(o[0]-f),D=hy(o[2]-x,o[3]-z);if(D<1.3*wide)q-=2.4;if(d<.34*Math.max(wide,o[4]))q-=e<2?1.3:e<3.6?.6:.2}if(q>bs){bs=q;b=[x,z]}}return b};
// ---------- the reaction to snow in the face ----------
PLY.react=(A,b,wh)=>{const q=hy(b.vx,b.vz)||1,big=b.r>.2;A.st='hit';A.t=0;A.w=A.wT=0;A.kk=-1;A.scT=0;A.ball=0;A.dt_=0;A.up=0;A.upT=0;A.vx=A.vz=0;A.lx=b.vx/q;A.lz=b.vz/q;A.rc=big?1.35:1;A.hits++;A.wh=wh;A.by=b.by;A.lg=0;A.shk=0;face(A,'closed',wh==='face'?'o':'wobbly',.75);if(big)try{A.u.k.sv-=1.6}catch(e){}};
// what moves in a body, whatever it does
PLY.ease=(A,dt)=>{A.t+=dt;A.dk+=(A.dt_-A.dk)*Math.min(1,dt*(A.dt_>A.dk?15:8));A.w+=(A.wT-A.w)*Math.min(1,dt*(A.wT?9:12));A.sc+=(A.scT-A.sc)*Math.min(1,dt*11);A.up+=(A.upT-A.up)*Math.min(1,dt*5);if(A.rc>0)A.rc=Math.max(0,A.rc-dt*(A.rc>1?1.6:2.1));if(A.kk>=0&&(A.kk+=dt/.46)>1)A.kk=-1;if(A.sh>0)A.sh-=dt;if(A.lg>0)A.lg-=dt;if(A.wv>0)A.wv-=dt;A.ln+=((A.lean>0?1:0)-A.ln)*Math.min(1,dt*(A.lean>0?16:6));if(A.lean>0)A.lean-=dt*2.4;
 if(A.k==='np'){const n=A.ref.n;n.pin=Date.now()+3e3;n.walk=false;n.x=A.x;n.z=A.z;n.ry=A.ry;A.o.position.set(A.x,A.y0!=null?A.y0:fl(A.x,A.z),A.z);A.o.rotation.y=A.ry;if(!A.ace)for(const m of TPROP.umb||[])if(m.visible&&A.u.wk&&m.parent===A.u.wk.R.grip[1])m.visible=false;if(A.ref.c.lod)A.ref.c.lod.y0=A.o.position.y}};
PLY.draws.push(L=>{for(const A of BY.values())if(A.ball>0&&A.on!==0&&grip(A.u,V))L(0,V.x,V.y-.02*A.s,V.z,.145*A.ball,1,0,1,0,1,0)});
// he lets go: from the height of his ear to where he means it
PLY.toss=(A,P,o={})=>{const s=A.s,x=A.x+Math.sin(A.ry)*.4*s-Math.cos(A.ry)*-.0,z=A.z+Math.cos(A.ry)*.4*s,y=(A.y0!=null?A.y0:fl(A.x,A.z))+Math.min(1.75,(A.u.top||1.9)*.86)*s;const b=PLY.launch(A.id,{x,y,z},P,Object.assign({r:.145},o));A.ball=0;A.n++;return b};
}catch(e){plErr(e,'3')}})();
