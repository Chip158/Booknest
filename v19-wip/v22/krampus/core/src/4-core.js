// ---- KR 4: the resident. His body comes from the people kit (FOLKB.krampus); a small ghost stands in as long as it is not there. Every height is taken from the body, never a number ----
const KRC={id:'krampus',name:'Krampus',species:'mountain spirit',pr:'he',kind:'cast',role:'keeper of the List (coal in winter, ice in summer)',home:'caboose',
 likes:['licorice','firewood','warm mittens','paper and ink','black coffee'],dislikes:['glitter','fireworks','being thanked'],look:{fur:'#3b3150',light:'#8272a0',body:'#5a2230',ears:'none',snout:'short',sc:1},spot:[-37.6,30.2,1.22]};
HOMEPT.caboose={x:139.4,z:25,name:'the red caboose',ids:['krampus'],win:'caboose'};TSP.caboose=[139.4,25,0,'the red caboose'];
VOX.krampus=['sawtooth',118,2,7,'heh',800];TKTOP.krampus=['leavenworth'];SPEMO['mountain spirit']='🔔';GIFT_LK.krampus='candle lantern knit wool carved wood rustic winter baking coal licorice';
Object.assign(YOUX,{krc:{name:'lump of good coal',e:'🪨',price:3,cat:'find',tags:['coal','cozy','winter']},krx:{name:'lump of coal with a red bow',e:'🪨',price:3,cat:'find',tags:['coal','cozy','winter']},krb:{name:'small brass bell with a red thread',e:'🔔',price:1,cat:'find',tags:['keep']}});
PALS.push(['krampus','tamarack','horns'],['krampus','rowan','ticket'],['krampus','rosalind','ledger']);
for(const k in KRNB){const W=P21W[k];if(W){W.d.push(KRNB[k]);(W.n||(W.n=[])).push(['krampus',KRNB[k]])}}
TAML.new.push(...KRTAM.new);TAML.about.push(...KRTAM.about);P21W.tamarack.d.push(...KRTAM.new);P21W.tamarack.n.push(['krampus',KRTAM.about[0]]);
SFXR.krbell=()=>[AO(392,.5,.16,{w:'triangle'}),AO(587,.35,.08),AO(1046,.12,.04),AO(392,.4,.07,{at:.17})];SFXN.krbell=.32;ARL.krbell=.3;// a small cow bell, lower and rounder than Tamarack's
await BOOT.r();
// KR: what every scene uses. on = the running scene (or null), warm = {place id: warm until (ms)} for the chimneys, H = who holds him still and until when
const KR={on:null,warm:{},o:null,c:KRC,H:new Map(),ps:null,g:null,w:null,s0:null,q:0,pass:0,err:0,gait:{d:0,s:0,on:0,off:0,mv:0,bell:-1e9,x:0,z:0},ask:0,sv:0,hugs:0,hugD:0};
function krE(e,w){if(KR.err++<8)console.error('KRAMPUS',w||'',e)}
try{const g=castBuild(KRC);g.position.set(-37.6,floorAt(-37.6,30.2),30.2);g.visible=false;scene.add(g);const r=castReg(KRC,g);r.y0=g.position.y;r.drive=cDrive;r.post=cPost;CAST.push(KRC);CASTB.krampus=KRC;NBI=null;KR.o=g;TPC.clear()}catch(e){krE(e,'body')}
await BOOT.r();
// ---- KR 5: the small stable door for the scenes ----
// the save, always whole (S may be another object after a sync); his two talk counters live in S.p21 while he is known there, S.kr keeps them
function krS(){if(KR.s0!==S||!S.kr||typeof S.kr.ev!=='object'){KR.s0=S;krFix(S);if(!S.kr.w0)S.kr.w0=Date.now();try{const P=p21S();P.ab.krampus=Math.max(P.ab.krampus|0,S.kr.ab);P.sp.krampus=P.sp.krampus|0||S.kr.sp}catch(e){}}return S.kr}
const krT=()=>TN.krampus;
// {name} {me} = the player, {n} a number, {g} a gift, {place} a place, {wx} the weather
function krFill(s,o){o=o||{};return String(s==null?'':s).replace(/\{(\w+)\}/g,(m,k)=>o[k]!=null?o[k]:k==='me'?youName():k==='name'?p21Name():k==='wx'?p21Wx():m)}
// he never uses contractions, not even in a line that others wrote for everybody
const KRPL=[[/\bcan't\b/gi,'cannot'],[/\bwon't\b/gi,'will not'],[/\bain't\b/gi,'is not'],[/\blet's\b/gi,'let us'],[/n't\b/gi,' not'],[/\bi'm\b/gi,'i am'],[/'re\b/gi,' are'],[/'ve\b/gi,' have'],[/'ll\b/gi,' will'],[/\b(it|he|she|that|what|there|here|who|where|how)'s\b/gi,'$1 is'],[/\b(i|you|he|she|we|they|it)'d\b/gi,'$1 would'],[/\u2014|\u2013/g,', '],[/\u2026/g,'...'],[/\b(hmph|gonna|wanna)\b[.,]?\s*/gi,'']];
function krPlain(s){s=String(s||'').replace(/\u2019/g,"'");for(const [a,b] of KRPL)s=s.replace(a,b);return s}
KR.obj=()=>KR.o;
KR.pos=()=>{const o=KR.o,n=krT();if(!o)return null;return{x:o.position.x,y:o.position.y,z:o.position.z,ry:o.rotation.y,hide:!n||!!n.hide||!o.visible,in:n?n.inP:null,walk:!!(n&&n.walk),place:n&&n.b?n.b[3]:null,verb:n&&n.b?n.b[5]:null}};
KR.top=()=>{const o=KR.o;return o?(o.userData.top||2)*(o.scale.y||1):2};
KR.S=()=>krS();
KR.dist=()=>{const p=KR.pos();return!p||p.hide||p.in&&!(IN.on&&IN.pid===p.in)?1e9:Math.hypot(p.x-YOU.x,p.z-YOU.z)};
// he stands still for this reason until it is freed (or s seconds are over, so he can never be stuck)
KR.hold=(why,s)=>{KR.H.set(why||'?',Date.now()+(s||300)*1e3);const n=krT();if(!n)return;n.walk=false;const k=TK.stash&&TK.stash.id==='krampus'?TK.stash:null;if(k){k.pin=1e15;k.walk=false}else n.pin=1e15};
KR.free=why=>{if(why==null)KR.H.clear();else KR.H.delete(why);if(KR.H.size)return;const n=krT();if(!n)return;const k=TK.stash&&TK.stash.id==='krampus'?TK.stash:null;if(k){k.pin=0;k.walk=false}else n.pin=0;n.key=null;KR.g=null;TSPD.krampus=2.8};
KR.held=()=>KR.H.size>0;
// put him somewhere (only while held), turn him, let him walk there: go(x,z,ry,whenThere,speed)
KR.put=(x,z,ry)=>{const n=krT(),o=KR.o;if(!n||!o)return;KR.g=null;n.walk=false;n.hide=false;n.inP=null;n.x=n.w.x=x;n.z=n.w.z=z;if(ry!=null)n.ry=n.w.ry=ry;n.w.hide=false;n.w.inP=null;o.position.set(x,navFloor(x,z),z);o.rotation.y=n.ry;o.visible=true;KRC.lod.y0=o.position.y};
KR.face=(x,z,k)=>{const n=krT(),o=KR.o;if(!n||!o)return;const a=Math.atan2(x-n.x,z-n.z),d=Math.atan2(Math.sin(a-n.ry),Math.cos(a-n.ry));n.ry+=d*(k==null?1:Math.min(1,k));o.rotation.y=n.ry};
KR.go=(x,z,ry,cb,spd)=>{const n=krT(),T=KRC.lod&&KRC.lod.T;if(!n||!T)return false;KR.hold('go',120);n.w.x=x;n.w.z=z;n.w.ry=ry==null?Math.atan2(x-n.x,z-n.z):ry;n.w.hide=false;n.w.inP=null;TSPD.krampus=spd||2.8;KR.g={cb,t:0};tGo(T,false);return true};
// a pose on top of what he does. The body has its own (userData.kr.pose, names in krampus/body/API.md: boo shy list snap private write kneel carry shout coal give hide peek sweep pan toss hug knock shoe point pockets);
// KRP is for a body without them and for the few names it does not know. third = options of the body's pose (or a number: where he looks). null = back to his day, and that has poses too (KRV)
const KRV={krlist:'list',krread:'list',krmeet:'list',krcoal:'coal',krsweep:'sweep',krsmoke:'pan',krpeek:'hide',krice:'give'};
const KRPN={up:'boo',read:'list'},KRBP=new Set('boo shy list snap private write kneel carry shout coal give hide peek sweep pan toss hug knock shoe point pockets'.split(' '));// other names for the same; what the body can do
const KRP={read:{st:'read'},list:{st:'read'},wave:{st:'wave'},seat:{st:'seat'},sit:{st:'sit'},nap:{st:'nap'},
 snap:{},give:{f:u=>{u.arms[1].rotation.x=-1.25}},hug:{f:(u,t)=>KRP.stiff.f(u,t)},boo:{f:(u,t)=>KRP.up.f(u,t)},up:{f:(u,t)=>{for(const i of[0,1]){u.arms[i].rotation.x=-2.7+Math.sin(t*9+i)*.05;u.arms[i].rotation.z=(i?1:-1)*.5}}},
 stiff:{f:(u,t)=>{for(const i of[0,1]){u.arms[i].rotation.x=-.12;u.arms[i].rotation.z=(i?1:-1)*.3}u.head.rotation.x=-.08}},
 bow:{f:(u,t,k)=>{u.head.rotation.x+=.5*k}},shy:{f:(u,t,k)=>{u.head.rotation.y+=.85*k;u.head.rotation.x+=.2*k}},
 carry:{f:u=>{u.arms[0].rotation.x=u.arms[1].rotation.x=-1}},knock:{f:(u,t)=>{u.arms[1].rotation.x=-1.5+Math.max(0,Math.sin(t*11))*.35}},sweep:{f:(u,t)=>VERBS.sweep(u,t)},stamp:{f:(u,t)=>{const a=Math.sin(t*7);u.legs[0].rotation.x=Math.max(0,a)*.5;u.legs[1].rotation.x=Math.max(0,-a)*.5}}};
const krB=()=>KR.o&&KR.o.userData.kr||null;// the body's own door
KR.pose=(name,s,o)=>{const B=krB(),was=KR.ps;KR.ps=name?{n:name,t:0,s:s||0,look:typeof o==='number'?o:0,o:o&&typeof o==='object'?o:null}:null;KR.pv='';if(B)krPose(B);return!!name};
// what the body shows now: the pose somebody asked for, else (no scene, no talk) what his day says, else his own stance
function krPose(B){const p=KR.ps,n=krT(),v=!KR.on&&n&&n.b&&!n.hide&&!(TK.open&&TK.id==='krampus')&&n.verb!=='wave'?KRV[n.b[5]]||null:null,q=p?KRPN[p.n]||p.n:v,k=q&&KRBP.has(q)?q:null,key=k+(p?p.n:'');if(key===KR.pv)return;KR.pv=key;B.pose(k,p&&p.o||undefined)}
function krHook(){const r=KRC.lod;if(!r||!r.T||r.kr)return;r.kr=1;const d0=r.drive,p0=r.post;
 r.drive=function(r,dt,t){d0.apply(this,arguments);const B=krB(),p=KR.ps;if(p){p.t+=dt;if(p.s&&p.t>p.s)KR.ps=null}if(B)krPose(B);if(!KR.ps)return;const u=r.obj.userData,q=KRP[p.n];if(u.st){u.st.pose=q&&q.st||null;if(p.look)u.st.look=p.look}};
 r.post=function(r,dt,t){const p=KR.ps,u=r.obj.userData;if(!p||r.mv)return p0.apply(this,arguments);const q=KRP[p.n];if(q&&q.f&&u.arms&&!(u.kr&&KRBP.has(KRPN[p.n]||p.n)))q.f(u,t,Math.min(1,p.t/.35))}}
KR.say=(text,s,o)=>{const t=krFill(text,o);npcSay('krampus',t,s||Math.max(2.8,t.length/13));return t};
KR.bell=(g,k)=>{const p=KR.pos(),B=krB();if(!p)return;if(B&&B.jingle)B.jingle(.7);KR.gait.bell=performance.now();audShot('krbell',{x:p.x,z:p.z,ref:3,max:14,g:g==null?1:g,k:k||1})};
KR.ring=()=>{KR.bell(1);setTimeout(()=>KR.bell(.8,1.12),310);setTimeout(()=>KR.bell(.6,.94),660)};
KR.busy=()=>!!KR.on||TK.open||IN.on||popBusy()||p21Busy()||!!V21P.arv;
KR.met=()=>!!krS().met;
function krReplan(){for(const k of [...TPC.keys()])if(k.startsWith('krampus'))TPC.delete(k);const n=krT();if(n)n.key=null}
KR.save=()=>{clearTimeout(KR.sv);KR.sv=setTimeout(()=>{try{save()}catch(e){}},900)};
KR.metNow=t=>{const K=krS();if(!K.met){K.met=t||Date.now();KR.w=false;krReplan();KR.save()}return K.met};
// mark('rd') +1 · mark('g','mug') · mark('fl',4) sets bits (cr sm fl fn) · mark('ev.eve') this year · mark('rk.krboo') today · mark('rt',5) sets
KR.mark=(key,v)=>{const K=krS(),m=/^(ev|rk)\.(\w+)$/.exec(key);if(m)K[m[1]][m[2]]=v==null?(m[1]==='ev'?new Date().getFullYear():dkey(Date.now())):+v||0;else if(/^(cr|sm|fl|fn)$/.test(key))K[key]=(K[key]|0)|(v|0);else if(key==='g')K.g=String(v||'').slice(0,24);else K[key]=v==null?(+K[key]||0)+1:+v||0;krFix(S);KR.save();return m?S.kr[m[1]][m[2]]:S.kr[key]};
// a stove is warm: the chimney of that house smokes for min minutes (a house without a chimney needs its own CHIM entry)
KR.heat=(id,min)=>{KR.warm[id]=Date.now()+(min||20)*6e4};
{const h0=hearthLit;hearthLit=function(H,h){if(H&&H.p&&KR.warm[H.p.id]>Date.now())return true;return h0.apply(this,arguments)}}
// one scene at a time. o: {frame(dt,R), cam(dt,R) sets the camera, you(dt,R) moves the player (true = the normal walking waits), tap(R), end(why,R), btn:'Let me down', sec: at most so long, talk:1 = cards may open}
{const st=document.createElement('style');st.textContent="#krout{position:fixed;right:16px;bottom:calc(28px + env(safe-area-inset-bottom));z-index:31;display:none;font:700 15px ui-rounded,system-ui,sans-serif;padding:12px 16px;min-height:48px;border-radius:24px;border:1px solid #CDB48E;background:#FFF6E6;color:#3A2A22;box-shadow:0 3px 0 rgba(58,42,34,.16)}#krout.on{display:block}body.kron #edge{display:none!important}";document.head.appendChild(st)}
function krBtn(t){let b=KR.el;if(!b){if(!t)return;b=KR.el=document.createElement('button');b.id='krout';b.onclick=e=>{e.stopPropagation();KR.stop('cancel')};document.body.appendChild(b)}if(t)b.textContent=t;b.classList.toggle('on',!!t)}
KR.start=(k,o)=>{if(KR.on)return null;const R=KR.on=Object.assign({k,t:0,n:0},o||{});KR.hold('scene',(R.sec||180)+5);krBtn(R.btn||'');document.body.classList.add('kron');return R};
KR.stop=why=>{const R=KR.on;if(!R)return false;KR.on=null;krBtn('');document.body.classList.remove('kron');KR.pose(null);try{R.end&&R.end(why||'done',R)}catch(e){krE(e,'end '+R.k)}KR.free('scene');return true};
let krBusy0;{const b0=popBusy;krBusy0=b0;popBusy=function(){return!!(KR.on&&!KR.on.talk)||b0.apply(this,arguments)}}
// a scene keeps cards and notices away, but not his own bubble; while he speaks in a scene, Mocha's bubble waits
{const p0=popBub;popBub=function(){const R=KR.on;if(!R)return p0.apply(this,arguments);const b=POP.busy,t=bubbleT;let q=false;try{q=krBusy0()}catch(e){}if(!q)POP.busy=false;if(kBub&&kBub.t>0&&kBub.k.id==='krampus')bubbleT=0;try{return p0.apply(this,arguments)}finally{POP.busy=b;if(!bubbleT)bubbleT=t}}}
{const f0=fmTele;fmTele=function(){if(KR.on)KR.stop('cancel');return f0.apply(this,arguments)}}
{const b0=fsBend;fsBend=function(){const R=KR.on;if(R&&R.cam)try{R.cam(Math.min(.1,KR.dt||.016),R);skyDome.position.copy(camera.position)}catch(e){krE(e,'cam');KR.stop('error')}return b0.apply(this,arguments)}}
{const u0=updateYou;updateYou=function(dt){const R=KR.on;if(R&&R.you)try{if(R.you(dt,R)===true)return}catch(e){krE(e,'you');KR.stop('error')}return u0.apply(this,arguments)}}
{const c0=tChatScan;tChatScan=function(){if(KR.on)return;return c0.apply(this,arguments)}}
// a tap in a scene belongs to the scene; the button "Talk to Krampus" ends it and talks
{const t0=tap;tap=function(){if(KR.on&&!KR.on.talk)return;return t0.apply(this,arguments)}}
{const t0=talkTap;talkTap=function(){if(KR.on&&!KR.on.talk)return false;return t0.apply(this,arguments)}}
{const t0=talkOpen;talkOpen=function(){if(KR.on&&!KR.on.talk)KR.stop('talk');return t0.apply(this,arguments)}}
addEventListener('pointerdown',e=>{const R=KR.on;if(R&&R.tap&&e.target&&e.target.id==='c')try{R.tap(R)}catch(x){krE(x,'tap')}},true);
// ---- KR 6: once a frame and once a second ----
function krFrame(dt){const n=krT(),o=KR.o;if(!n||!o)return;KR.dt=dt;krHook();
 const A=KR.g;if(A){A.t+=dt;if(!n.walk||A.t>90){if(n.walk)tSnap(KRC.lod.T);KR.g=null;TSPD.krampus=2.8;if(A.cb)try{A.cb()}catch(e){krE(e,'go')}if(!KR.g)KR.free('go')}}
 const R=KR.on;if(R){R.t+=dt;try{if(R.frame)R.frame(dt,R)}catch(e){krE(e,R.k);KR.stop('error')}if(KR.on===R&&R.t>(R.sec||180))KR.stop('time')}
 // hoof, paw, hoof, paw: only near you, twelve seconds at most, then a pause. The bells when he starts and stops, and now and then on the way
 const g=KR.gait,x=n.x,z=n.z,mv=o.visible&&!n.hide&&Math.hypot(x-g.x,z-g.z)>dt*.3&&n.walk?1:0;n.aF=0;
 if(mv||g.mv){const d=camS.mode==='walk'&&!IN.on?Math.hypot(x-YOU.x,z-YOU.z):1e9,now=performance.now();if(d<14&&mv!==g.mv&&now-g.bell>2500)KR.bell(mv?.8:1);
  if(mv&&d<9){if(g.off>0)g.off-=dt;else{g.on+=dt;g.d+=Math.hypot(x-g.x,z-g.z);if(g.d>.8){g.d=0;g.s^=1;audShot(g.s?'tok':'step',g.s?{x,z,ref:2,max:9,g:.16,k:.7}:{x,z,ref:2,max:9,g:.4,f:WEATHER.kind==='snow'?'snow':'sidewalk'});if(now-g.bell>6000)KR.bell(.45)}if(g.on>12){g.on=0;g.off=20}}}else{g.on=0;if(g.off>0)g.off-=dt}}
 g.mv=mv;g.x=x;g.z=z}
V21.tick.push(krFrame);
function krSeen(){const o=KR.o;if(!o||!o.visible||KRC.lod.lvl<0)return false;const v=V21P.w.copy(o.position);v.y+=1.2;if(v.distanceTo(camera.position)>70)return false;v.project(camera);return v.z<1&&Math.abs(v.x)<1.15&&Math.abs(v.y)<1.2}
const krAt=k=>{const p=KR.pos(),q=TSP[k];return!!p&&!p.hide&&!p.walk&&!!q&&Math.hypot(p.x-q[0],p.z-q[1])<1.2};
function krTick(){if(!S||!S.you)return;const K=krS(),now=Date.now(),n=krT();
 try{const P=p21S();K.ab=P.ab.krampus|0;K.sp=P.sp.krampus|0}catch(e){}
 if(!K.wt&&!K.met){if(krOld())K.wt=now;else if(S.r16!==0||camS.mode==='walk')K.wt=now+18e4}
 // the wait begins or ends: a new day plan. When nobody can see him he is simply there; seen, he walks
 const w=krWaits(now);if(w!==KR.w){if(KR.w!=null&&w&&n&&!krSeen())KR.o.visible=false;KR.w=w;krReplan()}
 if(!(K.fl&1)&&(K.met||K.wt&&now>=K.wt)){KR.mark('fl',1);addEntry('Town',KRFIRST,'Maple Row',now,true);try{newsPush('visitor',KRNEWS.first,'station',now,['krampus'],true)}catch(e){}}
 // no reason to stand still any more: back to his day
 for(const [k,t] of KR.H)if(t<now)KR.free(k);if(n&&!KR.H.size&&n.pin>now+1e8){n.pin=0;n.key=null}
 if(S.kr.fl&4&&canPut(YOUX.krc)){S.kr.fl&=~4;putItem('krc',0);toast('🪨 a lump of coal has found its way into your pocket')}
 {const B=krB(),D=new Date(now),md=(D.getMonth()+1)*100+D.getDate();if(B)B.sock=md>=1225||md<=106?1:0}// the stocking Mocha hung on his left horn
 const d=camS.mode==='walk'?KR.dist():1e9,busy=KR.busy();
 // he has not met you: the question (once a day), or you simply walk up to him
 if(w&&n&&!busy&&!document.hidden&&krAt('krmeet')){KR.q=bubbleT>0||F6.pend?Math.min(KR.q,3):KR.q+1;if(d<7&&d>1&&!YOU.seat)KR.meetScene(1);else if(KR.q>=9&&K.nt!==dkey(now)&&S.r16!==0&&!(camS.mode==='walk'&&YOU.moving))krOffer()}else KR.q=0;
 // passing by: one short line in 75 seconds
 if(!w&&!busy&&n&&d<6&&d>1.2&&now>KR.pass&&!(kBub&&kBub.t>0)&&!TOWN.chat){KR.pass=now+75e3;KR.say(lzBag('kr',KRX.pass),3)}}
LIFE.every(()=>{try{krTick()}catch(e){krE(e,'tick')}},1000);
// ---- KR 7: going to him, and the first meeting ----
// the pictures of his places: where you stand, where the camera stands, where it looks
const KRARR={krsq:{you:[-34.4,31.8],cam:[-28.6,2.8,27.6],look:[-37.6,1.6,30.4]},krmeet:{you:[40.7,60.2],cam:[39.2,2.9,65],look:[42.9,1.6,55.9]},krpeek:{you:[40.7,60.2],cam:[39.2,2.9,65],look:[45.9,1.5,55.6]},krice:{you:[-58,13],cam:[-60.4,2.6,16.6],look:[-53.4,1.6,12.2]}};
function krPic(s,name){const r=p21Go(Object.assign({snd:null,dur:2.6},s),name),p=KR.pos();if(r&&V21.hold&&p)V21.hold.oy=-Math.min(.36,1.05/Math.max(2.5,Math.hypot(p.x-s.you[0],p.z-s.you[1])));return r}// afterwards he stands a good metre beside your head, near or far
function krArrive(s){return fmTele(s.you[0],s.you[1])&&krPic(s,'Krampus')}
// nothing in the way of a camera here (a wall, a stall, the big tree)
function krOpen(x,z){const h=COL.hit(x,z,.4);if(h&&h<4||inFoot(x,z,.4))return false;try{if(WMK.tree&&WMK.tree.visible&&Math.hypot(x-TOWNTREE.x,z-TOWNTREE.z)<3.4)return false}catch(e){}return true}
KR.goTo=()=>{try{const p=KR.pos();if(!p)return false;if(p.hide){fmSay('🔔','Krampus is asleep',KRMORE.asleep);return false}if(p.in&&byId[p.in])return fmGoPlace(byId[p.in],'krampus');
  if(krWaits(Date.now())&&krAt('krmeet')&&!KR.on)return KR.goMeet();
  const A=!p.walk&&KRARR[p.place];if(A&&krAt(p.place)&&walkable(A.you[0],A.you[1])&&youFree(A.you[0],A.you[1])){KR.pass=Date.now()+2e4;return krArrive(A)}
  // anywhere else: a free spot before him, and the camera behind your shoulder
  const o=KR.o.position,h=KR.top()*.62;for(let i=0;i<34;i++){const j=i%17,a=p.ry+(j%2?1:-1)*Math.ceil(j/2)*.3,d=4.2,x=p.x+Math.sin(a)*d,z=p.z+Math.cos(a)*d;if(!(walkable(x,z)&&youFree(x,z)&&fmJoin(x,z,p.x,p.z)))continue;
   if(i<17){let ok=1;for(let q=1;q<=5&&ok;q++)if(!krOpen(x+Math.sin(a)*q*1.1+Math.cos(a)*-.3*q,z+Math.cos(a)*q*1.1+Math.sin(a)*.3*q))ok=0;if(!ok)continue}if(!fmTele(x,z))return false;
   const ux=YOU.x,uz=YOU.z,y=Math.atan2(p.x-ux,p.z-uz),f=navFloor(ux,uz),cx=ux-Math.sin(y)*4.6+Math.cos(y)*1.8,cz=uz-Math.cos(y)*4.6-Math.sin(y)*1.8;KR.pass=Date.now()+2e4;KR.hold('visit',9);return krPic({you:[ux,uz],cam:[cx,f+2.5,cz],look:[p.x,p.y+h,p.z],track:v=>v.set(o.x*.7+ux*.3,o.y+h,o.z*.7+uz*.3)},'Krampus')}
  return fmTele(p.x+2,p.z+2)}catch(e){krE(e,'goTo');return false}};
function krOffer(){KR.q=0;p21AskCard('Somebody with horns is standing outside your cabin. He has a very big book.','Go and look','Later',v=>{KR.mark('nt',dkey(Date.now()));if(v)KR.goMeet()})}
KR.goMeet=()=>{const A=KRARR.krmeet;if(!fmTele(A.you[0],A.you[1]))return false;KR.put(42.9,55.9,-.35);krPic(A,'');KR.meetScene(0);return true};
// 5.0 the first meeting: he looks up, shuts the book, arms up, BOO, and then nothing happens. A tap takes the next bubble. from = 1: you walked up to him, no arrival picture
KR.meetScene=from=>{if(KR.on||KR.met())return null;if(!from)KR.bell(.5);const at=[1.6,2.4,5.2,9,12],cp=new THREE.Vector3(),lp=new THREE.Vector3(),m=new THREE.Vector3();
 // over your shoulder, him in the middle: eases in from wherever the camera was
 const cam=(dt,R)=>{if(V21P.arv)return;const p=KR.pos(),dx=p.x-YOU.x,dz=p.z-YOU.z,L=Math.hypot(dx,dz)||1,ux=dx/L,uz=dz/L,f=navFloor(YOU.x,YOU.z);R.e=Math.min(1,(R.e||0)+dt/1.1);const k=R.e*R.e*(3-2*R.e),b=Math.max(4.3,9.2-L);
  m.set(YOU.x-ux*b+uz*1.35,f+2.8,YOU.z-uz*b-ux*1.35);camera.getWorldDirection(lp).multiplyScalar(L+b).add(camera.position);cp.copy(camera.position).lerp(m,k);lp.lerp(m.set(p.x-ux*.8,p.y+KR.top()*.52,p.z-uz*.8),k);camera.position.copy(cp);camera.lookAt(lp);camS.yaw=Math.atan2(-ux,-uz);CTL.h=camS.yaw};
 KR.pose(from?null:'list');return KR.start('meet',{sec:40,cam,t:from?1.5:0,tap:R=>{if(R.t>2.4&&R.n<at.length)R.t=Math.max(R.t,at[R.n])},frame(dt,R){if(R.t>1.4)KR.face(YOU.x,YOU.z,dt*5);if(camS.mode!=='walk'||IN.on||Math.hypot(YOU.x-krT().x,YOU.z-krT().z)>14&&R.t>3){KR.stop('left');return}
  while(R.n<at.length&&R.t>=at[R.n]){const i=R.n++;if(i===0){krT().verb=null;KR.pose('snap');try{emote(KR.o,'!',1.4)}catch(e){}}
   else if(i===1){KR.pose('boo');KR.say(KRX.meet[0],2.6);const p=KR.pos();try{sfx('boo',{x:p.x,z:p.z,k:.6,g:.8})}catch(e){}KR.ring();try{setFace(KR.o,'surprised',2.4)}catch(e){}}
   else if(i===2){KR.pose('shy');KR.say(KRX.meet[1],3.7)}else if(i===3){KR.pose(null);KR.say(KRX.meet[2],3.2)}
   else{KR.stop('talk');talkOpen('krampus');return}}}})};
// ---- KR 8: the chip on the map ----
{const c0=fmChips;fmChips=function(){const r=c0.apply(this,arguments);if(!KR.o)return r;const L=r.split('</button>').filter(Boolean).map(x=>x+'</button>');if(!L.length||r.includes('data-fmgo="krampus"'))return r;while(L.length>4)L.pop();
 L.splice(1,0,'<button data-fmgo="krampus" aria-label="go to Krampus"><i aria-hidden="true">🔔</i><span>Krampus</span></button>');FM.chips=FM.chips.slice(0,4);FM.chips.splice(1,0,'krampus');return L.join('')}}
{const b0=fmBuild;fmBuild=function(){const r=b0.apply(this,arguments),w=FM.el&&FM.el.querySelector('.fmCh');if(w&&!w.kr){w.kr=1;w.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-fmgo="krampus"]');if(!b)return;e.stopImmediatePropagation();e.stopPropagation();KR.goTo()},true)}return r}}
// ---- KR 9: talking. Who he is, his story, his days and the neighbours come from P21W.krampus by themselves; here is what belongs to the moment ----
function krHols(t){const d=new Date(t),md=(d.getMonth()+1)*100+d.getDate(),L=[];try{for(const h of holsOn(t))L.push(h.id)}catch(e){}if(md===1205)L.push('dec5');if(md===1206)L.push('dec6');if(md>=1226||md<=105)L.push('smoky');if(md===106)L.push('jan6');return L.filter(k=>own(KRX.hol,k))}
function krHi(){const now=Date.now(),h=hourAt(now),r=Math.random(),H=krHols(now),k=WEATHER.kind,s=krSeason(now),wx={rain:'rain',drizzle:'rain',snow:'snow',fog:'fog',storm:'storm',clear:s==='summer'?'hot':h>8&&h<17?'sun':''}[k]||'';
 if(H.length&&r<.45){const q=H[H.length-1],L=KRX.hol[q];return q==='jan6'?L[h>=18.7?1:0]:p21Pick(L)}
 if(wx&&r<.62){const L=KRX.wx[wx];return p21Pick(wx==='hot'&&new Date(now).getMonth()!==6?[L[0],L[2]]:L)}
 if(r<.78){if(h>=5&&h<11){let sn=false;try{sn=k==='snow'||!!WMK.on}catch(e){}return p21Pick(sn?KRX.morning:KRX.morning.slice(0,2))}if(h>=17&&h<22)return p21Pick(KRX.evening);if(h>=22||h<5)return p21Pick(KRX.night)}
 return p21Pick(r<.88?KRX.sea[s]:KRX.hi)}
// he does not bring you news about himself
function krNew(){const N=(S.town&&S.town.news)||[],b=nBit('krampus');for(const n of N)if(nHas(n[4],b)&&!nHas(n[4],NB_U)&&/krampus|with horns|warm coal/i.test(n[2]))n[4]-=Math.pow(2,b);return null}
function krReply(k,ctx){const K=krS(),X=KRX;switch(k){
 case'first':case'hi':if(!K.met){KR.metNow();return X.meet[3]}return krHi();
 case'new':return krNew();
 case'krask':return X.ask[ctx.i]&&X.ask[ctx.i][1];
 case'hug':{const d=dkey(Date.now());if(KR.hugD!==d){KR.hugD=d;KR.hugs=0}KR.hugs++;KR.mark('hg');KR.pose('hug',4.5);setTimeout(()=>KR.ring(),2000);return p21Pick(KR.hugs>2?X.hugAgain:X.hug)}
 case'compliment':return p21Pick(X.kind);case'bday':return X.hol.summer_sol[0];case'hween':return X.hol.halloween[0];
 case'boo':try{const p=KR.pos();emote(KR.o,'!',1.4);sfx('boo',{x:p.x,z:p.z,k:.6,g:.5})}catch(e){}return X.boo[0];
 case'mocha':{const n=mochaNow();return p21Pick(P21W.krampus.m)+(n&&n!=='floating around'&&Math.random()<.5?'. right now he is '+n:'')}
 case'bye':case'rec':case'help':case'scary':case'kind':case'joke':case'thanks':case'name':case'give':return p21Pick(X[k])}return null}
{const v0=tkVoice;tkVoice=function(id,s,k){const r=v0.apply(this,arguments);return id==='krampus'?krPlain(r):r}}
{const n0=npcReply;npcReply=function(id,k,ctx){if(id!=='krampus')return n0.apply(this,arguments);let raw=null;try{raw=krReply(k,ctx||{})}catch(e){krE(e,'reply')}
 if(raw){raw=krFill(raw);return{text:tkVoice(id,raw,k),raw,src:'kr',intent:k}}const r=n0.apply(this,arguments);if(r){r.text=krPlain(r.text);r.raw=krPlain(r.raw)}return r}}
{const r0=tkRef;tkRef=function(id){const r=r0.apply(this,arguments);return id==='krampus'?'i do not know. i have written it down. '+r:r}}
{const a0=tkAI;tkAI=async function(id){const r=await a0.apply(this,arguments);if(r&&id==='krampus'){r.text=krPlain(r.text);r.raw=krPlain(r.raw)}return r}}
{const i0=tkIntent;tkIntent=function(id,text){if(id==='krampus'){const m=String(text).toLowerCase();const i=KRX.ask.findIndex(q=>q[0].test(m));if(i>=0)return{k:'krask',ctx:{i}};if(/\bhugs?\b/.test(m))return{k:'hug',ctx:{}};if(/scar(y|ed)|spooky|afraid|monster|frighten/.test(m))return{k:'scary',ctx:{}};if(/\b(cute|sweet|kind|nice|softie)\b/.test(m))return{k:'kind',ctx:{}}}return i0.apply(this,arguments)}}
{const p0=tkPal;tkPal=function(id){if(id!=='krampus')return p0.apply(this,arguments);const L=P21W.krampus.n.filter(q=>CASTB[q[0]]);return L[Math.floor(seeded(wxHash('krp'+dkey(Date.now())))()*L.length)][0]}}
{const q0=tkQDue;tkQDue=function(id){if(id==='krampus'&&(!KR.met()||!(krS().fl&2)))return null;return q0.apply(this,arguments)}}// his own question comes on the second visit
// the first card: three answers, each ends with a lump of coal in your pocket (bit 2 of fl; bit 4 = he carries it until there is room)
{const c0=npcChips;npcChips=function(id){if(id!=='krampus'||TK.gv===id||krS().fl&2)return c0.apply(this,arguments);return KRX.meetQ.map(q=>({l:q[0],f:()=>{const md=new Date(),eve=md.getMonth()===11&&md.getDate()===24&&md.getHours()<21,room=canPut(YOUX.krc);KR.mark('fl',room?2:6);KR.pose('give',3);if(room){putItem('krc',0);try{sfx('tok',{g:.6,k:.8})}catch(e){}toast('🪨 a lump of good coal is in your pocket')}
 const t=q[1]+(room?'':' '+KRMORE.full)+(eve?' '+KRMORE.eveWhere:'');tkSay(krPlain(t),{src:'kr',raw:t});tkChipsRender()}}))}}
// the red book of the readers is the List when he has it: big, and gone when he does something else with his hands
{const p0=tProps;tProps=function(){const r=p0.apply(this,arguments),m=TPROP.book;if(m){let me=false;for(let q=m.parent;q;q=q.parent)if(q===KR.o)me=true;m.scale.set(me?1.75:1,me?1.6:m.scale.y,me?1.75:1);if(me&&KR.ps&&KR.ps.n!=='read')m.visible=false}return r}}
{const g0=giveTo;giveTo=function(id,code,v,o){const r=g0.apply(this,arguments);try{if(id==='krampus'&&r&&r.ok){const nm=String(nameOf(code)).replace(/\s*\(.*$/,'').toLowerCase(),L=/^kr[cx]$/.test(code)?KRX.gift.coal:KRX.gift[r.r]||KRX.gift.polite;r.say=krFill(p21Pick(L),{g:nm}).replace(/\ba ([aeiou])/g,'an $1');KR.mark('g',nm);setTimeout(()=>{try{emote(KR.o,'sweat',1.6)}catch(e){}},700);KR.pose('shy',4)}}catch(e){krE(e,'give')}return r}}
// ---- KR 10: the door for the tests: __mocha.kr({place:'krsq',hold:1,free:1,met:0|1,day:t,at:t,offer:1,goto:1,meet:1,pose:'up',say:'..',talk:1,ff:seconds,warm:'bakery',mark:['rd']}) ----
const krInfo=()=>{const p=KR.pos(),n=krT();return Object.assign({},p,{b:n&&n.b?n.b.slice(0,6):null,st:npcStatus('krampus'),waits:krWaits(Date.now()),on:KR.on&&KR.on.k,held:[...KR.H.keys()],q:KR.q,busy:KR.busy(),d:+Math.min(999,KR.dist()).toFixed(1),lvl:KRC.lod&&KRC.lod.lvl,kit:!!(KR.o&&KR.o.userData.wk),top:+KR.top().toFixed(2),err:KR.err,kr:JSON.parse(JSON.stringify(krS()))})};
try{Object.assign(window.__mocha,{KR,kr:o=>{o=o||{};const now=Date.now(),t=d=>d instanceof Date||typeof d==='string'?+new Date(d):+d;if(o.met!=null){const K=krS();K.met=o.met?now:0;if(!o.met){K.wt=now;K.nt=0;K.fl&=~6}KR.w=null;krTick()}
 if(o.day)return{plan:krDay(t(o.day)),blocks:tPlan('krampus',t(o.day)).map(b=>b.slice(0,6))};if(o.at){const b=blockAt(tPlan('krampus',t(o.at)),hourAt(t(o.at)));return b&&b.slice(0,6)}
 if(o.free)KR.free();if(o.place){const q=TSP[o.place];if(q){KR.hold('test',3600);KR.put(q[0],q[1],KRSP[o.place]?KRSP[o.place][3]:0)}}if(o.hold)KR.hold('test',3600);if(o.pose!==undefined)KR.pose(o.pose);if(o.say)KR.say(o.say);if(o.warm)KR.heat(o.warm);if(o.mark)KR.mark(...o.mark);
 if(o.offer)krOffer();if(o.goto)KR.goTo();if(o.meet)KR.goMeet();if(o.talk)talkOpen('krampus',{place:true});if(o.reply)return npcReply('krampus',o.reply,o.ctx);if(o.ff){for(let i=0,n=Math.min(6000,Math.round(o.ff/.1));i<n;i++){townFrame(.1,T+i*.1);krFrame(.1)}}if(o.tick)krTick();return krInfo()}})}catch(e){krE(e,'door')}
await BOOT.r();
// ==== KRAMPUS CORE END ====
