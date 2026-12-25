// ---- KP 2: things that lie about: the lump with the bow, a warm light on a step, a voice from a door ----
function kpCoal(){if(KP.cg)return KP.cg;const P=[],k='#2E2A36',h='#4A4458',r='#D23B2E';for(const q of [[0,.13,0,.15],[.12,.1,.06,.11],[-.11,.1,.03,.12],[.02,.1,-.11,.11],[.03,.23,.02,.1]])P.push({g:'s8',c:P.length%2?h:k,p:[q[0],q[1],q[2]],s:[q[3],q[3]*.86,q[3]*.95],r:[q[0]*9,q[2]*7,1]});
 P.push({g:'t:.185,.022,5,16',c:r,p:[0,.15,0],r:[0,.5,0]},{g:'t:.075,.024,5,12',c:r,p:[-.075,.35,.02],r:[.2,.5,.6],s:[1,.75,1]},{g:'t:.075,.024,5,12',c:r,p:[.08,.35,.02],r:[.2,.5,-.6],s:[1,.75,1]},{g:'s8',c:'#F0705E',p:[0,.33,.03],s:.036});return KP.cg=mergeParts(P,null)}
KP.cl=[];function kpLump(i){let m=KP.cl[i];if(!m){m=KP.cl[i]=new THREE.Mesh(kpCoal(),CHIBI_MAT);m.castShadow=false;m.visible=false;scene.add(m)}return m}
const kpLumps=()=>{for(const m of KP.cl)if(m){m.visible=false;if(m.parent!==scene)scene.add(m)}};
const KPM=new THREE.Matrix4();
// one pool of light that wanders: k 0 = off
function kpLight(x,z,r,k,c){if(KP.pl==null)KP.pl=poolAdd(0,-500,2,'#ffb35a',0);if(KP.pl<0)return;if(k>0){KPM.makeScale(r,1,r);KPM.setPosition(x,navFloor(x,z)+.05,z);POOLS.im.setMatrixAt(KP.pl,KPM);POOLS.im.instanceMatrix.needsUpdate=true;POOLS.im.visible=true}poolSet(KP.pl,k)}
const kpDoor=id=>DOORS.find(d=>d.pid===id&&d.kind!=='gate'&&!d.back)||DOORS.find(d=>d.pid===id);
// somebody at a door says something: the keeper if he is in, else a voice from inside
function kpVoice(d,t,s){let o=KP.vo;if(!o){o=KP.vo=new THREE.Object3D();o.userData.top=1.75;scene.add(o)}o.position.set(d.wx+d.nx*.25,navFloor(d.wx+d.nx*.9,d.wz+d.nz*.9),d.wz+d.nz*.25);o.updateMatrixWorld();const k=keeperAt(d.pid);kSay({id:'npc',name:'',obj:o},t,s||3.6);try{babble(k?k.id:'pippin',t,{obj:o})}catch(e){}}
// ---- KP 3: THE LAST ROUND, Christmas Eve from 16:00, once a year: three lumps, three cold steps, and the third one is yours ----
function kpEve(t){const d=new Date(t||Date.now());return d.getMonth()===11&&d.getDate()===24&&d.getHours()>=16&&krS().ev.eve!==d.getFullYear()}
KR.eve=()=>kpEve();
KR.lastRound=()=>{if(!kpEve())return false;const D=['cafe','bakery'].map(kpDoor),st=D.map(d=>({d,x:d.wx+d.nx*2.5,z:d.wz+d.nz*2.5,ry:Math.atan2(-d.nx,-d.nz),dx:d.wx+d.nx*.62,dz:d.wz+d.nz*.62}));
 st.push({x:40,z:62.55,ry:0,dx:40,dz:65.4,own:1,d:DOORS.find(d=>d.id==='cabin')||kpDoor('cabin')});const E=KRDAY.eve;let i=0,m='go',mt=0,said=0,fly=null,early=false,cue=0,voice=0,kn=0;
 const S1=()=>st[i],drop=R=>{if(fly||S1().down)return;const l=kpLump(i);l.visible=true;fly={t:0,x:l.position.x,y:l.position.y,z:l.position.z,l};early=!cue;kpBig(null);KR.pose('carry');try{sfx('whoosh',{x:l.position.x,z:l.position.z,g:.25})}catch(e){}},
  big=(R,wait)=>kpBig('Drop it',()=>{if(KR.on===R)drop(R)},wait);
 const o={k:'round',btn:'Let me down',sec:300,first:E.ask,firstS:10.5,tg:['',st[0].x,st[0].z,st[0].ry],
  tick(dt,R){mt+=dt;R.hush=1;R.nophoto=i<2||m!=='go';if(R.out&&i===2&&m==='go'&&!R.mid&&R.s>R.L.len*.5){R.mid=1;kpSay(R,KRRIDE.mid[0],6)}R.say1=0;
   const s=S1(),left=R.out?R.L.len-R.s:99;
   if(fly){fly.t+=dt;const k=Math.min(1,fly.t/.6),y=navFloor(s.dx,s.dz);fly.l.position.set(fly.x+(s.dx-fly.x)*k,fly.y+(y-fly.y)*k*k+Math.sin(Math.PI*k)*.55,fly.z+(s.dz-fly.z)*k);fly.l.rotation.set(k*6.28,k*3,0);if(k>=1){fly.l.rotation.set(0,s.ry+Math.PI,0);s.down=1;fly=null;try{sfx('tok',{x:s.dx,z:s.dz,g:.8,k:.7})}catch(e){}p21Puffs(s.dx,y+.1,s.dz,WEATHER.kind==='snow'||S1().own?6:4,.7);KR.bell(.4);if(!s.own)try{KR.heat(s.d.pid,40)}catch(e){}mt=0}}
   if(m==='go'){// on tiptoe for the last steps
    if(left<8.5){R.slow=1.55;R.tip=1;if(!s.b){s.b=1;kpSay(R,[E.steps[0].split('. ...')[0],E.steps[1],E.third][i],i===2?7:i===1?6:3);big(R,left>5.2)}else if(left<5.2&&!s.b2){s.b2=1;if(!s.down&&!fly)big(R,false)}}else{R.tip=0;R.slow=0;
     // a few metres away he stops and listens; then he walks normally, and then he runs again
     if(voice&&R.s>R.hs){if(voice<5.3)R.slow=.001;else if(voice<7)R.slow=1.5;KP.lk=voice<5.3?1:0}}return true}
   R.v=0;KP.mv={v:0};const g=KR.o,p=g.position;YOU.x=p.x;YOU.z=p.z;
   if(m==='wait'){kpMove(p.x,p.z,p.x===undefined?0:g.rotation.y+ctlN(s.ry-g.rotation.y)*Math.min(1,dt*6),dt);if(s.own)s.d.req=Date.now()+1500;
     if(!s.down&&!fly){if(mt>1.5&&!cue){cue=1;kpSay(R,'...now',1.8)}if(mt>5.5)drop(R)}
     else if(s.down&&mt>.45){if(i===0&&early&&!said){said=1;kpSay(R,'...you were right, that was better',2.8);mt=-1.6;return false}m=s.own?'own':'knock';mt=0;kn=0}return false}
   if(m==='knock'){const a=s.d,kx=a.wx+a.nx*1.25,kz=a.wz+a.nz*1.25,dx=kx-p.x,dz=kz-p.z,d=Math.hypot(dx,dz);
     if(!kn&&d>.06){const v=Math.min(d,1.7*dt);kpMove(p.x+dx/d*v,p.z+dz/d*v,g.rotation.y+ctlN(s.ry-g.rotation.y)*Math.min(1,dt*6),dt);KP.mv={v:1.5};mt=0;return false}
     if(!kn){kn=1;KR.pose('knock');mt=0;return false}if(kn===1&&mt>.33){kn=2;try{sfx('knock',{x:a.wx,z:a.wz,g:.9})}catch(e){}}
     if(mt>1.25){KR.pose('carry');kpFlee(R)}return false}
   if(m==='own'){if(mt>.5)return'arrived';return false}return true},
  arrive(R){if(m==='go'){if(R.v>.8)return true;m='wait';mt=0;cue=0;R.tip=0;return true}return false},
  view(R,v){const s=S1(),n=s.d,left=R.out?R.L.len-R.s:99;if(voice&&voice<5.6){R.vw.k=2.3;R.vw.sd=0;return Object.assign(v,{ty:R.fy,pit:.2,dist:7.4,up:1.85,lift:.35,ahead:0,rate:2.6})}
   if(R.in&&!R.off&&R.ph==='run'&&(m!=='go'||left<5.5)){if(s.vy==null)s.vy=kpBest({x:s.x,y:KR.o.position.y,z:s.z},Math.atan2(n.nx,n.nz),[.45,-.45,.8,-.8,.15,1.15,-1.15],camS.yaw,7.8,.3);return Object.assign(v,{ty:s.vy,pit:.3,dist:7.8,up:1.7,lift:.3,ahead:0,rate:2.2})}return null},
  late(R){// the next lump sits on the rim beside you
   const u=KR.o.userData,q=i<3&&!S1().down&&!fly&&R.in&&!R.off&&(R.ph!=='hop')?u.seat:null,l=kpLump(Math.min(i,2));if(q&&q.joint){l.visible=true;l.position.set(q.local[0]+.47,q.local[1]+q.rim-.02,q.local[2]+.05).applyMatrix4(q.joint.matrixWorld);l.quaternion.setFromRotationMatrix(KPM.extractRotation(q.joint.matrixWorld))}
   if(voice){voice+=KR.dt||.016;const s=st[i-1],a=s&&s.d;if(a){kpLight(a.wx+a.nx*1.5,a.wz+a.nz*1.5,2.7,voice<1?0:.9*kpS(1,1.6,voice)*(1-kpS(5,6.2,voice)));if(voice>8)voice=0;if(voice>1.5){if(!s.v){s.v=1;kpVoice(a,KRCOAL.door[i-1],3.4)}else if(voice>5&&!s.w){s.w=1;kpSay(R,i===1?KRCOAL.good[1]:KRCOAL.good[0],4)}}}}},
  bye(R){KR.pose('give');kpLump(2).visible=false;kpSay(R,E.gift,10.8);if(canPut(YOUX.krx)){putItem('krx',0);toast('🪨 a lump of coal with a red bow is in your pocket')}else setTimeout(()=>{if(!KR.on)KR.say(KRMORE.full,4)},9e3);KP.post={t:0,s:0}},byeS:2.6,
  done(R,why){kpLight(0,0,1,0);if(st[2].down){KR.mark('ev.eve');KR.hold('eve',150)}else kpLumps();setTimeout(()=>{if(!KR.on)kpLumps()},9e4)}};
 // away from the door, looking back at it over his shoulder
 const kpFlee=R=>{const p=KR.o.position,s=S1();s.d.req=Date.now()+5200;voice=.01;i++;m='go';mt=0;R.slow=0;const n=S1();R.tg=['',n.x,n.z,n.ry];const N=kpNav(p.x,p.z,n.x,n.z);if(!N){KR.stop('noway');return}kpSet(R,N);R.max=i===2?4.7:5;R.v=.4;R.hs=i===2?3.2:6.5;R.tr=[];R.pt=0;said=0;R.half=R.L.len*.62;const h=kpAt(R.L,R.hs+.8,0,[]);R.fy=kpBest({x:h[0],y:p.y,z:h[1]},Math.atan2(h[0]-s.d.wx,h[1]-s.d.wz),[.3,-.3,.5,-.5,.8,-.8,1.1,-1.1],R.vw.y,7.4,.22)};
 return KR.ride('round',o)};
// he stands across the street until your light goes on
V21.tick.push(dt=>{const P=KP.post;if(!P||KR.on)return;P.t+=dt;const inn=IN.on&&IN.pid==='cabin';if(P.s===0&&P.t>10.5&&!TK.open){P.s=1;KR.pose(null);KR.say(KRDAY.eve.bye,7.5)}else if(P.s===1&&P.t>14){P.s=2;KR.go(42.9,55.9,-.35,()=>{KR.hold('eve',120)})}
 if(P.s<2&&inn&&P.t<10.5){P.s=1;P.t=13}if(P.t>26&&inn&&!P.i)P.i=P.t;if(P.i&&P.t>P.i+6||P.t>104||P.t>16&&KR.dist()>75){KP.post=null;KR.pose(null);KR.free('eve')}});
// the paper of the next morning
LIFE.every(()=>{try{const d=new Date(),y=d.getFullYear();if(d.getMonth()===11&&d.getDate()>=25&&d.getDate()<=27&&(d.getDate()>25||d.getHours()>=6)&&krS().ev.eve===y&&krS().ev.enews!==y){KR.mark('ev.enews');newsPush('visitor',KRNEWS.eve,'square',Date.now(),['krampus'],true)}}catch(e){krE(e,'eve news')}},9000);
