// ==== V22 FIX EVEMORN ====
(()=>{const K_=K,XG=window.__xgm={k:0,deep:0,err:0,A:new Map()},KC=c=>new THREE.Color(c),E=(e,w)=>{if(XG.err++<5)console.error('EVEMORN '+w,e)};
const md=t=>{const d=new Date(t);return(d.getMonth()+1)*100+d.getDate()},ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
// ---- EVEMORN 1: THE SUN OF CHRISTMAS MORNING. It still snows a little, and from half past seven to eleven a low golden sun comes in under the clouds. Nothing new is drawn: the sun of the town stands lower,
// the clouds are torn open, the flakes are fewer and catch the light, and the snow of the night lies closed and white. The sun is up at a quarter past seven on this one day
{const f=sunTimes;sunTimes=function(d){const r=f.apply(this,arguments);return r&&d&&md(d)===1225&&r.rise>7.25?Object.assign({},r,{rise:7.25}):r};buildKeys()}
const gold=t=>{if(md(t)!==1225||!/^(snow|cloudy|clear)$/.test(WEATHER.kind))return 0;const h=hourAt(t);return ss(7.2,7.7,h)*(1-ss(10.7,11.5,h))};
{const f=updateSky;updateSky=function(){try{XG.k=gold(+wdNow());LUM.xg=XG.k;if(XG.k>0){WEATHER.over=lerp(WEATHER.over,Math.min(WEATHER.over,.24),XG.k);WEATHER.wet=lerp(WEATHER.wet,Math.min(WEATHER.wet,.55),XG.k)}}catch(e){E(e,'gold')}return f.apply(this,arguments)}}
// the painted sky keeps the hour of its sunrise as long as the gold lasts
{const f=pxSkyCols;pxSkyCols=function(U,o){if(XG.k>0)o.h=lerp(o.h,o.rise+.25+clamp((o.h-7.2)/4,0,1)*.8,XG.k);return f.apply(this,arguments)}}
const C={fog:KC('#F3D6B4'),hor:KC('#FFD9A0'),bot:KC('#F9D9B6'),fl:KC('#FFE9C4'),sun:KC('#FFEAB8'),sh:KC('#A2B9EC'),gr:KC('#B4B0DC')};
STYLE.skyHooks.push(()=>{const k=XG.k;if(!(k>0)||IN.on||RSV.on)return;const S=skyMat.uniforms,d=k*(1-nightAmt);sun.color.lerp(C.sun,.9*d);sun.intensity*=1+.16*d;hemi.color.lerp(C.sh,.75*d);hemi.groundColor.lerp(C.gr,.5*d);/* yellow light and blue shade: with lavender under orange the snow turned pink */scene.fog.color.lerp(C.fog,.5*d);S.hC.value.lerp(C.hor,.55*d);S.bot.value.lerp(C.bot,.45*d)});
{const f=b41Frame;b41Frame=function(){const r=f.apply(this,arguments);try{if(XG.k>0&&PX3.sn)PX3.U.pB.value.lerp(C.fl,.6*XG.k)}catch(e){E(e,'flakes')}return r}}
// the snow of Christmas Eve lies closed: from four o'clock on it covers more and more of the stones, all white in the morning, and by the evening of the 25th it is trodden again
W3.gA=m=>{let q=XG.A.get(m);if(!q)XG.A.set(m,q={value:0,v0:+m.userData.gsnow||0});q.value=q.v0<0||q.v0>=1?q.v0:Math.max(q.v0,XG.deep*(m===roadMat?.8:.92));return q};
const deep=t=>{const m=md(t),h=hourAt(t);return m===1224?.62*ss(16,23,h):m===1225?.62+.3*ss(0,6,h)-.45*ss(12,21,h):0};
XG.deep=deep(Date.now());V21.tick.push(()=>{const n=performance.now();if(n<(XG.t||0))return;XG.t=n+1500;try{const v=deep(Date.now());if(Math.abs(v-XG.deep)>.004||XG.n!==XG.A.size){XG.deep=v;XG.n=XG.A.size;for(const m of XG.A.keys())W3.gA(m)}}catch(e){E(e,'deep')}});
// ---- EVEMORN 2: A KNOCK. Mocha with the long present is the picture of this morning: it was behind his back (the door is behind the lens). Now the picture turns to the door when he knocks: it opens, light falls in,
// he floats towards you with the thing in his arms; then you see the two of you at the tree. A push of the stick ends it at any moment; nothing here writes to Mocha
const XC={ph:'',t:0,n:0,o:null,dr:0,li:0};window.__xgm.C=XC;LENS.cl.xmc=1;
const xa=()=>VY.on&&VY.a&&VY.a.xm?VY.a:null,XV=()=>!!(xa()&&/^(knock|in|tour|look)$/.test(VY.ph)&&ylHome());
// while he brings it nobody else tells stories: not his diary, not a thought, no hug on the way in, no "walk with him"
{const f=say;say=function(t,d,k){if(t&&XV()&&(k||/can I come in\?$|let me see everything/.test(t)))return;return f.apply(this,arguments)}}
{const f=v2Threads;v2Threads=function(){return XV()?[]:f.apply(this,arguments)}}{const f=f1Tell;f1Tell=function(){return XV()?'':f.apply(this,arguments)}}
{const f=hgCan;hgCan=function(){return XV()?false:f.apply(this,arguments)}}{const f=hhCan;hhCan=function(){return !HH.on&&hhSecret(G.act)?false:f.apply(this,arguments)}}
// Mocha's hand and his hugs wait as long as you are busy with Krampus: his scene, his card, the coal in your hands, and a few seconds after that
{const f=hhFree;let q=-99;hhFree=function(){try{if(KR.on||KL.co||TK.open&&TK.id==='krampus')q=T}catch(e){}return T-q<5&&T>=q?false:f.apply(this,arguments)};V21.tick.push(()=>{try{if(KR.on||KL.co||TK.open&&TK.id==='krampus')q=T}catch(e){}})}
// from one picture to the next: the last one melts away, nothing swings through a wall
function melt(){try{if(dorOk()&&!DOR.on){DOR.x=innerWidth/2;DOR.y=innerHeight*.55;DOR.w=90;DOR.h=190;dorSnap();dorShow('cut')}}catch(e){E(e,'cut')}}
function xcCut(spec){melt();if(XC.o){CAM.pop('xmc',!!spec);XC.o=null}
 const put=e=>{if(!e)return;camS.tx=e.tx;camS.ty=e.ty;camS.tz=e.tz;camS.dist=e.dist;if(e.pitch!=null)camS.pitch=e.pitch;if(e.yaw!=null)camS.yaw=e.yaw;e.k=1};
 if(spec){XC.o=CAM.push('xmc',Object.assign({prio:5,range:[1.5,12],ease:2.4,lock:true},spec));put(XC.o)}}
// the front wall of his cabin is taken off so that the lens can look in; for this one look back there is a wall again: logs, two windows with a white morning in them, and daylight behind the door
function xcFront(){if(XC.wg||!CB.gi)return XC.wg;K_.job='homes';const L=['#A4683A','#96592F','#AD7040','#9C6035'];XC.wg=ylLoose(K_.part(()=>{const K=K_,z=5.02,W=(x0,x1,y0,y1)=>{for(let y=y0,i=0;y<y1;y+=.335,i++)K.tube(L[(i*3+(x0>0?1:0))%4],[[x0,y,z],[x1,y,z]],.178,7)};
 for(const s of [-1,1]){const e=(a,b)=>s<0?[-b,-a]:[a,b];W(...e(.86,2.35),.29,3.55);W(...e(3.75,6.9),.29,3.55);W(...e(2.35,3.75),.29,1.1);W(...e(2.35,3.75),2.62,3.55);const x=s*3.05;K.glow('on',1.02,()=>K.box('#CFE0F4',x,1.86,z+.1,1.36,1.5,.03,{e:0,j:0}));for(const [w,h,dx,dy] of [[1.56,.1,0,.76],[1.56,.12,0,-.78],[.1,1.6,.72,0],[.1,1.6,-.72,0],[.05,1.5,0,0],[1.4,.05,0,.05]])K.box('#6B4128',x+dx,1.86+dy,z-.13,w,h,.1,{e:.01,j:0});K.box('#F4F8FC',x,1.14,z-.02,1.3,.12,.1,{e:.03,j:0})}
 W(-.86,.86,2.74,3.55);for(const s of [-1,1])K.box('#6B4128',s*.84,1.32,z-.12,.14,2.6,.16,{e:.02,j:0});K.box('#6B4128',0,2.52,z-.12,1.84,.22,.17,{e:.02,j:0});
 W(-6.9,6.9,3.64,6.1);for(let i=0;i<=26;i++){const x=-6.5+i*.5,y=3.5-.14*Math.abs(Math.sin(i*.785));if(i)K.tube('#3A2A20',[[x-.5,3.5-.14*Math.abs(Math.sin((i-1)*.785)),z-.22],[x,y,z-.22]],.01,3);K.glow('on',1.1,()=>K.sph(YLC.bulb[i%5],x,y-.05,z-.22,.04,{n:6,m:4,sy:1.25}))}
 },false));XC.wg.name='xcwall';XC.dl=ylLoose(K_.part(()=>K_.glow('on',1.15,()=>K_.box('#E6F0FF',0,1.32,5.62,2.3,2.7,.03,{e:0,j:0})),false));XC.dl.name='xclight';return XC.wg}
function xcWall(on){try{XC.w=on;if(on){xcFront();for(const g of [XC.wg,XC.dl])if(g&&g.parent!==CB.gi)CB.gi.add(g)}if(XC.wg)XC.wg.visible=XC.dl.visible=!!on;if(!on)cabCutApply(true)}catch(e){E(e,'wall')}}
// where the lens stands to see the door over his shoulder: at the back of the room, he at one side of the picture, the door at the other
function xcSpot(){const D=[40,69.6];let b=null,bs=-9;const q=toWorldInv(YOU.x,YOU.z);for(let lx=-4.4;lx<=4.4;lx+=.55)for(const lz of [-2.9,-2.2,-1.5]){const w=ylL(lx,lz);if(cabHit(w.x,w.z,.3)||COL.hit(w.x,w.z,.2))continue;const ay=Math.atan2(D[0]-w.x,D[1]-w.z),py=Math.atan2(YOU.x-w.x,YOU.z-w.z),d=Math.hypot(YOU.x-w.x,YOU.z-w.z),e=Math.atan2(Math.sin(py-ay),Math.cos(py-ay)),A=Math.abs(e);if(d<1.7||A<.12)continue;const s=-Math.abs(A-.3)*4-Math.abs(d-2.9)*.35-(A>.6?2:0);if(s>bs){bs=s;b={x:w.x,z:w.z,ay,e,d}}}return b}
function xcTick(dt){const a=xa();
 if(!XC.ph){if(!a||VY.ph!=='knock'||XC.a===a||!ylHome()||DECO.on||YLX.s||TK.open||popBusy()||STICK.id!==null||YOU.moving>.05||YOU.seat||HH.on||CB.lv==null)return;XC.a=a;const s=xcSpot();if(!s)return;
  XC.ph='door';XC.t=0;XC.dr=0;XC.n++;XC.cx=s.x;XC.cz=s.z;const yaw=s.ay+(Math.abs(s.e)<.6?s.e*.35:0),R=5.2,tx=s.x+Math.sin(yaw)*R,tz=s.z+Math.cos(yaw)*R;xcCut({tx,ty:IN.fy+1.28,tz,dist:R,pitch:.12,yaw:yaw+Math.PI});xcWall(1);document.body.classList.add('ylxw');return}
 XC.t+=dt;const go=STICK.id!==null&&Math.hypot(JOY.x,JOY.y)>.2||YOU.moving>.1&&!XC.mv;
 if(XC.ph==='door'){const y=Math.atan2(G.x-YOU.x,G.z-YOU.z);YOU.yaw+=Math.atan2(Math.sin(y-YOU.yaw),Math.cos(y-YOU.yaw))*Math.min(1,dt*5);
  if(go||!a||!ylHome()||TK.open||XC.t>16||YLX.s||KR.on){xcOff();return}if(!/^(knock)$/.test(VY.ph)&&!XC.op){XC.op=1;try{sfx('creak',{x:40,z:69});p21Puffs(40,IN.fy+.5,69.7,6,1.2)}catch(e){}}
  if(VY.ph==='look'||VY.ph==='tour'&&(G.x-XC.cx)**2+(G.z-XC.cz)**2<4.6)xcTwo();return}
 if(XC.ph==='two'){if(go||!a||VY.ph!=='look'||!ylHome()||YLX.s||TK.open||KR.on||XC.t>60)xcOff()}}
// the two of you at the tree, both faces, the fire behind; now the paper tag hangs on the long one
function xcTwo(){XC.ph='two';XC.t=0;xcWall(0);document.body.classList.remove('ylxw');const q=toWorldInv(YOU.x,YOU.z),m=toWorldInv(G.x,G.z),mx=(q.x+m.x)/2,mz=(q.z+m.z)/2;let sg=q.x<m.x?1:-1;const w=ylL(mx+(YLX.tw?.85*Math.sign((toWorldInv(YLX.tx,YLX.tz).x-mx)||1):0),mz);
 xcCut({tx:w.x,ty:IN.fy+1.0,tz:w.z,dist:6.9,pitch:.25,yaw:byId.cabin.ry+sg*.5,lock:false});XC.f=ylL(q.x+sg*1.3,q.z+2.4)}
function xcOff(){const p=XC.ph;XC.ph='';XC.op=0;document.body.classList.remove('ylxw');xcWall(0);if(p==='door')xcCut(null);else{CAM.pop('xmc');XC.o=null}}
{const f=cabFrame;cabFrame=function(){const r=f.apply(this,arguments);try{if(XC.w){const d=CB.door;if(d){d.visible=true;const w=XC.op?1.5:0;XC.dr+=(w-XC.dr)*Math.min(1,(KR.dt||.016)*3.2);d.userData.ang=0;d.rotation.y=XC.dr}}}catch(e){E(e,'leaf')}return r}}
// he floats in slowly, so that one sees what he carries (only how far he comes in one picture, like a walk hand in hand)
{const f=updateMocha;updateMocha=function(){const x=G.x,z=G.z,r=f.apply(this,arguments);try{if(XC.ph==='door'&&VY.ph==='tour'&&G.mode==='travel'){const k=.72,mx=(G.x-x)*k,mz=(G.z-z)*k;G.x-=mx;G.z-=mz;mocha.position.x-=mx;mocha.position.z-=mz;shadowBlob.position.x=G.x;shadowBlob.position.z=G.z;G.trT=0}/* at the tree his drawing turns half to you and half to the lens (only the drawing) */{const on=XC.ph==='two'&&XC.f&&VY.ph==='look';let w=0;if(on){const y=Math.atan2(XC.f.x-G.x,XC.f.z-G.z)-G.yaw;w=Math.atan2(Math.sin(y),Math.cos(y))}XC.lk=(XC.lk||0)+(w-(XC.lk||0))*Math.min(1,(KR.dt||.016)*6);if(Math.abs(XC.lk)>.01)mocha.rotation.y+=XC.lk}}catch(e){E(e,'slow')}return r}}
V21.tick.push(dt=>{try{xcTick(Math.min(.1,dt||0))}catch(e){E(e,'knock');if(XC.ph)try{xcOff()}catch(_){XC.ph=''}}});
// ---- EVEMORN 3: KRAMPUS AND THE THUMB. While he says BOO the stick rests and keeps what it was told; then it is yours again. Whoever pushes on during his words hears them faster, whoever walks away is let go
{const f=updateYou;updateYou=function(){const R=KR.on;if(!(R&&R.hd&&R.t>1.2&&R.t<R.hd))return f.apply(this,arguments);const a=JOY.x,b=JOY.y,k={};for(const q in KEYS_DOWN){k[q]=KEYS_DOWN[q];KEYS_DOWN[q]=0}JOY.x=JOY.y=0;try{return f.apply(this,arguments)}finally{JOY.x=a;JOY.y=b;Object.assign(KEYS_DOWN,k)}}}
{let w=0,p=0,tp=-9;const pushed=()=>Math.hypot(JOY.x,JOY.y)>.25||KEYS_DOWN.w||KEYS_DOWN.a||KEYS_DOWN.s||KEYS_DOWN.d||KEYS_DOWN.arrowup||KEYS_DOWN.arrowdown||KEYS_DOWN.arrowleft||KEYS_DOWN.arrowright;
V21.tick.push(dt=>{try{if(camS.mode!=='walk'||IN.on||DOR.on||V21P.arv)w=T;const R=KR.on;if(R&&R.k==='leave'&&R.t>1.2&&pushed()){if((p+=dt)>.45){p=0;KR.stop('done')}return}/* he looks after him only as long as he likes */if(!R||!R.next||!/^(meet|morn)$/.test(R.k)||R.t<(R.hd||1.5)||!pushed()){p=0;return}if(R.hd&&KR.dist()>9.5){KR.stop('left');return}if((p+=dt)>.8){p=0;R.next(R)}}catch(e){E(e,'thumb')}});
// and he does not jump at somebody who has just stepped into the street: three seconds to see him standing there with his book
{const f=KR.meetScene;KR.meetScene=function(from){if(from===1&&T>=w&&T-w<3.5&&T-tp>.5)return null;return f.apply(this,arguments)}}{const f=talkOpen;talkOpen=function(id){if(id==='krampus')tp=T;return f.apply(this,arguments)}}}
// the coal that rings waits: for the last hour of the year, for the presents under the tree and for Mocha with his long one
const nyc=()=>{const d=new Date(),m=md(d),h=hourAt(+d);return m===1231&&h>=22.9||m===101&&h<.5};
window.__xgm.wait=()=>nyc()||!!xa()||ylHome()&&(ylLeft().length>0&&md(Date.now())===1225||YLX.woke!=null&&T-YLX.woke<200);
{let t=0;V21.tick.push(dt=>{if((t+=dt)<1)return;t=0;try{if(nyc())krlUnask()}catch(e){E(e,'ny')}})}
{const f=krOffer;krOffer=function(){if(window.__xgm.wait()){KR.q=0;return}return f.apply(this,arguments)}}
// a photo taken in the basket goes straight up into the corner: in the middle of the picture it lay over his words
{const f=p21Print;p21Print=function(){const r=f.apply(this,arguments);try{if(KR.on&&GLP.el)GLP.t0=-1e9}catch(e){}return r}}
// he never uses contractions, not even when he hands on what he heard
{const f=npcSay;npcSay=function(id,t){if(id==='krampus'&&t){const a=[...arguments];a[1]=krPlain(t);return f.apply(this,a)}return f.apply(this,arguments)}}
// in his scenes nobody stands between the lens and him: whoever does is not drawn for that moment (the way the puddle does it; the crowd steps aside, but not at once)
function xkClear(){const R=KR.on,o=KR.o;if(!R||!o||!o.visible||IN.on||!(R.cam||R.shot))return;const c=camera.position,V=XC.v||(XC.v=new THREE.Vector3()),dx=o.position.x-c.x,dz=o.position.z-c.z,D=Math.hypot(dx,dz);if(D<1.5||D>12)return;const ux=dx/D,uz=dz/D,
 ck=(q,x,z)=>{if(!q||!q.visible||q===o||q===visitor)return;const a=(x-c.x)*ux+(z-c.z)*uz,s=Math.abs(-(x-c.x)*uz+(z-c.z)*ux);if(a<-.6||a>D-.75||s>Math.min(1.5,.62+.3*Math.max(0,a)))return;if(q.userData.castId&&String(q.userData.castId).startsWith('px')){puSink(q);return}q.visible=false;PUZ.push(q)};
 for(const q of CAST){if(!q.obj||q.id==='mocha'||q.id==='krampus'||!q.obj.visible)continue;q.obj.getWorldPosition(V);ck(q.obj,V.x,V.z)}if(W.visible&&wObj)ck(wObj,W.x,W.z);const X=window.__PX;if(X&&X.P)for(const q of X.P)if(q&&q.g&&q.on)ck(q.g,q.x,q.z)}
{const f=b41Frame;b41Frame=function(){const r=f.apply(this,arguments);try{xkClear()}catch(e){E(e,'clear')}return r}}
// one hand for the lantern of Christmas Eve, one for Mocha: when he takes the hand that carries it, the lantern is put away and comes back afterwards
{let kp=0;V21.tick.push(()=>{try{const m=YLE.lamp;if(HH.on&&HH.arm===0&&YLE.lt!=null){kp=1;YLE.lt=null;if(m){m.visible=false;glowSet(m.userData.gl,0)}}else if(kp&&!HH.on&&HH.w<.05){kp=0;if(m&&!IN.on&&camS.mode==='walk'){m.visible=true;YLE.lt=T}}}catch(e){E(e,'lantern')}})}
// out of his own door the lens stands under the big roof for a moment, and its front half lay as a grey plank across the sky of the first picture outside: as long as the lens is in there the roof is not drawn
{let hid=0;V21.tick.push(()=>{try{const R=CB&&CB.roof;if(!R)return;const c=camera.position,on=camS.mode==='walk'&&!IN.on&&!CB.cut&&!DECO.on&&FL.por>.3&&(()=>{const q=toWorldInv(c.x,c.z);return q.z<5.4&&q.z>-5&&Math.abs(q.x)<8&&c.y<5})();if(on){hid=1;for(const m of R)m.visible=false}else if(hid){hid=0;cabCutApply(true)}}catch(e){E(e,'roof')}})}
// what hangs on his own walls hung inside the logs, nobody ever saw it: a hand's breadth into the room
try{for(const s of VYSLOT){if(s[2]===-4.6)s[2]=-4.26;if(s[0]===1.4)s[0]=1.66;if(Math.abs(s[0])===6.9)s[0]=Math.sign(s[0])*6.45}VYG.sig='';vySync(true)}catch(e){E(e,'walls')}
// behind the mailbox: the lens went through the back of his head on its way there; now one picture melts into the other
{const f=krlMorn;krlMorn=function(){const r=f.apply(this,arguments);if(r&&r.shot){const g=r.shot;let n=0;melt();r.shot=(dt,R)=>{const o=g(dt,R);if(!n++)o.cut=1;return o}}return r}}
// ---- EVEMORN 4: A THUMB THAT LANDS ON A PAPER TAG AND PUSHES IS A THUMB ON THE STICK. The tags hang low in the left half ("Go see Mocha" at his gate, "Krampus" beside him) and swallowed it: he stood and did not walk. A tap stays a tap
{const st=document.createElement('style');st.textContent='.v22tag{touch-action:none}';document.head.appendChild(st);let P=null;const o={capture:true,passive:true};
document.addEventListener('pointerdown',e=>{P=null;try{const b=e.pointerType==='touch'&&STICK.id===null&&e.target.closest&&e.target.closest('.v22tag');if(b&&e.clientX<innerWidth*.5&&e.clientY>ctlBand()&&!ctlBlocked())P={id:e.pointerId,x:e.clientX,y:e.clientY,ts:e.timeStamp,on:0}}catch(x){E(x,'tag')}},o);
document.addEventListener('pointermove',e=>{if(!P||e.pointerId!==P.id)return;try{if(!P.on){if(Math.hypot(e.clientX-P.x,e.clientY-P.y)<18)return;if(STICK.id!==null||ctlBlocked()){P=null;return}P.on=1;STICK.start({pointerId:P.id,pointerType:'touch',clientX:P.x,clientY:P.y,timeStamp:P.ts})}if(STICK.id===P.id)STICK.move(e);else P=null}catch(x){E(x,'tag');P=null}},o);
document.addEventListener('pointerup',e=>{if(P&&P.on&&e.pointerId===P.id){e.stopPropagation();P=null}},{capture:true})}
})();
// ==== V22 FIX EVEMORN END ====
