// ---- KP 1: THE BASKET. KR.ride(to): to = water station cabin square lake library caboose, or nothing: four buttons at the thumb. o.steps = the last round uses the same run with stops ----
const kpKeys=()=>{const k=KEYS_DOWN;CTL.jx=kpC(JOY.x+((k.d||k.arrowright)?1:0)-((k.a||k.arrowleft)?1:0),-1,1);CTL.jy=kpC(JOY.y+((k.s||k.arrowdown)?1:0)-((k.w||k.arrowup)?1:0),-1,1)};
const kpSay=(R,t,s,o)=>{const r=KR.say(t,s,o);R.sayT=performance.now()+Math.max(s||3.2,KL.qt+KL.q.reduce((a,q)=>a+q[1],0))*1e3+600;return r};
// is a ride possible now? '' = yes, else why not
function kpNo(){const p=KR.pos();if(!p||p.hide)return'asleep';if(p.in||IN.on)return'inside';if(camS.mode!=='walk')return'away';const d=KR.dist();return d>7?'far':''}
KR.ride=(to,o)=>{if(KR.on)return false;if(TK.open||V21P.arv||popBusy()&&(KP.try_>0||document.body.classList.contains('talking'))){if(KP.try_>14){KP.try_=0;return false}KP.try_++;if(TK.open)try{talkClose()}catch(e){}if(V21P.arv)p21ArvEnd(true);setTimeout(()=>KR.ride(to,o),140);return true}
 KP.try_=0;const no=kpNo();if(no||KR.busy()){if(no!=='asleep'&&no!=='inside'&&KR.dist()<20)KR.say(KRRIDE.busy);return false}return kpRide(to,o)};
function kpDest(p){const o=[];for(const k in KPTO){const q=KPTO[k];if(Math.hypot(q[1]-p.x,q[2]-p.z)<20)continue;o.push(k)}return o}
function kpRide(to,o){o=o||{};try{if(YOU.seat)youStand()}catch(e){}try{tapStop()}catch(e){}JOY.x=JOY.y=0;const p=KR.pos(),D=kpDest(p),main=['water','station','cabin','square'].filter(k=>D.includes(k)).slice(0,3),rest=D.filter(k=>!main.includes(k)&&k!==KP.lastTo);
 const R=KR.start(o.k||'ride',{btn:o.btn||'Let me down',sec:o.sec||115,kp:1,v:0,s:0,of:0,ph:'turn',pT:0,to:KPTO[to]||o.tg?to:'',tg:o.tg||null,max:4.4,y0:camS.yaw,o,bells:0,at:[],
  you(dt,R){kpKeys();if(R.ph==='turn'||R.ph==='hop')return kpBoard(dt,R);if(R.ph==='off'||R.ph==='bye')return true;YOU.moving=0;return true},
  frame(dt,R){if(camS.mode!=='walk'||IN.on){KR.stop('left');return}R.pT+=dt;kpStep(dt,R)},
  cam(dt,R){kpGuest(dt,R);kpView(dt,R)},
  tap(R){},end(why,R){kpOut(R,why);kpDone(R,why)}});if(!R)return false;
 KR.hold('kp',200);KR.ps=null;kpHush();R.main=main;R.rest=rest;R.a0=Math.atan2(p.x-YOU.x,p.z-YOU.z);R.from={x:YOU.x,z:YOU.z};
 // the place behind him, where the basket comes down to you; if something stands there he turns a little
 for(const a of [0,.5,-.5,1,-1,1.6,-1.6]){const h=R.a0+a,x=p.x-Math.sin(h)*1.95,z=p.z-Math.cos(h)*1.95;if(youFree(x,z)&&kpSeg(YOU.x,YOU.z,x,z,.4)){R.a0=h;R.b=[x,z];break}}if(!R.b)R.b=[YOU.x,YOU.z];
 R.vy=kpBest(p,R.a0,[.6,-.6,.95,-.95,1.35,-1.35,1.8,-1.8,2.3,-2.3,3.1],camS.yaw,7.2,.16);
 kpSay(R,o.first||p21Pick(KRRIDE.up),o.firstS||2.6);try{sfx('creakG',{x:p.x,z:p.z,g:.4})}catch(e){}kpGl(.7,0);
 if(!R.to)R.chipT=.9;return R}
const kpPh=(R,p)=>{R.ph=p;R.pT=0};
// you step behind him, and hop
function kpBoard(dt,R){const v=visitor,[bx,bz]=R.b,dx=bx-YOU.x,dz=bz-YOU.z,d=Math.hypot(dx,dz);if(R.ph==='turn'&&d>.05){const m=Math.min(d,2.9*dt);YOU.x+=dx/d*m;YOU.z+=dz/d*m;const a=d>.4?Math.atan2(dx,dz):R.a0;YOU.yaw+=ctlN(a-YOU.yaw)*Math.min(1,dt*9);YOU.moving=d>.12?.55:0;R.moved=1}else{YOU.moving=0;YOU.yaw+=ctlN(R.a0-YOU.yaw)*Math.min(1,dt*9)}
 if(R.ph==='turn'){v.position.set(YOU.x,navFloor(YOU.x,YOU.z),YOU.z);v.rotation.set(0,YOU.yaw,0)}return true}
function kpStep(dt,R){const o=KR.o,n=krT();
 if(R.chipT>0&&(R.chipT-=dt)<=0){R.chT=5.2;kpChips(R.main.map(k=>[k,KPTO[k][0]]).concat([['?','Surprise me']]),k=>{R.to=k==='?'?kpAny(R):k;R.chT=0})}
 if(R.chT>0&&(R.chT-=dt)<=0){kpChips(null);R.to=kpAny(R)}
 if(R.ph==='turn'){n.verb=null;const k=Math.min(1,dt*6);kpMove(o.position.x,o.position.z,o.rotation.y+ctlN(R.a0-o.rotation.y)*k,dt);if(R.pT>.2&&!R.kn){R.kn=1;kpKnee()}if(R.pT>.85&&(Math.hypot(YOU.x-R.b[0],YOU.z-R.b[1])<.08||R.pT>3)){kpPh(R,'hop');R.in=1;R.f0={x:YOU.x,y:navFloor(YOU.x,YOU.z),z:YOU.z,ry:YOU.yaw};youGesture('hop',.8);try{sfx('swish',{x:YOU.x,z:YOU.z,g:.5})}catch(e){}}return}
 if(R.ph==='hop'){if(R.pT>=.82){kpPh(R,'up');KR.pose('carry');try{sfx('rustle',{x:YOU.x,z:YOU.z,g:.7})}catch(e){}kpBell(()=>kpRing(R))}return}
 if(R.ph!=='off'&&R.ph!=='bye'){YOU.x=o.position.x;YOU.z=o.position.z;YOU.yaw=o.rotation.y}
 if(R.ph==='up'){if(R.pT>.45&&!R.rg){R.rg=1;KR.ring()}if(R.pT>.8){kpGo(R);if(KR.on===R)kpPh(R,'run')}return}
 if(R.ph==='run'){
  if(!R.L){if(R.to)kpGo(R);else return}
  if(R.lap&&!R.out&&R.to){const T=R.tg||KPTO[R.to],w=Math.max(0,R.s-R.lap.in)/KPRING.r;if(!R.X)R.X={e:R.lap.e,s:R.lap.s,tx:T[1],tz:T[2],i:0,b:null};if(kpExitTry(R.X,w)||R.X.b&&w>R.X.b.d-.4)kpLeave(R)}
  if(R.o.tick&&R.o.tick(dt,R)===false)return;
  const done=kpRun(dt,R);kpPass(dt,R);
  if(KR.on!==R)return;if(done){if(R.lap&&!R.out){if(R.to)kpLeave(R);else return}else if(R.o.arrive&&R.o.arrive(R)){}else{kpPh(R,'face');kpBell(null);try{sfx('swish',{x:o.position.x,z:o.position.z,g:.5})}catch(e){}}}return}
 if(R.ph==='face'){const d=R.ta==null?0:ctlN(R.ta-o.rotation.y),m=kpC(d,-3.4*dt,3.4*dt);kpMove(o.position.x,o.position.z,o.rotation.y+m,dt);KP.mv={v:Math.abs(d)>.12?1.1:0};if(Math.abs(d)<.08||R.pT>1.6){KP.mv=null;kpKnee();kpPh(R,'kneel')}return}
 if(R.ph==='kneel'){if(R.pT>.72)kpHopOff(R);return}
 if(R.ph==='off'){if(R.pT>=.7){kpPh(R,'bye');R.off=1;if(R.top0){o.userData.top=R.top0;R.top0=0}const B=krB();if(B)B.guest=0;visitor.userData.st.basket=0;visitor.rotation.set(0,YOU.yaw,0);KR.pose(null);try{sfx('tok',{x:YOU.x,z:YOU.z,g:.4,k:.8})}catch(e){}if(R.o.bye)R.o.bye(R);else kpSay(R,p21Pick(KRRIDE.end),3.6)}return}
 if(R.ph==='bye'){KR.face(YOU.x,YOU.z,dt*5);YOU.yaw=Math.atan2(o.position.x-YOU.x,o.position.z-YOU.z);if(R.pT>(R.o.byeS||.9))KR.stop('done')}}
function kpHopOff(R){const s=kpSpot(),v=visitor;kpPh(R,'off');YOU.x=s[0];YOU.z=s[1];R.j={p:v.position.clone(),q:v.quaternion.clone(),x:s[0],y:navFloor(s[0],s[1]),z:s[1]};YOU.yaw=Math.atan2(KR.o.position.x-s[0],KR.o.position.z-s[1]);v.userData.st.basket=0;youGesture('hop',.7)}
// last thing before the picture: he has moved and is posed, now the guest gets his place on him
function kpGuest(dt,R){const v=visitor;if(R.ph==='hop')kpCarry(Math.min(1,R.pT/.8),R.f0);else if(R.ph==='up'||R.ph==='run'||R.ph==='face'||R.ph==='kneel'){kpCarry(1);if(!R.top0){R.top0=KR.o.userData.top;KR.o.userData.top+=.75}}
 else if(R.ph==='off'&&R.j){const j=R.j,k=kpS(0,.62,R.pT);v.position.set(j.p.x+(j.x-j.p.x)*k,j.p.y+(j.y-j.p.y)*k*k+Math.sin(Math.PI*k)*.45,j.p.z+(j.z-j.p.z)*k);v.quaternion.copy(j.q).slerp(KP.Q.setFromAxisAngle(KP.V[1].set(0,1,0),YOU.yaw),k)}
 else if(R.ph==='bye'){v.position.set(YOU.x,navFloor(YOU.x,YOU.z),YOU.z);v.rotation.set(0,YOU.yaw,0)}
 if(R.o.late)R.o.late(R);
 if(R.photo===1&&R.ph==='run'){R.photo=2;R.pic=kpPhoto()}}
// the angle (seen from him) at which the camera has the most room: base + one of offs; it does not like to go far from where it is now
function kpBest(p,base,offs,now,D,pit){let b=-1e9,r=base;flNear(p.x,p.z,p.y+2);for(const o of offs){let d=0;try{d=flReach(p.x,p.y+2.4,p.z,p.x,p.y+2,p.z,base+o,pit,D)}catch(e){}const c=Math.min(d,D)*1.4-Math.abs(o)*.5-(now==null?0:Math.abs(ctlN(base+o-now))*.45);if(c>b){b=c;r=base+o}}return ctlN(r)}
// from the front while you climb in and for the first steps (one sees both faces), then round to the back and after him
function kpView(dt,R){const o=KR.o,p=o.position,ry=o.rotation.y,calm=wdCalm(),V=R.vw||(R.vw={y:R.y0,k:0,pi:camS.pitch,di:kpC(camera.position.distanceTo(p),5,8),b:0}),run=R.ph==='run'&&R.L;
 let ty=R.vy,dist=7.2,pit=.17,up=1.95,ahead=0,lift=.2,rate=2.9;
 if(run&&R.v>.4)V.k+=dt;const fr=R.vdoor?R.fr||4.2:calm?0:2.5;if(run&&!R.vdoor&&V.k<fr&&R.C&&R.C.d<5)V.k=fr;
 if(R.ph==='face'||R.ph==='kneel'||R.ph==='off'||R.ph==='bye'){ty=R.ta==null?V.y:R.ta+Math.PI+(R.o.off||.3);dist=7.4;pit=.24;up=1.8;lift=.3;rate=R.ta==null?0:1.9}
 else if(run){const back=kpBack(R),b=kpS(fr,fr+2,V.k);if(V.k<=fr+2){const q=kpAt(R.L,R.s+6.6,0,V.q||(V.q=[])),w=R.vdoor,lead=w?Math.atan2(p.x-w[0],p.z-w[1]):Math.hypot(q[0]-p.x,q[1]-p.z)>3?Math.atan2(q[0]-p.x,q[1]-p.z):ry;
    if(!V.sd&&V.k>fr-.4){const f=kpAt(R.L,R.s+6,0,[]),g={x:f[0],y:p.y,z:f[1]};let bs=-1;for(const s of [1,-1]){let m=9;flNear(g.x,g.z,g.y+2);for(const o of [.8,1.6,2.4])try{m=Math.min(m,flReach(g.x,g.y+2.4,g.z,g.x,g.y+2,g.z,f[2]+s*o,.55,7))}catch(e){}if(m>bs){bs=m;V.sd=s}}}
    let d=ctlN(back-lead);if(V.sd&&d*V.sd<0)d+=V.sd*6.2832;ty=lead+d*b;pit=.17+.19*b+.34*Math.sin(Math.PI*b);dist=7.2+.3*b;up=1.95+.3*b;lift=.2-.1*b;ahead=3.4*b;rate=b>0?8:3.2}
   else{ty=back;pit=.36;dist=7.5;up=2.25;lift=.1;ahead=3.4;rate=3}}
 if(R.vdoor&&run&&V.k<=fr){pit=.2;dist=7.8;up=1.9;lift=.25;ahead=0}
 if(R.o.view){const w=R.o.view(R,{ty,pit,dist,up,ahead,lift,rate});if(w)({ty,pit,dist,up,ahead,lift,rate}=w)}
 if(rate)V.y+=ctlN(ty-V.y)*Math.min(1,dt*rate);
 const sm=(k,v,r)=>V[k]=V[k]==null?v:V[k]+(v-V[k])*Math.min(1,dt*r);pit=sm('pi',pit,3);dist=sm('di',dist,2.4);up=sm('up',up,3);ahead=sm('ah',ahead,2.4);lift=sm('li',lift,3);
 const bob=calm||!run?0:Math.abs(Math.sin((o.userData.wk&&o.userData.wk.gp||0)))*.055*Math.min(1,R.v/4.4);
 kpOrbit(dt,R,{yaw:V.y,pit,dist,up,ahead,lift,ry,fov:62,bob});kpGlide(dt)}
const kpAny=R=>{const L=(R.rest.length?R.rest:R.main).filter(k=>k!=='library'||R.rest.length<2||Math.random()<.5);const k=L[Math.floor(Math.random()*L.length)]||'water';KP.lastTo=k;return k};
// the way: once round the fountain when he starts there, else straight on
function kpGo(R){const p=KR.o.position;if(R.lap===undefined){const l=kpLap(p.x,p.z);R.lap=l&&{e:l.e,s:l.s,in:0}||null;if(R.lap){const a=[KPRING.x+Math.sin(l.e)*KPRING.r,KPRING.z+Math.cos(l.e)*KPRING.r];R.L=kpLine([[p.x,p.z],a].concat(kpArc(l.e,l.e+l.s*9.6).slice(1)));R.lap.in=Math.hypot(a[0]-p.x,a[1]-p.z);R.s=0;if(!R.o.first)kpSay(R,KRRIDE.go[0],4.6);R.bells=1;return}if(!R.o.first)kpSay(R,KRRIDE.go[1],2.6)}
 if(!R.to)return;const T=R.tg||KPTO[R.to],N=kpNav(p.x,p.z,T[1],T[2]);R.ta=T[3];if(!N){KR.stop('noway');return}kpSet(R,N)}
function kpSet(R,P){R.L=kpLine(P);R.s=0;R.of=0;R.stop=1;R.max=kpC(R.L.len/42,4.4,5.5);R.half=R.L.len*.45;R.bells=0;R.say1=R.L.len*.62;R.out=1}
function kpLeave(R){const p=KR.o.position,T=R.tg||KPTO[R.to];R.ta=T[3];const w=(R.s-R.lap.in)/KPRING.r,b=R.X&&R.X.b,q=R.lap.e+R.lap.s*Math.max(0,w),P=b&&b.d>w?(w<0?[[p.x,p.z]]:[]).concat(kpArc(q,R.lap.e+R.lap.s*b.d),b.P):kpNav(p.x,p.z,T[1],T[2]);if(!P){KR.stop('noway');return}if(w>=0)P[0]=[p.x,p.z];const v=R.v;kpSet(R,P);R.v=v;R.len0=Math.max(0,5.2-w)*KPRING.r;R.half=R.len0+(R.L.len-R.len0)*.4;R.say1=R.len0+(R.L.len-R.len0)*.62}
// what happens on the way: people, Mocha, one photo, one thought of his
function kpPass(dt,R){const o=KR.o.position,now=performance.now();if((R.fT=(R.fT||0)-dt)<=0){R.fT=.3;const S0=R.seen||(R.seen=new Set());for(const w of kpWho()){const d=Math.hypot(w[0]-o.x,w[1]-o.z);if(d>(w[2]==='mocha'?10:6.5)||S0.has(w[2]))continue;S0.add(w[2]);const quiet=now<(R.sayT||0)||R.hush;if(w[2]==='mocha'){if(!R.mo){R.mo=1;kpWave('mocha',null);R.moQ=1;R.saw=1}}else{kpWave(w[2],quiet||(R.nf||0)>2?null:p21Pick(KRRIDE.folk));if(!quiet){R.nf=(R.nf||0)+1;R.sayT=now+5200}}}
  if(R.moQ&&!R.hush&&now>(R.sayT||0)){R.moQ=0;if(Math.hypot(G.x-o.x,G.z-o.z)<17){kpWave('mocha',R.o.k?'FASTER':p21Pick(KRRIDE.mocha));R.sayT=now+2600}}
  if(!R.saw)try{if(mocha.visible&&G.mode!=='trip'&&Math.hypot(G.x-o.x,G.z-o.z)<30)R.saw=1}catch(e){}}
 if(R.out&&!R.photo&&R.half&&R.s>R.half&&R.nr>1.2&&!R.nophoto)R.photo=1;
 if(R.out&&R.say1&&R.s>R.say1&&now>(R.sayT||0)){R.say1=0;kpSay(R,p21Pick(KRRIDE.mid),5)}}
// the bell: he rings and shouts, whoever is near turns round, waves and answers
function kpRing(R){const now=performance.now();KR.ring();if(R.ph==='run'||R.ph==='up')KR.pose('shout',1.5);R.rings=(R.rings||0)+1;setTimeout(()=>{if(KR.on===R&&(R.ph==='run'||R.ph==='up'))KR.pose('carry')},1500);
 const o=KR.o.position,near=kpWho().map(w=>[Math.hypot(w[0]-o.x,w[1]-o.z),w[2]]).filter(w=>w[0]<11).sort((a,b)=>a[0]-b[0]);if(now-(R.shT||-1e9)<4200)return;R.shT=now;kpSay(R,p21Pick(KRRIDE.shout),2.2);near.forEach((w,i)=>setTimeout(()=>{if(KR.on===R)kpWave(w[1],i?null:p21Pick(w[1]==='mocha'?KRRIDE.mocha:KRRIDE.folk),3)},900+i*160))}
function kpDone(R,why){if(!R.in)return;KR.pass=Math.max(KR.pass,Date.now()+45e3);const far=R.s>14||R.lap&&R.s>10;if(far){KR.mark('rd');try{youRelAdd('krampus',3)}catch(e){}if(R.o.done)R.o.done(R,why);if(R.saw&&!krS().rk.krsaw)try{KR.mark('rk.krsaw');addEntry('Friends',krFill(KRMORE.rideSaw),'',Date.now(),krS().rd<=1)}catch(e){krE(e,'saw')}}if(why==='cancel'&&!R.off)setTimeout(()=>{if(!KR.on&&!TK.open)KR.say(KRRIDE.end[0],3.4)},700);}
// ---- once a frame: he turns to you after a scene, people stop waving; the hop to the ground and the glide of the camera go on when the scene is over ----
V21.tick.push(dt=>{try{kpHook();kpFolkTick(dt);if(KP.fc>0){KP.fc-=dt;if(!KR.on&&KR.H.has('kpbye'))KR.face(YOU.x,YOU.z,dt*5)}}catch(e){krE(e,'kp')}});
{const b0=fsBend;fsBend=function(){try{const dt=Math.min(.1,KR.dt||.016),F=KP.fall;if(F){F.t+=dt;const k=kpS(0,.5,F.t),v=visitor;if(KR.on||k>=1||camS.mode!=='walk'){KP.fall=null;v.rotation.set(0,YOU.yaw,0)}else{v.quaternion.copy(KP.Q.copy(F.q).slerp(KP.Q2.setFromAxisAngle(KP.V[1].set(0,1,0),YOU.yaw),k));const y=v.position.y;v.position.lerpVectors(F.p,KP.V[2].copy(v.position),k);v.position.y=F.p.y+(y-F.p.y)*k*k+Math.sin(Math.PI*k)*.35}}
  if(KP.gl&&!(KR.on&&KR.on.cam)){if(V21P.arv||camS.mode!=='walk')KP.gl=null;else kpGlide(dt)}}catch(e){krE(e,'kp bend');KP.gl=KP.fall=null}const r=b0.apply(this,arguments);if(KR.on&&KR.on.cam&&kBub&&kBub.k.obj)try{// the bubble was placed before the scene moved the camera
  const o=kBub.k.obj,v=o.getWorldPosition(KP.V[7]),b=$('#bubble3'),p=project(v.x,v.y+chTop(o),v.z);bubPos(b,p.x,p.y);b.style.visibility=p.vis?'visible':'hidden'}catch(e){}return r}}
{const f0=fmTele;fmTele=function(){KP.tele=1;if(KP.fall)visitor.rotation.set(0,YOU.yaw,0);KP.fall=KP.gl=null;try{return f0.apply(this,arguments)}finally{KP.tele=0}}}
// what somebody says far away does not take his bubble while you two are busy
{const k0=kSay;kSay=function(k){if(KR.on&&k&&k.obj&&k.id!=='krampus'&&k.id!=='npc')try{const v=k.obj.getWorldPosition(KP.V[7]);if(Math.hypot(v.x-YOU.x,v.z-YOU.z)>15)return}catch(e){}return k0.apply(this,arguments)}}
// the umbrella stays closed in the basket (two hands on the rim), the hood goes up
{const u0=youUmbShow;youUmbShow=function(on){return u0.call(this,on&&!(KR.on&&KR.on.kp&&KR.on.in))}}
// ---- the button in the street ----
const kpNear=(x,z)=>{if(KR.on||!KR.met()||KR.busy()||KP.try_)return 0;const p=KR.pos();if(!p||p.hide||p.in||p.walk||krWaits(Date.now()))return 0;const d=Math.hypot(p.x-x,p.z-z);return d<3?d:0};
V21.act.push({id:'krride',near:kpNear,label:()=>KR.eve&&KR.eve()?'🧺 The last round':'🧺 Climb in the basket',run:()=>KR.eve&&KR.eve()?KR.lastRound():KR.ride()});
