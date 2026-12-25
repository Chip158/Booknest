// ==== KRAMPUS LIFE ==== his life and his words: the first meeting, the talk card with its pages, YOUR PAGE, Christmas morning and the coal that opens, Mocha about him, letters, notes, news,
// the smoky nights, the small dates and the train of January 6. Everything stands on KR (KRAMPUS CORE). Nothing here writes G.act, G.target or G.mode
await BOOT.r();
// ---- LIFE 1: one camera for all moments with him, his speech bubble in scenes, the quiet picture ----
// KL.bit(n) / KL.set(n): his small once-ever things, own number S.kr.lb (1 ash in the hearth, 2 licorice for the back page, 4 bell line said, 8 his own page read, 16 the last answer of Dec 25, 32 krx in the hearth, 64 first goodbye, 128 taught the corner)
const KL={v:new THREE.Vector3(),l:new THREE.Vector3(),p:new THREE.Vector3(),k:0,on:0,t:-1e9,a:null,D:0,Ls:1,sub:null,q:[],vig:null,asked:0,palD:0,palN:0,said:{},r0:0,tk:null,seen:0};
KL.bit=n=>!!((KR.S().lb|0)&n);KL.set=n=>{if(!KL.bit(n))KR.mark('lb',(KR.S().lb|0)|n)};
KL.today=()=>dkey(Date.now());
KL.md=t=>{const d=new Date(t==null?Date.now():t);return(d.getMonth()+1)*100+d.getDate()};
{const st=document.createElement('style');st.textContent=`
body.krcine :is(#top,#chatwrap,#dock,#joy,#near,#edge,#zoom,.hudS,.hudMore,.hudPop,#emoteFan,.b9ban,.cabChip,#bubble,#bubble2,#bubble3,.nbP){opacity:0!important;pointer-events:none!important;transition:opacity .3s!important}
#krvig{position:fixed;inset:0;z-index:2;pointer-events:none;opacity:0;transition:opacity .5s;background:radial-gradient(ellipse 72% 58% at 50% 42%,rgba(20,8,24,0) 38%,rgba(20,8,24,.55) 78%,rgba(14,4,16,.86) 100%)}#krvig.on{opacity:1;transition:opacity .16s}
#krsub{text-wrap:balance;position:fixed;left:0;top:0;z-index:30;box-sizing:border-box;width:max-content;max-width:min(300px,80vw);background:#FFF8EC;color:#3A2A20;border-radius:18px;padding:10px 15px;font:600 16.5px/1.34 ui-rounded,"SF Pro Rounded","Nunito","Segoe UI",system-ui,sans-serif;text-align:center;box-shadow:0 0 0 1px rgba(201,160,106,.55),0 6px 18px rgba(30,18,24,.28);pointer-events:none;opacity:0;transform:translate(-50%,-100%) scale(.9);transform-origin:50% 100%;transition:opacity .16s,transform .22s cubic-bezier(.3,1.5,.5,1)}
#krsub.on{opacity:1;transform:translate(-50%,-100%) scale(1)}#krsub.big{font-size:34px;font-weight:900;letter-spacing:.06em;padding:8px 22px 9px;color:#8C1F24}
#krsub:after{content:"";position:absolute;left:calc(50% + var(--tx,0px));bottom:-9px;margin-left:-9px;border:9px solid transparent;border-bottom:0;border-top-color:#FFF8EC}
@media (prefers-reduced-motion:reduce){#krsub{transition:opacity .16s}}
.krgo{position:fixed;left:50%;bottom:calc(30px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:31}`;document.head.appendChild(st)}
function krlCine(on){document.body.classList.toggle('krcine',!!on);if(!on)krlVig(0)}
function krlVig(on){let e=KL.vig;if(!e){if(!on)return;e=KL.vig=document.createElement('div');e.id='krvig';document.body.appendChild(e);void e.offsetWidth}e.classList.toggle('on',!!on&&!wdCalm())}
// words are turned over between sentences, never in the middle of one
function krlCut(s,n){const P=String(s||'').match(/(?:\.\.\.)?[^.!?]+(?:[.!?]+['")]*|$)\s*/g)||[String(s||'')],o=[];let c='';for(let p of P){p=p.trim();if(!p)continue;if(c&&(c+' '+p).length>n){o.push(c);c=p}else c=c?c+' '+p:p}if(c)o.push(c);
 const r=[];for(const x of o){if(x.length<=n*1.25){r.push(x);continue}const W=x.split(/(?<=[,;:])\s+/);let q='';for(const w of W){if(q&&(q+' '+w).length>n){r.push(q);q=w}else q=q?q+' '+w:w}if(q)r.push(q)}return r.length?r:['']}
// his bubble in a scene: large, over his horns, never outside the picture. text null = gone
function krlSub(text,big){let e=KL.sub;if(!e){if(!text)return;e=KL.sub=document.createElement('div');e.id='krsub';e.setAttribute('role','status');document.body.appendChild(e)}if(!text){e.classList.remove('on');return}
 if(kBub&&kBub.t>0&&kBub.k&&(kBub.k.id==='krampus'||kBub.k.obj===KR.o)){kBub.t=.001;$('#bubble3').classList.remove('show')}e.classList.remove('on');e.textContent=text;e.classList.toggle('big',!!big);KL.bw=0;krlSubAt();void e.offsetWidth;e.classList.add('on')}
function krlSubAt(){const e=KL.sub;if(!e||!KR.o)return;if(!KL.bw){const r=e.getBoundingClientRect(),k=e.classList.contains('on')?1:.9;KL.bw=r.width/k||120;KL.bh=r.height/k||44;KL.sx=null}
 const o=KR.o,w=innerWidth,v=KL.p.set(o.position.x,o.position.y+KR.top()+.34,o.position.z).project(camera);if(v.z>1){return}const px=(v.x*.5+.5)*w,py=(-v.y*.5+.5)*innerHeight-10,m=KL.bw/2+10;let x=clamp(px,m,w-m),y=clamp(py,KL.bh+KL.st0(),innerHeight*.8);
 if(KL.sx!=null){x=KL.sx+(x-KL.sx)*.3;y=KL.sy+(y-KL.sy)*.3}KL.sx=x;KL.sy=y;e.style.left=x.toFixed(1)+'px';e.style.top=y.toFixed(1)+'px';e.style.setProperty('--tx',clamp(px-x,-KL.bw/2+22,KL.bw/2-22).toFixed(0)+'px')}
KL.st0=()=>{if(KL.safe==null){const d=document.createElement('div');d.style.cssText='position:fixed;top:0;height:env(safe-area-inset-top)';document.body.appendChild(d);KL.safe=(d.getBoundingClientRect().height||0)+12;d.remove()}return KL.safe};
KL.time=s=>Math.max(1.5,.9+String(s).length/19);
// KR.say: in a scene the large bubble, on the street the town's own; long lines come sentence by sentence
{const s0=KR.say;KR.say=function(text,s,o){const t=krFill(text,o),sc=!!KR.on,P=krlCut(t,sc?58:54);KL.q=P.map(x=>[x,P.length>1?KL.time(x):s||KL.time(x)]);KL.qs=sc;KL.qt=0;krlNext();return t};KL.say0=s0}
function krlNext(){const x=KL.q.shift();if(!x){if(KL.qs)krlSub(null);KL.qt=0;return false}KL.qt=x[1];KL.cur=x[0];if(!KL.qs&&TK.open){krlHush();return false}if(KL.qs){krlSub(x[0],/^(BOO|FASTER|RAAA)[.!]*$/.test(x[0]));try{babble('krampus',x[0])}catch(e){}}else npcSay('krampus',x[0],x[1]+.25);return true}
function krlHand(){KL.qs=false;krlSub(null);if(TK.open||IN.on||!(KL.qt>0)){KL.q=[];KL.qt=0;return}if(KL.qt<.6){KL.qt=.02;return}const c=CASTB.krampus,b=$('#bubble3');if(!c||!c.obj)return;b.textContent=KL.cur;b._w=b._h=0;bubNow(b);b.classList.add('show');kBub={k:c.k||{obj:c.obj,name:c.name,id:'krampus'},t:KL.qt+.2}}
function krlHush(){KL.q=[];KL.qt=0;krlSub(null)}
// the picture: he stands between his horn tips (row rt of the screen) and row rb; a = turned round him against the line to you; h = height of the lens.
// back = so many metres behind you: you stand at the edge of the picture (q = how far out), he in the middle; without it D (or the size) counts and lat = how far beside the line
function krlFree(ang,D,lat){const p=KR.pos(),s=Math.sin(ang),c=Math.cos(ang);for(let d=1.6;d<=D+.4;d+=.7){const q=d/D,x=p.x+s*d+c*lat*q,z=p.z+c*d-s*lat*q;if(!krOpen(x,z))return false}return true}
const krlEnd=(a,D,l)=>{const p=KR.pos(),s=Math.sin(a),c=Math.cos(a);return krOpen(p.x+s*D+c*l,p.z+c*D-s*l)};// only the place of the lens itself is free ground; what stands between is a matter of krlSeen
// is he to be seen from there? (a menu board, a cart or a tree between the lens and his face or his chest). The things around are looked up once, when a scene begins
function krlSeen(ang,D,lat,h,low){const p=KR.pos(),now=performance.now();if(!KL.ob||now-KL.obT>4000||Math.hypot(KL.obX-p.x,KL.obZ-p.z)>.8){KL.obT=now;KL.obX=p.x;KL.obZ=p.z;const L=KL.ob=[],pb=KL.pb=[],sk=new Set();for(const o of [visitor,KR.o,mocha])if(o)o.traverse(q=>sk.add(q));
  scene.traverse(o=>{if(!o.isMesh||sk.has(o)||o.isInstancedMesh&&(!o.count||TKNI.has(o.name)))return;for(let q=o;q;q=q.parent)if(!q.visible)return;const m=Array.isArray(o.material)?o.material[0]:o.material;if(m&&(m.transparent&&m.opacity<.5||m.blending===THREE.AdditiveBlending))return;const g=o.geometry;if(!g)return;if(!g.boundingSphere)g.computeBoundingSphere();if(o.isInstancedMesh){if(o.count<=200){L.push(o);return}if(o.count>9000||g.boundingSphere.radius>.7)return;const A=o.instanceMatrix.array,M=o.matrixWorld.elements,e=M[12],f=M[13],h=M[14];if(Math.abs(M[0]-1)>.01||Math.abs(M[10]-1)>.01)return;for(let i=0,n=o.count*16;i<n;i+=16){const y=A[i+13]+f-p.y;if(y<.9||y>4.4)continue;const x=A[i+12]+e-p.x,z=A[i+14]+h-p.z;if(x*x+z*z<56&&pb.length<400)pb.push(A[i+12]+e,A[i+13]+f,A[i+14]+h)}return}KL.p.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld);if(KL.p.distanceTo(KR.o.position)-g.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis()<8.5)L.push(o)})}
 const s=Math.sin(ang),c=Math.cos(ang),x=p.x+s*D+c*lat,z=p.z+c*D-s*lat,y=p.y+(h||2.2);for(const [q,e] of low===2?[[2.25,0],[1.35,0],[1.7,.5],[1.7,-.5],[3,0],[.95,.6],[.95,-.6],[.8,0]]:low?[[2,0],[1.35,0],[1.6,.5],[1.6,-.5]]:[[2.25,0],[1.35,0],[1.7,.5],[1.7,-.5],[3,0]]){const tx=p.x+c*e+s*.7,tz=p.z-s*e+c*.7;KL.v.set(x,y,z);KL.l.set(tx-x,p.y+q-y,tz-z);const l=KL.l.length();TKRC.set(KL.v,KL.l.normalize());TKRC.near=.6;TKRC.far=Math.max(1,l-.35);const hit=tkHit(KL.ob);TKRC.near=.1;if(hit)return false}
 // small hanging things (the bulbs of the light strings): none close before the lens, none before his face
 const fx=p.x,fy=p.y+2,fz=p.z,dx=fx-x,dy=fy-y,dz=fz-z,L2=dx*dx+dy*dy+dz*dz||1,P=KL.pb;for(let i=0;i<P.length;i+=3){const a=P[i]-x,b=P[i+1]-y,e=P[i+2]-z,k=(a*dx+b*dy+e*dz)/L2;if(k<.02||k>.9)continue;const u=a-dx*k,v=b-dy*k,w=e-dz*k,d=Math.sqrt(u*u+v*v+w*w),t=Math.sqrt(L2)*k;if(d<(t<2.6?.34+t*.16:.62))return false}
 // nor Mocha himself: he is never moved or hidden, so the lens finds another place
 if(mocha.visible){const a=mocha.position.x-x,e=mocha.position.z-z,k=(a*dx+e*dz)/(dx*dx+dz*dz||1);if(k>-.05&&k<.93&&Math.hypot(a-dx*k,e-dz*k)<.8)return false}return true}
// the first of these pictures with a clear view: L = [[sizes],[angles]] in the order of taste
function krlPick(a0,L,df,h,low,must){for(const see of must?[1]:[1,0])for(const [Ds,As] of L)for(const D of Ds)for(const a of As)if(krlFree(a0+a,D,0)&&(!see||krlSeen(a0+a,D,0,h,low)))return{a,D};return df}
// a free line for the lens, as near as possible to the one to you; the nearer side first
function krlAim(D,lat,wide){const p=KR.pos(),a0=Math.atan2(YOU.x-p.x,YOU.z-p.z);for(const st of wide?[2,0]:[0])for(const a of [0,.25,-.25,.5,-.5,.8,-.8].concat(wide&&!st?[1.15,-1.15,1.6,-1.6]:[]))for(const l of [lat,-lat])if((st?krlEnd(a0+a,D,l):krlFree(a0+a,D,l))&&krlSeen(a0+a,D,l,2.15,st))return{a,l};for(const l of [lat,-lat])if(krlFree(a0,D,l))return{a:0,l};return{a:0,l:lat,bad:1}}
function krlShot(dt,o){const p=o.at||KR.pos(),L=KL,C=camera;if(!p)return;const tf=Math.tan(C.fov*Math.PI/360),H=innerHeight,ax=.5-((typeof VO==='object'&&VO.y)||0)/H,top=o.top==null?3.42:o.top,bot=o.bot==null?.3:o.bot,rt=o.rt==null?.16:o.rt,rb=o.rb==null?.7:o.rb,asp=innerWidth/H,Y=Math.hypot(YOU.x-p.x,YOU.z-p.z),sd=o.sd||1;
 let D=o.D||(top-bot)/((rb-rt)*2*tf),lat=o.lat||0,am=o.aim||0;if(o.w)D=Math.max(D,o.w/2/(tf*asp));if(o.back)D=Y+o.back;D=clamp(D,2.6,o.max||11);
 if(o.back||o.auto&&D-Y>1.9){const d=D-Y;am=-sd*(o.off==null?.2:o.off);lat=sd*clamp(((o.q||.95)*tf*asp*d*D+Math.abs(am)*d)/Math.max(1.2,Y),.3,2.2)}
 const base=o.ang!=null?o.ang:Math.atan2(YOU.x-p.x,YOU.z-p.z)+(o.a||0),s=Math.sin(base),c=Math.cos(base),f=navFloor(p.x,p.z),h=o.h==null?2:o.h;
 let x=p.x+s*D+c*lat,z=p.z+c*D-s*lat,y=Math.max(f+h,navFloor(x,z)+.7);if(o.pos){x=o.pos.x;y=o.pos.y;z=o.pos.z}let tx=p.x+c*am,tz=p.z-s*am;if(o.back&&o.px==null){const h=Math.atan2(p.x-x,p.z-z),df=ctlN(Math.atan2(YOU.x-x,YOU.z-z)-h),hf=Math.atan(tf*asp),nd=Math.abs(df)-hf*.88;if(nd>hf*.1&&nd<hf*.44){const w=-Math.sign(df)*nd,q=Math.cos(w),e=Math.sin(w),a=tx-x,b=tz-z;tx=x+a*q-b*e;tz=z+b*q+a*e}}const g=Math.hypot(tx-x,tz-z)||1;if(o.px!=null){const w=Math.atan((.5-o.px)*2*tf*asp),q=Math.cos(w),e=Math.sin(w),a=tx-x,b=tz-z;tx=x+a*q-b*e;tz=z+b*q+a*e}const pt=Math.atan2(p.y+top-y,g)-Math.atan((ax-rt)*2*tf);
 L.v.set(x,y,z);L.l.set(tx,y+Math.tan(pt)*g,tz);const now=performance.now();if(L.fs!==L.fn-1||!L.cp){L.cp=(L.cp||new THREE.Vector3()).copy(C.position);C.getWorldDirection(L.p);L.cl=(L.cl||new THREE.Vector3()).copy(C.position).addScaledVector(L.p,g)}if(o.cut){L.cp.copy(L.v);L.cl.copy(L.l)}
 L.t=now;L.fs=L.fn;const k=1-Math.exp(-dt*(o.s||3.4));L.cp.lerp(L.v,k);L.cl.lerp(L.l,k);C.position.copy(L.cp);if(o.shake&&!wdCalm()){C.position.x+=Math.sin(now*.071)*.035*o.shake;C.position.y+=Math.cos(now*.093)*.03*o.shake}C.lookAt(L.cl);skyDome.position.copy(C.position);L.on=.55;if(C.near>1.01){C.near=1;C.updateProjectionMatrix()}V2N.value=1;
 camS.yaw=Math.atan2(x-p.x,z-p.z);try{CTL.h=camS.yaw}catch(e){}
 // you are not in the picture while the lens is inside your head
 if(o.solo||Math.hypot(C.position.x-YOU.x,C.position.z-YOU.z)<1.9&&!(o.you)){visitor.visible=false;L.hid=1}}
// scenes of this block give shot(dt,R) instead of cam; the talk card has its own picture of him; afterwards the town's camera takes over without a jump
{const b0=fsBend;fsBend=function(){KL.fn=(KL.fn|0)+1;const dt=Math.min(.1,KR.dt||.016),R=KR.on;if(KL.hid){KL.hid=0;visitor.visible=true}try{let o=null;if(R&&R.shot)o=R.shot(dt,R);else if(!R)o=krlTalkShot(dt);if(o)krlShot(dt,o);else if(KL.on>0){KL.on-=dt;if(KL.on>0&&KL.cp){const e=KL.on/.55,k=e*e*(3-2*e),C=camera;C.getWorldDirection(KL.p);KL.l.copy(C.position).addScaledVector(KL.p,5);if(C.position.distanceTo(KL.cp)<16){C.position.lerp(KL.cp,k);KL.l.lerp(KL.cl,k);C.lookAt(KL.l);skyDome.position.copy(C.position)}}}}catch(e){krE(e,'shot');KL.on=0;if(R&&R.shot)KR.stop('error')}
 const r=b0.apply(this,arguments);if(KL.sub&&KL.sub.classList.contains('on'))try{krlSubAt()}catch(e){}return r}}
function krlFrame(dt){if(!KR.on&&KL.qs)krlHand();if(KL.qt>0&&(KL.qt-=dt)<=0)krlNext();const c=!!(KR.on&&KR.on.cine);if(c!==KL.cine){KL.cine=c;krlCine(c)}}
V21.tick.push(krlFrame);
// a tap anywhere in one of these scenes goes on
addEventListener('pointerdown',e=>{const R=KR.on;if(R&&R.next&&!(e.target.closest&&e.target.closest('button,#krpage,#krcoal')))try{R.next(R)}catch(x){krE(x,'next')}},true);
await BOOT.r();
