// ==== V22 DOOR 1 ==== THE SMALL DOOR AT NUMBER 13: the story, the save, the days between two clues, and the stage every scene stands on.
// Nothing in this card writes G.act, G.target or G.mode. The measuring is one of HIS acts (a weighted offer of localChoose); only while it runs G.timer is stretched.
//
// THE STORY, for everybody who writes for this game (it is never told in the game, only hinted at):
//   A ghost's sheet keeps his memories, and about every 25 years it goes in the wash. That is why he is so white, why he knows nothing, and why he loves rain.
//   He has lived at 13 Maple Row four times. Each time one friend measured him against the wall:
//   1926 a woman with a lantern · 1951 a boy with a paper boat · 1976 Edith Marsh (sweet peas up the drainpipe, a ladder she lent Wendell) · 2001 Wendell. You are the fifth. The next wash is in 2051.
//   Nothing threatens, nobody died, nothing ends. Always a question more than an answer. The same red umbrella is in every picture. Nobody explains it.
//   Rules for a clue: only with Mocha near, at least five days between two of them, never a marker, a list or a counter. The page in his diary is the only record.
const DRC=[
 {n:1,k:'measure',when:'the evening of day 2 to 6',where:'his living room',text:'You measure him. Under the dust are four older marks, and all of them are his.'},
 {n:2,k:'knock',after:1,when:'an evening in his room',where:'the small door',text:'You knock twice. Somebody knocks back: three times, slower.'},
 {n:3,k:'rain',after:1,when:'the first wet or snowy evening walk hand in hand',where:'a puddle on the way',text:'1976. Mocha under a red umbrella with somebody who carries sweet peas.'},
 {n:4,k:'wendell',after:1,when:'a talk with Wendell while Mocha listens',where:'wherever Wendell is',text:'"How tall was he?" He looks at the ceiling. "On tiptoe or honest?" Then he talks about bottle caps.'},
 {n:5,k:'notch',after:3,when:'the red umbrella and Mocha are both there',where:'your cabin, or under it in the rain',text:'Four small notches under the handle, and room for a fifth.'},
 {n:6,k:'photo',after:1,when:'by day, with Mocha',where:'the long table in the library',text:'The lantern parade of 1951. A small white blur, and very sharp mittens.'},
 // the next round builds these; they are only written down here
 {n:7,k:'rain51',after:3,off:1,when:'a wet evening walk',where:'a puddle',text:'1951. The boy folds a boat out of a page. The page is from a diary. It floats away with the ink still wet.'},
 {n:8,k:'letter',after:6,off:1,when:'a letter from his parents comes',where:'his mailbox',text:'"Welcome to your new home." The stamp on the oldest one is from 1926. Same handwriting.'},
 {n:9,k:'laundry',after:5,off:1,when:'a dry Sunday',where:'the line behind number 13',text:'He hangs up a pillow case and will not say why the line is so high. There is a fifth peg, and it is new.'},
 {n:10,k:'rain01',after:7,off:1,when:'a wet evening walk',where:'a puddle',text:'2001. Whoever holds the umbrella has a striped tail.'},
 {n:11,k:'evening',after:10,off:1,when:'late, on Wendell\'s porch',where:'number 11',text:'Wendell tells one evening of 2001 and stops before the end. "He asked me to write it down. I collect caps. I am not a writer. You are."'},
 {n:12,k:'open',after:11,off:1,when:'the first quiet evening after that',where:'the small door',text:'It opens. A linen cupboard: four folded blankets, four boxes, and an empty shelf with this year on it. It fills with your walks, photos and chapters, for ever.'}];
const V2D={g:null,on:0,id:'',t:-1,i:0,Q:null,k:[0,0,0,0,0],lit:0,tall:0,w:0,pw:0,q:null,ry:0,at:[.44,-6.6],bx:-.95,ox:0,err:'',kn:0,no:-1,mo:null,yo:null,my:0,H:new THREE.Vector3(),ds:0,say:[],fl:0};
function drErr(e,w){if(!V2D.err){V2D.err=w+': '+(e&&e.message);console.warn('V22 door',w,e)}}
// ---- the save: S.dr={y the year he was first measured here (0 = not yet), by whose name stands next to it, c the clues as bits (4096 = the letter was sent), l the day of the last clue (before the first one: the first day he lived with the door), n knocks, h how big he was that evening (percent)}. About 55 bytes
const drDay=(t=Date.now())=>Math.floor((t-new Date(t).getTimezoneOffset()*6e4)/864e5);
function drFix(s){s=s||S;if(!s||typeof s!=='object')return s;const d=s.dr&&typeof s.dr==='object'&&!Array.isArray(s.dr)?s.dr:{},I=(v,b)=>{v=Math.floor(+v);return v>0&&isFinite(v)?Math.min(b,v):0},o={y:I(d.y,9999),by:typeof d.by==='string'?d.by.slice(0,16):'',c:I(d.c,65535),l:I(d.l,99999),n:I(d.n,9999)};if(I(d.h,200)>90)o.h=I(d.h,200);
  if(o.y&&o.y<2000)o.y=new Date().getFullYear();if(o.y&&!(o.c&1))o.c|=1;if(!o.y&&(o.c&1))o.y=new Date().getFullYear();s.dr=o;return s}
function drS(){let d=S.dr;if(!d||typeof d!=='object'||Array.isArray(d)||typeof d.c!=='number'){drFix(S);d=S.dr}if(!d.l||d.l>drDay()+1)d.l=drDay();return d}
try{drS()}catch(e){drErr(e,'fix')}
{const u=svUnion;svUnion=function(a,b){const r=u.apply(this,arguments);try{if(a&&b&&a.born===b.born&&b.dr){drFix(a);const x=a.dr,y=drFix({dr:b.dr}).dr,h=(x.c|y.c)&4095;x.l=h?Math.max(x.c&4095?x.l:0,y.c&4095?y.l:0):x.l&&y.l?Math.min(x.l,y.l):x.l||y.l;x.y=x.y&&y.y?Math.min(x.y,y.y):x.y||y.y;x.by=x.by||y.by;if(!x.h&&y.h)x.h=y.h;x.c|=y.c;x.n=Math.max(x.n,y.n)}}catch(e){}return r}}
// ---- is it time for clue n? Five days of quiet between two of them
const drHas=n=>!!(drS().c&1<<(n-1));
function drDue(n){const r=DRC[n-1],d=drS();if(!r||r.off||d.c&1<<(n-1))return false;if(n===1)return true;return !!(d.c&1)&&(!r.after||!!(d.c&1<<(r.after-1)))&&drDay()-d.l>=5}
function drGot(n){const d=drS();d.c|=1<<(n-1);d.l=drDay();try{save()}catch(e){}}
// ---- the stage. One scene at a time: Q = [[second, what happens], ...]. The picture is ours, Mocha and the guy go to their marks, everything else is quiet. A push of the stick ends it at any moment
function drKr(){try{return !!KR.on}catch(e){return false}}
const drRoom=()=>IN.on?IN.pid:null;
function drFree(){return camS.mode==='walk'&&!V2D.on&&!PU.on&&!HH.on&&!HH.inv&&!TK.open&&!popBusy()&&!wdQuiet()&&!DECO.on&&!YOU.seat&&!P21R.on&&!drKr()&&IN.ph==='idle'&&!G.sleep&&!G.biking&&mocha.visible&&!(typeof HG!=='undefined'&&HG.ph)}
function drPlay(id,Q,o){o=o||{};Object.assign(V2D,{on:1,id,Q,t:0,i:0,pid:drRoom(),mo:null,yo:null,fin:o.fin||null,ok:o.ok||0,sh:null,mt:o.mt,yt:null,wt:0});if(V2D.px==null){V2D.px=G.x;V2D.pz=G.z}try{hqOff()}catch(e){}try{tapStop()}catch(e){}if(bubbleT>0){bubbleT=0;bubble.classList.remove('show')}document.body.classList.add('hhon','drcine')}
function drStop(why){if(!V2D.on)return;const done=why==='end'||V2D.ok&&V2D.t>=V2D.ok;V2D.on=0;V2D.t=-1;drCapOff();V2D.mo=V2D.yo=V2D.yt=V2D.sh=null;V2D.pw=0;V2D.tw=0;V2D.dn=0;V2D.gk=null;document.body.classList.remove('hhon','drcine');CAM.pop('dr');if(!CAM.S.length&&camS.mode==='walk')try{CTL.h=ctlN(camS.yaw)}catch(e){}const f=V2D.fin;V2D.fin=null;if(f)try{f(done,why)}catch(e){drErr(e,'fin')}}
// his words: over his head, or, while the picture looks at something else (cap), on a slip of paper at the bottom
let drCapE=null;function drCap(t,d){if(!drCapE){drCapE=document.createElement('div');drCapE.id='drCap';drCapE.setAttribute('role','status');document.body.appendChild(drCapE)}drCapE.textContent=t;drCapE.classList.add('on');V2D.cpT=d;try{if(typeof babble==='function')babble('mocha',t)}catch(e){}}
function drCapOff(){V2D.cpT=0;if(drCapE)drCapE.classList.remove('on')}
function drSay(t,d,cap){d=d||Math.max(2.4,1.6+t.length*.05);if(cap){drCap(t,d);if(bubbleT>0){bubbleT=0;bubble.classList.remove('show')}return}drCapOff();V2D.my=1;try{say(t,d)}finally{V2D.my=0}}
{const f=say;say=function(t,d,k){if((V2D.on||PU.on)&&!V2D.my)return;return f.apply(this,arguments)}}
{const f=emoteB18;emoteB18=function(o){if((V2D.on||PU.on)&&o===mocha&&!V2D.em)return;return f.apply(this,arguments)}}
function drEm(id,d){V2D.em=1;try{emote(mocha,id,d)}finally{V2D.em=0}}
{const f=v2Threads;v2Threads=function(){return V2D.on||PU.on?[]:f.apply(this,arguments)}}
{const f=f1Tell;f1Tell=function(){return V2D.on||PU.on?'':f.apply(this,arguments)}}
// a tap on the picture does nothing while it lasts (only the stick ends it)
{const f=tapGo;tapGo=function(){if(V2D.on||PU.on)return;return f.apply(this,arguments)}}
{const f=talkTap;talkTap=function(){if(V2D.on||PU.on)return true;return f.apply(this,arguments)}}
{const f=talkOpen;talkOpen=function(){if(V2D.on||PU.on)return null;return f.apply(this,arguments)}}
{const f=v21Act;v21Act=function(){if(V2D.on||PU.on)return null;return f.apply(this,arguments)}}
{const f=inStart;inStart=function(pid,who){if(V2D.on&&who==='you')return false;return f.apply(this,arguments)}}
{const f=youSit;youSit=function(){if(V2D.on||PU.on)return false;return f.apply(this,arguments)}}
// the paper, the Today card and the like wait until the scene is over
{const f=f6Busy;f6Busy=function(){return !!(V2D.on||PU.on)||f.apply(this,arguments)}}
{const f=ntcTick;ntcTick=function(){if((V2D.on||PU.on)&&!POP.ntc.cur)return;return f.apply(this,arguments)}}
{const f=b29Return;let q=0;b29Return=function(){if(V2D.on||PU.on){clearTimeout(q);q=setTimeout(()=>{try{b29Return()}catch(e){}},1200);return}return f.apply(this,arguments)}}
const drStick=()=>Math.hypot(JOY.x,JOY.y)>.18||['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].some(k=>KEYS_DOWN[k]);
// a shot: from A to B in d seconds, [x,y,z,distance,pitch,yaw] in the world
// close to a small thing the lens may come nearer than the game allows people to come
{const f=v2Near;v2Near=function(){const r=f.apply(this,arguments),c=CAM.cur;if(c&&(c.owner==='dr'&&V2D.sh&&V2D.sh.a[6]||c.owner==='pu'&&PU.sc==='notch')&&camera.near>.36){camera.near=V2N.value=.35;camera.updateProjectionMatrix()}return r}}
// a[6]=1: aim exactly at the point (the game's own lens looks a little above it, which is right for people and wrong for a small thing on a table)
function drV(a){const d=a[3]*(innerHeight>innerWidth?1:.92);if(!a[6])return[a[0],a[1],a[2],d,a[4],a[5]];const K=(typeof STYLE!=='undefined'&&STYLE.fovK)||1,u=+FL.up||0,r=d*K*Math.cos(a[4]),h=d*K*Math.sin(a[4])+u;return[a[0],a[1]-u,a[2],Math.hypot(r,h)/K,Math.atan2(h,r),a[5]]}
// something of his stands before the lens (a sofa, a chair): then a little more from above
function drDodge(a){if(a[6]||V2D.pid!=='home')return a;const L=[];try{for(const e of nestItems()){if(e.pre||!e.placed)continue;const it=catItem(e.code),h=it?(+it.h||0)+(it.cat==='seat'?.55:0):0;/* (a seat is measured without its back) */if(h<.45)continue;const [w,d]=dFp(it,e.rot);L.push([e.lx,e.lz,w,d,h])}const q=inWend();if(nestItems().some(e=>e.tok==='w:ach'))L.push([q[0],q[1],.45,.45,1.35]);if(nestItems().some(e=>e.tok==='w:flp'))L.push([q[3],q[4],.25,.25,1.9])}catch(e){}if(!L.length)return a;const p=byId.home,b=a.slice(),K=(typeof STYLE!=='undefined'&&STYLE.fovK)||1,pr=innerHeight>innerWidth?1:.92;
  for(let n=0;n<5;n++){const D=b[3]*pr*K,cp=Math.cos(b[4]),X=b[0]+Math.sin(b[5])*cp*D-p.x,Y=b[1]+Math.sin(b[4])*D,Z=b[2]+Math.cos(b[5])*cp*D-p.z;let hit=0;for(let t=0;t<.78&&!hit;t+=.04){const x=X+(b[0]-p.x-X)*t,y=Y+(.66-Y)*t,z=Z+(b[2]-p.z-Z)*t;for(const q of L)if(Math.abs(x-q[0])<q[2]+.5&&Math.abs(z-q[1])<q[3]+.12&&y<.65+q[4]+.15){hit=1;break}}if(!hit)break;b[4]+=.09;b[3]*=.985}return b}
function drShot(a,b,d,ease){a=drDodge(a);b=b?drDodge(b):b;V2D.sh={a,b:b||a,d:d||1,t:0};const e=CAM.S.find(q=>q.owner==='dr'),v=drV(a);if(!e)CAM.push('dr',{prio:4,target:null,tx:v[0],ty:v[1],tz:v[2],dist:v[3],pitch:v[4],yaw:v[5],ease:ease||2.2,range:[.6,12],lock:true});else e.ease=ease||2.2;if(ease>20)Object.assign(camS,{tx:v[0],ty:v[1],tz:v[2],dist:v[3],pitch:v[4],yaw:v[5]})}
function drCamTick(dt){const s=V2D.sh,e=CAM.S.find(q=>q.owner==='dr');if(!s||!e)return;s.t+=dt;const k=Math.min(1,s.t/s.d),w=k*k*(3-2*k),a=drV(s.a),b=drV(s.b),m=i=>a[i]+(b[i]-a[i])*w;e.tx=m(0);e.ty=m(1);e.tz=m(2);e.dist=m(3);e.pitch=m(4);e.yaw=m(5)}
// where he is drawn: a slow glide to his mark and back again (G.x and G.z stay his own; while he would set off he waits)
function drPlace(dt,x0,z0){const on=V2D.on||PU.on&&PU.sc,m=V2D.mo;if(on&&m){if(G.mode==='travel'){G.x=x0;G.z=z0;G.vx=G.vz=0;TWD.t=0}V2D.mk=1}
  if(!V2D.mk){V2D.px=G.x;V2D.pz=G.z;return}const tx=on&&m?m[0]:G.x,tz=on&&m?m[1]:G.z,dx=tx-V2D.px,dz=tz-V2D.pz,d=Math.hypot(dx,dz),s=Math.min(d,Math.min(3.6,d*2.6+.05)*dt);if(d>1e-4){V2D.px+=dx/d*s;V2D.pz+=dz/d*s}
  if(!(on&&m)&&d<.03||d>14){V2D.mk=0;V2D.px=G.x;V2D.pz=G.z;G.navFor=null}
  const ax=V2D.px-G.x,az=V2D.pz-G.z;mocha.position.x+=ax;mocha.position.z+=az;shadowBlob.position.x=V2D.px;shadowBlob.position.z=V2D.pz;mLight.position.x+=ax;mLight.position.z+=az}
const drN=a=>Math.atan2(Math.sin(a),Math.cos(a));
// both hands free while a scene runs: the book, the mug, the phone wait
const DRHD=[];function drHands(){const on=V2D.on||PU.on&&PU.sc;if(on){if(moC.a)moC.a.visible=false;if(moC.b)moC.b.visible=false;phone.visible=false;for(const id in worn){const o=worn[id];if(o.userData.slot==='hand'&&o.visible){o.visible=false;if(!DRHD.includes(o))DRHD.push(o)}}}else if(DRHD.length){for(const o of DRHD)o.visible=true;DRHD.length=0}}
// what he looks at: V2D.mt = [x,z], or 0 = the lens
function drTurn(dt){const on=V2D.on||PU.on&&PU.sc,t=V2D.mt;let w=on&&V2D.mo?1:0;V2D.tk=clamp((V2D.tk||0)+(w?dt*2.4:-dt*3),0,1);if(V2D.tk<=0){V2D.yw=null;return}const y=t?Math.atan2(t[0]-V2D.px,t[1]-V2D.pz):Math.atan2(camera.position.x-V2D.px,camera.position.z-V2D.pz)+(V2D.mta||0);
  if(V2D.yw==null)V2D.yw=G.yaw;V2D.yw+=drN(y-V2D.yw)*Math.min(1,dt*3.6);const e=V2D.tk*V2D.tk*(3-2*V2D.tk);mocha.rotation.y=G.yaw+drN(V2D.yw-G.yaw)*e}
function drTickS(dt){if(V2D.cpT>0&&(V2D.cpT-=dt)<=0)drCapOff();if(!V2D.on)return;V2D.t+=dt;const a=G.act;
  if(drStick()&&V2D.t>.4){drStop('you');return}if(TK.open||camS.mode!=='walk'||YOU.seat||drKr()||!mocha.visible||G.mode==='trip'||drRoom()!==V2D.pid||hhD()>22||V2D.id==='measure'&&!(a&&a.fx==='measure'&&G.mode==='activity')){drStop('off');return}
  drCamTick(dt);while(V2D.on&&V2D.i<V2D.Q.length&&V2D.t>=V2D.Q[V2D.i][0]){try{V2D.Q[V2D.i][1]()}catch(e){drErr(e,V2D.id+' '+V2D.i)}V2D.i++}if(V2D.on&&V2D.i>=V2D.Q.length)drStop('end')}
function drWay(o,dt){const k=o[0].toFixed(1)+o[1].toFixed(1);if(V2D.wk!==k){V2D.wk=k;V2D.wn=0;V2D.wy=null}if((V2D.wn-=dt)<=0){V2D.wn=.35;V2D.wy=null;let c=1;const L=Math.hypot(o[0]-YOU.x,o[1]-YOU.z);for(let t=.3;t<L&&c;t+=.3)if(!youFree(YOU.x+(o[0]-YOU.x)*t/L,YOU.z+(o[1]-YOU.z)*t/L))c=0;if(!c)try{const r=navRoute(YOU.x,YOU.z,o[0],o[1],AG.you,{grass:1});if(r&&r.ok)for(let i=1;i<r.n;i++)if(Math.hypot(r.P[2*i]-YOU.x,r.P[2*i+1]-YOU.z)>.45){V2D.wy=[r.P[2*i],r.P[2*i+1]];break}}catch(e){}}if(V2D.wy&&Math.hypot(V2D.wy[0]-YOU.x,V2D.wy[1]-YOU.z)<.25)V2D.wn=0;return V2D.wy}
// the guy goes to his mark by himself (V2D.yo) and looks at V2D.yt
{const f=flEase;flEase=function(sat,dt){if((V2D.on||PU.on===2)&&!HH.on&&!sat&&dt>0&&V2D.yo&&!IN.lock){const o=V2D.yo,dx=o[0]-YOU.x,dz=o[1]-YOU.z,d=Math.hypot(dx,dz);if(d>.75&&!(V2D.yb>2.4)){/* furniture in the way: the proper way round it, as when you tap somewhere */const w=drWay(o,dt),wx=(w?w[0]:o[0])-YOU.x,wz=(w?w[1]:o[1])-YOU.z,wd=Math.hypot(wx,wz)||1;flGo(wx/wd,wz/wd,w?4.2:Math.min(4,d*3.2),dt,1)}else if(d>.05&&youFree(o[0],o[1])){/* the last step is exact: Mocha's soft shove does not count here */const s=Math.min(d,Math.min(2.4,d*4+.2)*dt);YOU.x+=dx/d*s;YOU.z+=dz/d*s;YOU.moving=d>.2?.4:.15;const t=d>.4?o:V2D.yt||[V2D.px,V2D.pz],a=Math.atan2(t[0]-YOU.x,t[1]-YOU.z);YOU.yaw+=drN(a-YOU.yaw)*Math.min(1,dt*4.5)}else{YOU.moving=0;F2W.vx=F2W.vz=0;F2W.sp=0;const t=V2D.yt||[V2D.px,V2D.pz],a=Math.atan2(t[0]-YOU.x,t[1]-YOU.z);YOU.yaw+=drN(a-YOU.yaw)*Math.min(1,dt*4.5)}
   /* a chair in the way: he stops where he is */const mv=Math.hypot(YOU.x-(V2D.lx||0),YOU.z-(V2D.lz||0));V2D.yb=d>.1&&mv<.004?(V2D.yb||0)+dt:0;V2D.lx=YOU.x;V2D.lz=YOU.z;return}return f.apply(this,arguments)}}
// clean glass: nothing but the picture and his words
{const st=document.createElement('style');st.textContent=`body.drcine :is(#top,#mochaPill,#sky,.spk,#dock,#flSat,#flDots,#zoom,#emoteBtn,#emoteFan,#near,.v22tag,#chatwrap,.hudS,.hudMore,.hudPop,#ptag,.cabChip,.b9ban,.nbP,#bubble2,#bubble3,#toast,#knock,#edge){opacity:0!important;pointer-events:none!important;transition:opacity .35s!important}body.drcine :is(#joy,.stick){opacity:0!important}#drCap{position:fixed;left:50%;bottom:calc(12.5vh + env(safe-area-inset-bottom));transform:translate(-50%,8px);width:max-content;max-width:min(80vw,340px);box-sizing:border-box;background:#FFF8EC;color:#3A2A20;border-radius:20px;padding:11px 19px 12px;font-size:16.5px;font-weight:600;line-height:1.32;text-align:center;box-shadow:0 0 0 1.5px rgba(201,160,106,.6),0 6px 18px rgba(30,20,30,.3);opacity:0;transition:opacity .3s,transform .3s;pointer-events:none;z-index:30}#drCap.on{opacity:1;transform:translate(-50%,0)}@media (orientation:landscape) and (max-height:520px){#drCap{bottom:calc(3vh + env(safe-area-inset-bottom));font-size:14px;padding:7px 15px 8px;max-width:60vw}}`;document.head.appendChild(st)}
