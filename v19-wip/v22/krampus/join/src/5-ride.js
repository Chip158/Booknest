// ==== KRAMPUS PLAY ==== what you do with him, and where he lives: the basket ride, the last round of Christmas Eve, the red caboose, knock and run, rings on his horns. Built on KR (core). Prefix kp. Nothing here writes G.act, G.target or G.mode
// For the others:
//  KR.ride(to)      the basket. to = water station cabin square lake library caboose, or nothing (four buttons at the thumb). Also from an open talk card: it closes the card itself
//  KR.eve()         true on Dec 24 from 16:00 until the last round is done this year (S.kr.ev.eve). KR.lastRound() = the round
//  KR.coal()        knock and run (June to August with ice). KR.rings() = five rings, two horns
//  All of them return true when the scene starts or is about to start, false when it cannot start (then he says why, if you are near). While one runs KR.on.k is ride, round, coal or rings; KR.stop(why) ends it at any time
//  KP.hoops = what hangs on his horns (ten minutes). fl bits used: 8 = all ten houses, 16 = first full house. ev.eve, ev.enews, rk.krsaw, rk.krnews
//  Tests: v22/krampus/play/{ride,round,rings,coal,cab,cabmap,exits,many}.js
await BOOT.r();
// mv = he is moved by a scene (v = metres a second), fall = you hop down to the ground, gl = the camera glides from one picture to the next, fc = seconds he still turns to you, tele = a trip on the map is on its way
const KP={mv:null,fall:null,gl:null,fc:0,tele:0,try_:0,lastTo:'',folk:new Map(),V:Array.from({length:8},()=>new THREE.Vector3()),Q:new THREE.Quaternion(),Q2:new THREE.Quaternion()};
const kpS=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},kpC=(v,a,b)=>v<a?a:v>b?b:v,kpHit=(x,z,r)=>!walkable(x,z)||!!COL.hit(x,z,r)||!!inFoot(x,z,r*.6);
function kpHook(){const r=KRC.lod;if(!r||!r.T||!r.kr||r.kp)return;r.kp=1;const d0=r.drive;r.drive=function(r,dt,t){d0.apply(this,arguments);const M=KP.mv,st=r.obj.userData.st;if(!st)return;if(!M){const q=r.mv&&TSPD.krampus>3.6?1:0;if(q||r.kpr){st.run=q;r.kpr=q}return}r.kpr=1;r.mv=st.mv=M.v>.15?1:0;st.run=M.v>2.9?1:0;st.pace=Math.max(.7,M.v)}}
function kpMove(x,z,ry,dt){const n=krT(),o=KR.o,f=navFloor(x,z),d=f-o.position.y,y=dt&&Math.abs(d)<.7?o.position.y+d*Math.min(1,dt*10):f;n.x=n.w.x=x;n.z=n.w.z=z;n.ry=n.w.ry=ry;n.walk=false;n.hide=n.w.hide=false;n.inP=n.w.inP=null;o.position.set(x,y,z);o.rotation.y=ry;o.visible=true;KRC.lod.y0=y}
// ---- a line a big fellow can run along: corners rounded, away from posts and trunks where there is room, one point every quarter of a metre ----
function kpLine(P,r0){const A=[];for(const p of P){const q=A[A.length-1];if(!q||Math.hypot(p[0]-q[0],p[1]-q[1])>.3)A.push([p[0],p[1]])}if(A.length<2)A.push([A[0][0]+.3,A[0][1]]);
 const L=[A[0]];for(let i=1;i<A.length-1;i++){const a=A[i-1],b=A[i],c=A[i+1],u=Math.hypot(b[0]-a[0],b[1]-a[1]),v=Math.hypot(c[0]-b[0],c[1]-b[1]);let r=Math.min(r0||2.6,u*.5,v*.5);
  for(let k=0;k<4;k++,r*=.55){const s=[b[0]+(a[0]-b[0])/u*r,b[1]+(a[1]-b[1])/u*r],e=[b[0]+(c[0]-b[0])/v*r,b[1]+(c[1]-b[1])/v*r],Q=[];let ok=1;for(let j=0;j<=8;j++){const t=j/8,w=1-t,x=w*w*s[0]+2*w*t*b[0]+t*t*e[0],z=w*w*s[1]+2*w*t*b[1]+t*t*e[1];Q.push([x,z]);if(kpHit(x,z,.62))ok=0}if(ok||k===3){L.push(...Q);break}}}
 L.push(A[A.length-1]);
 const X=[L[0][0]],Z=[L[0][1]];let need=.25;for(let i=1;i<L.length;i++){let ax=L[i-1][0],az=L[i-1][1];const bx=L[i][0],bz=L[i][1];let l=Math.hypot(bx-ax,bz-az);while(l>=need){const k=need/l;ax+=(bx-ax)*k;az+=(bz-az)*k;X.push(ax);Z.push(az);l-=need;need=.25}need-=l}
 // step aside for what stands close to the line (.95 m is what he needs), softly in and softly out
 const n=X.length,O=new Float32Array(n),H=new Float32Array(n);for(let i=3;i<n-3;i++){if(!kpHit(X[i],Z[i],.95))continue;const dx=X[i+1]-X[i-1],dz=Z[i+1]-Z[i-1],l=Math.hypot(dx,dz)||1;let b=0;for(const r of [.95,.75]){for(const o of [.3,-.3,.6,-.6,.9,-.9,1.2,-1.2,1.5,-1.5])if(!kpHit(X[i]-dz/l*o,Z[i]+dx/l*o,r)){b=o;break}if(b)break}O[i]=b}
 for(let i=0;i<n;i++){let m=0;for(let j=Math.max(0,i-5);j<=Math.min(n-1,i+5);j++)if(Math.abs(O[j])>Math.abs(m))m=O[j];H[i]=m*Math.min(1,i/8,(n-1-i)/8)}
 const X2=X.slice(),Z2=Z.slice();for(let i=1;i<n-1;i++){let s=0,c=0;for(let j=Math.max(0,i-6);j<=Math.min(n-1,i+6);j++){s+=H[j];c++}s/=c;if(Math.abs(s)<.01)continue;const dx=X[i+1]-X[i-1],dz=Z[i+1]-Z[i-1],l=Math.hypot(dx,dz)||1;X2[i]=X[i]-dz/l*s;Z2[i]=Z[i]+dx/l*s}
 return{X:X2,Z:Z2,n,len:(n-1)/4}}
// the point s metres along the line, o metres to the right of it; q[2] = the way the line goes there
function kpAt(L,s,o,q){const f=kpC(s*4,0,L.n-1.001),i=Math.floor(f),k=f-i,j=Math.min(L.n-1,i+3),h=Math.max(0,i-2),dx=L.X[j]-L.X[h],dz=L.Z[j]-L.Z[h],l=Math.hypot(dx,dz)||1;q=q||[];q[0]=L.X[i]+(L.X[i+1]-L.X[i])*k-dz/l*(o||0);q[1]=L.Z[i]+(L.Z[i+1]-L.Z[i])*k+dx/l*(o||0);q[2]=Math.atan2(dx,dz);return q}
const kpNav=(ax,az,bx,bz)=>{const r=navBuild(ax,az,bx,bz,null,{},navMask(null)),o=[];if(!r.ok)return null;for(let i=0;i<r.n;i++)o.push([r.P[2*i],r.P[2*i+1]]);for(let i=0;i<r.n;i++)if(r.F[i]&NF.IN)return null;return o};
const kpLen=P=>{let l=0;for(let i=1;i<P.length;i++)l+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return l};
const kpSeg=(ax,az,bx,bz,r)=>{const n=Math.ceil(Math.hypot(bx-ax,bz-az)/.35);for(let i=0;i<=n;i++)if(kpHit(ax+(bx-ax)*i/n,az+(bz-az)*i/n,r))return false;return true};
// everybody who is out in the street right now: [x, z, id, height of the eyes]
function kpWho(){const L=[];for(const T of TOWN.set){const n=T.n,o=T.c.obj;if(T.c.id==='krampus'||n.hide||n.away||n.inP||!o.visible)continue;L.push([n.x,n.z,T.c.id])}try{if(mocha.visible&&G.mode!=='trip')L.push([G.x,G.z,'mocha'])}catch(e){}try{if(wObj.visible&&!W.inside)L.push([W.x,W.z,'wendell'])}catch(e){}return L}
// ---- they see you ride by: turn, wave, and one of them says something ----
function kpWave(id,line,sec){if(id==='wendell'){if(line)try{wSay(line,2.6)}catch(e){}return true}const c=CASTB[id],n=TN[id],now=performance.now();if(id==='mocha'){try{p21Body('wave',{turn:3})}catch(e){}if(line)try{say(line,2.6)}catch(e){}return true}if(!c||!c.obj)return false;
 if(!KP.folk.has(id)&&n&&!n.chat&&!(TK.open&&TK.id===id)){const o={t:now+(sec||2.6)*1e3,v:n.verb,k:n.walk,ry:n.ry,pin:n.pin};if(n.walk){n.walk=false}n.pin=Date.now()+(sec||2.6)*1e3+200;n.verb='wave';KP.folk.set(id,o)}if(line)npcSay(id,line,2.6);return true}
function kpFolkTick(dt){if(!KP.folk.size)return;const now=performance.now();for(const [id,o] of KP.folk){const n=TN[id];if(!n){KP.folk.delete(id);continue}const p=KR.o.position,a=Math.atan2(p.x-n.x,p.z-n.z);n.ry+=ctlN(a-n.ry)*Math.min(1,dt*5);const g=CASTB[id].obj;if(g&&!n.walk)g.rotation.y=n.ry;if(now>o.t){KP.folk.delete(id);if(n.verb==='wave')n.verb=o.v;n.pin=0;if(o.k)n.key=null;else n.ry=o.ry}}}
// ---- the things on the glass ----
{const st=document.createElement('style');st.textContent=`body.kron #chatwrap,body.kron #joy:not(.live),body.kron #near,body.kron #zoom,body.kron #emoteBtn,body.kron #flSat,body.kron #flDots,body.kron #labels,body.kron .cabChip{display:none!important}
#kpch{position:fixed;left:16px;right:100px;bottom:calc(92px + env(safe-area-inset-bottom));z-index:31;display:none;flex-wrap:wrap;gap:8px;max-width:330px}#kpch.on{display:flex}#kpch button,#kpbig{font:700 15px ui-rounded,system-ui,sans-serif;border:1px solid #CDB48E;background:#FFF6E6;color:#3A2A22;box-shadow:0 3px 0 rgba(58,42,34,.16);border-radius:24px;min-height:48px;padding:10px 14px}#kpch button{flex:1 1 40%;white-space:nowrap}
#kpbell{position:fixed;right:16px;bottom:calc(92px + env(safe-area-inset-bottom));z-index:31;display:none;width:72px;height:72px;border-radius:50%;border:1px solid #CDB48E;background:#FFF6E6;box-shadow:0 4px 0 rgba(58,42,34,.18);font-size:32px;line-height:70px;text-align:center;padding:0}#kpbell.on{display:block}#kpbell:active{transform:translateY(3px);box-shadow:0 1px 0 rgba(58,42,34,.18)}
#kpbig{position:fixed;left:50%;bottom:calc(184px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:31;display:none;font-size:18px;padding:16px 30px;min-height:60px;border-radius:30px;background:#C2453A;border-color:#8E2C25;color:#FFF6E6;box-shadow:0 4px 0 rgba(90,24,20,.4)}#kpbig.on{display:block}#kpbig.wait{background:#FFF6E6;color:#8A7262;border-color:#CDB48E;box-shadow:0 3px 0 rgba(58,42,34,.16)}#kpbig:active{transform:translate(-50%,3px)}
body.kron.panelOpen #krout,body.kron.panelOpen #kpch,body.kron.panelOpen #kpbell,body.kron.panelOpen #kpbig,body.kron.msgOpen #krout,body.kron.msgOpen #kpch,body.kron.msgOpen #kpbell,body.kron.msgOpen #kpbig{visibility:hidden}
@media (orientation:landscape) and (max-height:520px){#kpbig{bottom:calc(20px + env(safe-area-inset-bottom))}#kpch{max-width:320px}}`;document.head.appendChild(st)}
function kpEl(id,tag){let e=document.getElementById(id);if(!e){e=document.createElement(tag||'button');e.id=id;document.body.appendChild(e);for(const k of ['pointerdown','touchstart'])e.addEventListener(k,x=>x.stopPropagation(),{passive:true})}return e}
function kpChips(L,cb){const e=kpEl('kpch','div');e.textContent='';if(L)for(const [k,l] of L){const b=document.createElement('button');b.textContent=l;b.dataset.k=k;b.onclick=x=>{x.stopPropagation();kpChips(null);cb(k)};e.appendChild(b)}e.classList.toggle('on',!!L)}
function kpBell(f){const b=kpEl('kpbell');b.textContent='🔔';b.setAttribute('aria-label','ring the bells');b.onclick=e=>{e.stopPropagation();f&&f()};b.classList.toggle('on',!!f)}
function kpBig(l,f,wait){const b=kpEl('kpbig');if(l)b.textContent=l;b.onclick=e=>{e.stopPropagation();f&&f()};b.classList.toggle('wait',!!wait);b.classList.toggle('on',!!l)}
const kpUi=()=>{kpChips(null);kpBell(null);kpBig(null)};
// ---- the camera of all scenes: it goes round them (yaw = where it stands, seen from him), looks a little ahead, comes closer when a wall is in the way, and glides from one picture into the next ----
function kpGlide(dt){const g=KP.gl;if(!g)return;g.t+=dt;const k=kpS(0,g.d,g.t);if(k>=1){KP.gl=null;return}camera.position.lerpVectors(g.p,KP.V[0].copy(camera.position),k);camera.quaternion.copy(KP.Q.copy(g.q).slerp(KP.Q2.copy(camera.quaternion),k));if(g.f){camera.fov=g.f+(camera.fov-g.f)*k;camera.updateProjectionMatrix()}skyDome.position.copy(camera.position)}
const kpGl=(d,f)=>{KP.gl=wdCalm()&&d>.7?null:{t:0,d,p:camera.position.clone(),q:camera.quaternion.clone(),f:f?camera.fov:0}};
// o: yaw, pit, dist, up (height of the middle over the floor), ahead (metres to look ahead, along ry), lift, fov
function kpOrbit(dt,R,o){const p=o.at||KR.o.position,C=R.C||(R.C={d:o.dist,f:camera.fov,x:p.x,y:p.y,z:p.z,lk:0,lp:0,h:CTL.h,pp:CTL.p,idle:9});
 // the thumb looks round and the view comes back by itself; the left stick looks, too
 const dl=ctlN(CTL.h-C.h),dp=CTL.p-C.pp;if(Math.abs(dl)>1e-4||Math.abs(dp)>1e-4){C.idle=0;C.lk=kpC(C.lk+dl,-(o.look||2.6),o.look||2.6);C.lp=kpC(C.lp+dp,-.35,.6)}else C.idle+=dt;if(C.idle>1.7&&!ptrs.size){const k=Math.min(1,dt*1.8);C.lk-=C.lk*k;C.lp-=C.lp*k}
 const e=Math.min(1,dt*14);C.x+=(p.x-C.x)*e;C.z+=(p.z-C.z)*e;C.y+=(p.y-C.y)*Math.min(1,dt*5);if(Math.hypot(p.x-C.x,p.z-C.z)>3){C.x=p.x;C.z=p.z;C.y=p.y}
 const yaw=o.yaw+C.lk,up=C.y+o.up;let pit=kpC(o.pit+C.lp,.06,1.15);flNear(C.x,C.z,up);let w=o.dist,px=0,bc=-9;
 // something in the way: look over it from higher up before coming closer
 for(let i=0;i<5;i++){let q=o.dist;try{q=flReach(C.x,up+.4,C.z,C.x,up,C.z,yaw,Math.min(1.2,pit+i*.17),o.dist)}catch(e){}const c=q-i*1.15;if(!i||c>bc){bc=c;w=q;px=i*.17}if(q>o.dist*.78)break}C.px=(C.px||0)+(px-(C.px||0))*Math.min(1,dt*(px>(C.px||0)?7:1.5));pit=Math.min(1.2,pit+C.px);w=Math.max(3.4,w);C.d+=(w-C.d)*Math.min(1,dt*(w<C.d?11:1.6));
 const cp=Math.cos(pit),k=Math.max(0,1-Math.abs(ctlN(yaw-(o.ry==null?yaw:o.ry)-Math.PI))/.95),a=(o.ahead||0)*k,sx=Math.sin(o.ry||0),cz=Math.cos(o.ry||0),b=o.bob||0;
 camera.position.set(C.x+Math.sin(yaw)*cp*C.d,Math.max(navFloor(C.x,C.z)+.7,up+Math.sin(pit)*C.d)+b,C.z+Math.cos(yaw)*cp*C.d);camera.lookAt(C.x+sx*a,up+(o.lift||0)+b*.6,C.z+cz*a);
 C.f+=((o.fov||60)-C.f)*Math.min(1,dt*2.6);camera.fov=innerWidth>innerHeight?Math.min(C.f,50):C.f;camera.updateProjectionMatrix();C.h=CTL.h=ctlN(yaw);C.pp=CTL.p=kpC(CTL.p,.12,1.1);camS.yaw=CTL.h;CTL.oy=CTL.oyc=0}
// ---- a photo of the two from the front, by itself ----
function kpPhoto(){const p=KR.o.position,h=KR.o.rotation.y,C=camera,V=KP.V,kp=V[5].copy(C.position),kq=KP.Q2.copy(C.quaternion).clone(),f=C.fov,m=C.projectionMatrix.clone();let best=null;
 for(const a of [.3,-.3,.65,-.65,1,-1]){const x=p.x+Math.sin(h+a)*4.3,z=p.z+Math.cos(h+a)*4.3;if(kpSeg(p.x+Math.sin(h+a)*1.4,p.z+Math.cos(h+a)*1.4,x,z,.3)){best=[x,z];break}}if(!best)return false;
 let pid=null;const t0=toast,q0=placeOf;try{C.position.set(best[0],p.y+1.75,best[1]);C.lookAt(p.x,p.y+2.12,p.z);C.fov=50;C.updateProjectionMatrix();C.updateMatrixWorld();toast=function(){};pid=youPhoto()}catch(e){krE(e,'photo')}finally{toast=t0;placeOf=q0;C.position.copy(kp);C.quaternion.copy(kq);C.fov=f;C.updateProjectionMatrix();C.updateMatrixWorld()}
 if(pid){p21Flash();p21Print(pid)}return!!pid}
// ---- you, in the basket and out of it ----
const kpKnee=()=>KR.pose('kneel',0,{});
function kpCarry(k,from){const B=krB(),v=visitor;v.visible=true;if(B){B.carry(v,k==null?1:k,from);if(k==null||k>.6){const u=v.userData,w=u.wk;if(u.legs&&w&&w.R)for(const i of [0,1]){u.legs[i].rotation.set(-1.25,0,0);if(w.R.shin&&w.R.shin[i])w.R.shin[i].rotation.set(1.15,0,0)}v.position.addScaledVector(KP.V[3].set(0,0,1).applyQuaternion(v.quaternion),.1)}v.userData.st.basket=k==null||k>.55?1:0}else{const o=KR.o,t=KR.top(),a=o.rotation.y,s=kpS(0,1,k==null?1:k),x=o.position.x-Math.sin(a)*.38*t/2.3,y=o.position.y+t*.42,z=o.position.z-Math.cos(a)*.38*t/2.3;v.position.set(from?from.x+(x-from.x)*s:x,(from?from.y+(y-from.y)*s:y)+Math.sin(Math.PI*(k==null?1:k))*.7,from?from.z+(z-from.z)*s:z);v.rotation.set(0,a,0)}}
// a free place beside him, behind him first (that is where the basket is)
function kpSpot(d){const p=KR.o.position,h=KR.o.rotation.y,W=kpWho();for(const r of [d||1.75,1.5,2.2])for(const a of [2.5,-2.5,3.14,1.8,-1.8,1.2,-1.2,.5,-.5]){const x=p.x+Math.sin(h+a)*r,z=p.z+Math.cos(h+a)*r;if(youFree(x,z)&&!inFoot(x,z,.35)&&Math.abs(navFloor(x,z)-p.y)<.45&&!W.some(w=>Math.hypot(w[0]-x,w[1]-z)<.8))return[x,z]}const q=fmLand(p.x,p.z);return q||[p.x,p.z]}
// whatever happened: you stand on free ground, he puts nothing on his back, walking, camera and buttons are yours
function kpOut(R,why){const B=krB(),v=visitor,u=v.userData,up=R.in&&!R.off;kpUi();KP.mv=null;if(B)B.guest=0;if(u.st)u.st.basket=0;KP.gl=null;
 if(R.top0){KR.o.userData.top=R.top0;R.top0=0}const c=camera.position.clone(),q=camera.quaternion.clone(),yaw=camS.yaw;if(R.in||R.off||R.moved){if(!R.off){const s=kpSpot();YOU.x=s[0];YOU.z=s[1]}YOU.yaw=Math.atan2(KR.o.position.x-YOU.x,KR.o.position.z-YOU.z)}YOU.moving=0;try{F2W.vx=F2W.vz=0;tapStop()}catch(e){}JOY.x=JOY.y=0;
 const vp=v.position.clone(),vq=v.quaternion.clone();v.rotation.set(0,YOU.yaw,0);v.position.set(YOU.x,navFloor(YOU.x,YOU.z),YOU.z);v.visible=camS.mode==='walk';
 if(KP.tele||IN.on||camS.mode!=='walk'){KR.H.delete('kp');return}camS.tx=YOU.x;camS.tz=YOU.z;camS.ty=navFloor(YOU.x,YOU.z)+1.2;CTL.h=ctlN(yaw);CTL.p=.42;camS.yaw=yaw;camS.pitch=.42;CTL.bOn=0;FL.snap=1;
 if(up)KP.fall={t:0,p:vp,q:vq};KP.gl={t:0,d:wdCalm()?.35:.95,p:c,q,f:0};KR.hold('kpbye',R.byeT||6);KP.fc=2.2;KR.H.delete('kp')}
// ---- running: along the line, round people, never faster than the corner allows. R: L line, s metres done, v speed, of offset to the right, max, stop=1 brakes at the end ----
function kpRun(dt,R){const L=R.L,left=L.len-R.s,o=KR.o,q=R.q||(R.q=[]),a=kpAt(L,R.s+1.2,0,R.q1||(R.q1=[]))[2],b=kpAt(L,R.s+4.2,0,R.q2||(R.q2=[]))[2],bend=Math.abs(ctlN(b-a)),jx=kpC(CTL.jx||0,-1,1),jy=kpC(-(CTL.jy||0),0,1);
 // which side of the line: free of posts and of people, near the thumb's wish, no zigzag
 if((R.pt=(R.pt||0)-dt)<=0){R.pt=.12;const W=kpWho();let bc=1e9,bo=0,near=9;const wish=jx*1.7;for(let i=0;i<15;i++){const f=(i%2?1:-1)*Math.ceil(i/2)*.28;let c=Math.abs(f-wish)*.55+Math.abs(f-R.of)*.22,m=9;
   for(let k=0;k<7;k++){const s=R.s+.4+k*1.05;if(s>L.len+.3)break;kpAt(L,s,f,q);if(f&&kpHit(q[0],q[1],.8))c+=k<5?60:14;for(const w of W){const d=Math.hypot(w[0]-q[0],w[1]-q[1]);if(d<1.55)c+=(1.55-d)*(k<6?26:12);if(k<3&&d<m)m=d}}if(c<bc){bc=c;bo=f;near=m}}R.ot=bo;R.nr=near}
 R.of+=kpC((R.ot||0)-R.of,-1.9*dt,1.9*dt);
 let want=(R.max||4.4)*(1+.24*jy)*(1-Math.min(.34,bend*.24));if(R.slow)want=Math.min(want,R.slow);if(R.stop)want=Math.min(want,Math.sqrt(Math.max(0,left-.05)*5)+.25);
 if(R.nr<1&&(R.st=(R.st||0)+dt)<3)want=Math.min(want,R.nr<.75?.0:1.4);else if(R.nr>=1)R.st=0;
 const turn=Math.abs(ctlN(kpAt(L,R.s+.6,R.of,q)[2]-o.rotation.y));if(turn>.9)want=Math.min(want,1.3);
 R.v+=kpC(want-R.v,-8*dt,4.2*dt);const s0=R.s;R.s=Math.min(L.len,R.s+R.v*dt);kpAt(L,R.s,R.of,q);
 const px=o.position.x,pz=o.position.z,hx=q[0]-px,hz=q[1]-pz,l=Math.hypot(hx,hz),h=l>.004?Math.atan2(hx,hz):q[2],ry=o.rotation.y+ctlN(h-o.rotation.y)*Math.min(1,dt*(R.v>2?8:5));
 // from the place where he got up onto the line without a jump
 const mx=Math.max(R.v*1.25,1.2)*dt,k=l>mx?mx/l:1;kpMove(px+hx*k,pz+hz*k,ry,dt);KP.mv={v:R.v};
 // hoof, paw: on the beat of his legs
 {const w=o.userData.wk,g=w&&w.gp!=null?Math.floor(w.gp/Math.PI):Math.floor(R.s/1.1);if(g!==R.gp){R.gp=g;const c={x:o.position.x,z:o.position.z,ref:2.4,max:16};audShot(g&1?'tok':'step',g&1?Object.assign(c,{g:R.tip?.1:.2,k:.62}):Object.assign(c,{g:R.tip?.2:.42,f:WEATHER.kind==='snow'?'snow':'sidewalk'}));R.stp=(R.stp||0)+1;if(R.bells&&R.stp%4===0||bend>.9&&performance.now()-KR.gait.bell>2600)KR.bell(R.bells?.4:.55)}}
 // where he came from (the camera follows that trail)
 const Q=R.tr||(R.tr=[]),e=Q[Q.length-1];if(!e||Math.hypot(o.position.x-e[0],o.position.z-e[1])>.25){Q.push([o.position.x,o.position.z]);if(Q.length>60)Q.shift()}
 YOU.x=o.position.x;YOU.z=o.position.z;YOU.yaw=o.rotation.y;YOU.moving=0;return R.s>=L.len-.03&&(!R.stop||R.v<.6)}
// where the camera should stand behind him: over the path he came along
function kpBack(R){const o=KR.o.position,Q=R.tr||[],e=Q[Math.max(0,Q.length-19)],r=KR.o.rotation.y;if(!e||Math.hypot(e[0]-o.x,e[1]-o.z)<1.6)return r+Math.PI;return Math.atan2(e[0]-o.x,e[1]-o.z)}
// ---- where to ----
const KPTO={water:['The water',-56.5,13,-1.57],station:['The station',131.4,2.2,2.05],cabin:['My cabin',40.6,60.3,0],square:['Lantern Square',-35.7,28.4,.9],lake:['Cedar Lake',84.5,33.4,2.35],library:['The library',24.5,-8.2,3.14],caboose:['Your caboose',137.4,25.2,1.6]};
const KPRING={x:-30,z:33,r:4.9};// round the fountain
function kpLap(x,z){const C=KPRING,d=Math.hypot(x-C.x,z-C.z);if(d<C.r+.3||d>15)return null;const a=Math.atan2(x-C.x,z-C.z),b=Math.acos(C.r/d);let r=null;for(const s of [1,-1]){const e=a+s*b;if(kpSeg(x,z,C.x+Math.sin(e)*C.r,C.z+Math.cos(e)*C.r,.55)){r={e,s};break}}return r}
const kpArc=(a,b)=>{const o=[],n=Math.max(2,Math.ceil(Math.abs(b-a)*KPRING.r/.8));for(let i=0;i<=n;i++){const q=a+(b-a)*i/n;o.push([KPRING.x+Math.sin(q)*KPRING.r,KPRING.z+Math.cos(q)*KPRING.r])}return o};
// where he leaves the ring: one try per frame, so that the picture never stops. X = {e, s: the way round, tx, tz, i, b}, w = how far round he is. Done when it returns true
function kpExitTry(X,w){const d=4.9+X.i++*.4;if(X.i>17)return true;if(d<w+.35)return false;const e=X.e+X.s*d,s=X.s,x=KPRING.x+Math.sin(e)*KPRING.r,z=KPRING.z+Math.cos(e)*KPRING.r,N=kpNav(x,z,X.tx,X.tz);if(!N)return false;let i=1;while(i<N.length-1&&Math.hypot(N[i][0]-KPRING.x,N[i][1]-KPRING.z)<KPRING.r+1.2)i++;const p=N[i],l=Math.hypot(p[0]-x,p[1]-z)||1,c=(Math.cos(e)*s*(p[0]-x)-Math.sin(e)*s*(p[1]-z))/l;if(!kpSeg(x,z,p[0],p[1],.6))return false;
 const cost=d*KPRING.r+l+kpLen(N.slice(i))+(1-c)*9;if(!X.b||cost<X.b.cost)X.b={cost,d,P:N.slice(i)};return false}
