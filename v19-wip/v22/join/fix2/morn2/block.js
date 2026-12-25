// ==== V22 FIX2 MORN2 ====
(()=>{const M2=window.__mn2={err:0,w:0,g:0,met:0},E=(e,w)=>{if(M2.err++<5)console.error('MORN2 '+w,e)},XC=window.__xgm.C;
// ---- MORN2 1: HE COMES WHILE YOU ARE STILL LOOKING AT THE TREE. On the one morning on which presents lie there he did his own first (the box from Mom and Dad, a minute and more) and stood before an empty cabin with
// the long one. When you are at home, or just waking up, this comes first for him; the box is opened afterwards. It is his own choice (localChoose), like the box was; in the hours you slept he does not come without you
const soon=()=>YLX.wk!==2&&ylWakeOk(Date.now());
M2.here=()=>ylHome()||soon();
// the first look at the tree is not only for early birds: until half past nine in the evening, and on the five days after Christmas, as long as nothing was opened and he has not been woken before
M2.day=t=>{const m=ylMD(t),h=hourAt(t);return m>=1225&&m<=1230&&h>=6&&h<21};
M2.late=t=>{const m=ylMD(t),h=hourAt(t),x=XM();return m>=1225&&m<=1230&&h>=5&&h<21.5&&!x.u&&!(x.o&(YLB.u|YLB.sq|YLB.fl|YLB.mug|YLB.here|YLB.door))};
M2.hi=()=>{const t=Date.now(),m=ylMD(t),h=hourAt(t);if(t-ylMorn(t)<=7*36e5)return'';return m===1225?(h<17?'🎄 You slept in on Christmas. The fire is going, and nobody opened anything without you':'🎄 Christmas evening. The fire is going, and nobody opened anything without you'):'🎄 The fire is going, and nobody opened anything without you. Christmas can wait'};
// where he wakes: before the fire, or, when the fir had to go to the right side of the room, a few steps from it where nothing of his stands
M2.bed=()=>{const t=YLX.at||YLP[0];if(t[0]>0&&t[1]>0)for(const [a,b] of [[-1.9,-2],[-2.4,-1.4],[-1.5,-2.5],[-2.9,-2],[-3,-1],[-3.3,.2],[-2.6,1.1]]){const w=ylL(t[0]+a,t[1]+b);if(!cabHit(w.x,w.z,.4)&&!COL.hit(w.x,w.z,.3))return w}return ylL(-1.45,.1)};
{let d=0;V21.tick.push(()=>{if(d||YLX.woke==null)return;d=1;try{const t=Date.now();if(t-ylMorn(t)>5*36e5&&!(S.you.home.hf>t+36e5)){S.you.home.hf=t+2*36e5;save()}}catch(e){E(e,'fire')}})}
{const f=localChoose;localChoose=function(at=Date.now()){try{if(!isQuiet&&Math.abs(at-Date.now())<6e4&&G.mode!=='trip'&&!S.trip&&!asleepAt(hourAt(at),at)&&M2.first(at)&&!(S.needs&&(S.needs.energy<12||S.needs.snack<12))){const g=holCands(at).find(a=>a.xm===1);if(g){G.why=[['holiday',3,'he has something long for you']];return{act:g}}}}catch(e){E(e,'choose')}return f.apply(this,arguments)}}
// presents that still wait are worth a line on the Today card
{const f=f6Cands;f6Cands=function(){const C=f.apply(this,arguments);try{if(Array.isArray(C)&&!ylHome()){const n=ylLeft().filter(i=>i!=='mug').length;if(n)C.push({k:'m2:tree',sp:1.4,so:1.2,e:'🎁',x:n===1?'One present is still waiting under your tree.':`${n===2?'Two':'Three'} presents are waiting under your tree.`,b:'go home',go:()=>{f6Walk(40,66.4)}})}}catch(e){E(e,'today')}return C}}
M2.first=at=>!!(S.you&&S.you.home&&S.you.home.porch&&!YLX.came&&!VY.on&&!G.sleep&&ylBrings(at)&&M2.here());
// he is on his way with it, or at your door, or beside you, and it is not open yet
const long=()=>{const a=G.act;return a&&a.xm===1&&!XM().u?a:null},yard=()=>camS.mode==='walk'&&!IN.on&&Math.abs(YOU.x-40)<12&&YOU.z>54&&YOU.z<72;
M2.sc=()=>{const a=long();return!!a&&(!ylHas(YLB.here)||VY.on&&VY.a===a&&(ylHome()||yard())&&YLX.hold<150)};
// what he says about himself while he carries it: his work, not "bringing you a present" for the rest of the day
M2.doing=a=>{try{Object.defineProperty(a,'doing',{enumerable:true,configurable:true,get:()=>XM().u?'sitting by your tree':ylHas(YLB.here)?'waiting by your tree':'bringing you a present',set(v){Object.defineProperty(a,'doing',{value:v,enumerable:true,configurable:true,writable:true})}})}catch(e){a.doing='bringing you a present'}};
// you stand in your own room and look at the fire: you are at home, also when no thumb touched the glass for three minutes (he knocked, thought nobody was there and left a note)
{const f=vyYouHome;vyYouHome=function(){return VY.force==null&&VY.a&&VY.a.xm&&VY.a===G.act&&document.visibilityState==='visible'&&(ylHome()||yard())?true:f.apply(this,arguments)}}
// ---- MORN2 2: ONE LONG PRESENT. It stays in his arms until the picture of the two of you stands; then he puts it down. Until then no tag asks for another one
M2.hold=()=>XC.ph==='door'||XC.ph==='two'&&XC.t<1.1;
for(const a of V21.act)if(a.id==='ylgift'){const f=a.near;a.near=(x,z)=>M2.hold()||long()&&!ylHas(YLB.here)&&(VY.on||YLX.woke!=null&&T-YLX.woke<32)?0:f(x,z)||(XC.ph==='two'&&!YLX.s&&ylLeft().length?.3:0)}
{const f=ylOpen;ylOpen=function(id){const r=f.apply(this,arguments);if(r)try{POP.ntc.q=POP.ntc.q.filter(q=>!/leaning on your door|at your door/.test(String(q&&q.t||q)))}catch(e){}return r}}
// ---- MORN2 3: NOT PAST HIM. While he comes in with it the door is full of ghost: you wait a moment inside. Afterwards you go where you like
const door=()=>VY.on&&VY.a&&VY.a.xm===1&&VY.a===G.act&&VY.pres&&!XM().u&&!ylHas(YLB.here)&&/^(knock|in|tour)$/.test(VY.ph)&&ylHome()&&M2.g<15;
{const f=inStart;inStart=function(pid,who,d,dir){if(who==='you'&&dir==='out'&&door()){INX.arm=null;return false}return f.apply(this,arguments)}}
{const f=updateYou;updateYou=function(){const x0=YOU.x,z0=YOU.z,r=f.apply(this,arguments);try{if(XC.ph==='door'){/* the picture of the door stands still: small steps, so that a thumb does not walk him out of it */YOU.x=x0+(YOU.x-x0)*.12;YOU.z=z0+(YOU.z-z0)*.12}if(door()&&YOU.z<71.5){YOU.z=Math.max(YOU.z,Math.min(71.5,z0+.06));if(!M2.wt&&Math.abs(YOU.x-40)<2&&YOU.moving>.1){M2.wt=1;say('wait. wait. i have a thing. it\'s long',3)}}}catch(e){E(e,'door')}return r}}
// ---- MORN2 4: you were already out when he came: he says so, goes in, and waits at the tree as long as you are near. If you walk on he does not sit in there for five minutes alone
{const f=vyEnd;vyEnd=function(a){const x=a&&a.xm,h=ylHome(),r=f.apply(this,arguments);if(x){VY.fast=0;M2.g=M2.w=M2.wt=0;if(!XM().u&&!h)YLX.came=0}return r}}
V21.tick.push(dt=>{try{dt=Math.min(.1,dt||0);/* while a present is open, and for a few seconds after it, he stays: he was gone before his own cup came out of the box */if(VY.on&&VY.a&&VY.a.xm&&VY.a===G.act&&VY.ph==='look'&&(YLX.s||YLX.after!=null&&T-YLX.after<7)&&ylHome())VY.t=0;
 const a=long();if(!a){if(!VY.on)M2.g=0;return}const on=VY.on&&VY.a===a;
 if(on&&/^(knock|in|tour)$/.test(VY.ph))M2.g+=dt;
 if(on&&VY.ph==='knock'&&YLX.wc!=null&&ylHome())VY.t=0;/* the first look at the tree is yours, he waits on the mat */
 if(!ylHas(YLB.here)&&!IN.on&&camS.mode==='walk'&&mocha.visible&&!KR.on&&!TK.open&&!M2.met&&(G.mode==='travel'||on&&VY.ph==='knock')&&Math.hypot(G.x-YOU.x,G.z-YOU.z)<7.5){M2.met=1;YLX.said=1;say(yard()&&YOU.z>58?`${ylMD(Date.now())===1225?'merry christmas':'good morning'} ${ylMe().toLowerCase()}!! come in, come in. i have a thing. it's long`:'there you are!! i have a thing for you. it\'s long. come home with me?',5);try{emote(mocha,'heart',2)}catch(e){}}
 if(on&&VY.ph==='look'&&!ylHome()&&yard()&&M2.w<70){M2.w+=dt;VY.t=0}
 if(on&&/^(look|tospot)$/.test(VY.ph)&&!ylHome()&&!yard()&&!VY.fast)VY.fast=9}catch(e){E(e,'tick')}});
// ---- MORN2 5: nothing lies over him and it: no Today card, no question, no old story while he carries it
{const f=f6Busy;f6Busy=function(){if((F6.auto||F6.pend)&&M2.sc()){F6.tries=0;return true}return f.apply(this,arguments)}}
{const f=window.__xgm.wait;window.__xgm.wait=()=>f()||M2.sc()}
{const f=say;say=function(t,d,k){try{if(t&&M2.sc()&&(k?VY.on:!/knock|long|guess|open it|measured|christmas|good morning|come in|there you are|i have a thing|merry/i.test(String(t))))return;
  if(t&&k){const D=new Date(),m=ylMD(+D),h=hourAt(+D);if(m===1231&&h>23.965||m===101&&h<.02)return}/* ten, nine, eight, and nothing in between */}catch(e){}return f.apply(this,arguments)}}
// "Walk around" when the save remembers him inside his cabin: he is put on the pavement, and looked at his own wall with the street, Krampus and Mocha behind the lens. Now he looks up the street there too (unless Mocha is in the cabin: then the door is the right picture)
{const f=setCamMode;setCamMode=function(m){const go=m==='walk'&&camS.mode!=='walk'&&!YS.spawn&&Math.hypot(YOU.x-40,YOU.z-61.5)>=6,r=f.apply(this,arguments);try{if(go&&camS.mode==='walk'&&Math.hypot(YOU.x-40,YOU.z-61.5)<1&&!cabIn(G.x,G.z)){YOU.yaw=ctlN(Math.PI+.86);camS.yaw=CTL.h=.86;EYE.h1=CTL.h;FL.snap=1}}catch(e){E(e,'walk')}return r}}
// behind the mailbox he is hiding: no "beware. ...hello" across the street before you have found him
{const f=npcSay;npcSay=function(id){try{if(id==='krampus'&&!KR.on&&!TK.open&&KL.md()===1225&&(KR.S().ev.morn|0)!==KRLY()&&hourAt(Date.now())<12&&krAt('krpeek'))return}catch(e){}return f.apply(this,arguments)}}
})();
// ==== V22 FIX2 MORN2 END ====
