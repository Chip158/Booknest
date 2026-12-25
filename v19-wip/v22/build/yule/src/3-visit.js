// ---------- Mocha comes by his own choice: one more offer in his list. He carries it himself, knocks like always, and watches ----------
const ylHome=()=>IN.on&&IN.pid==='cabin'&&camS.mode==='walk';
function ylCands(at){const L=[];if(!ylAfter(at)||S.trip)return L;const x=XM(),h=hourAt(at),key='christmas-'+ylYear(at),here=ylHome();
 if(!x.u&&!(x.o&YLB.here)){if(!ylBrings(at))return L;const own=holDone(key+':presents')||h>=9.5||here;if(!own)return L;
  if(S.you.home.porch){const a=vyAct({w:here?34:9});a.pit=0;a.at=[40,67.4];a.doing='bringing you a present';a.xm=1;L.push(a)}
  else L.push({p:'cabin',s:'door',at:[40,67.4],doing:'leaving something long and thin at your door',tags:['people','cozy'],need:{social:20},fx:'xmdoor',hw:here?20:9,xm:2,lines:[`Took ${ylMe()}'s present over. The sign said "napping", so I leaned it on the door and tiptoed away. Very loudly. I am not good at tiptoeing. I don't have toes.`]})}
 else if(!x.u&&here&&S.you.home.porch&&h>=8&&h<21.5&&!YLX.came){const a=vyAct({w:12});a.pit=0;a.at=[40,67.4];a.doing='checking if you opened it yet';a.xm=3;L.push(a)}
 return L}
{const f=holCands;holCands=function(at=Date.now()){let L=f.apply(this,arguments);try{const m=ylCands(at);if(m.length){if(m[0].fx==='visitYou')L=L.filter(a=>a.fx!=='visitYou');L.push(...m)}}catch(e){ylErr(e)}return L}}
// inside, his tour is one stop: beside you at the tree
const YLWP={cat:'xm',code:'xmtree',name:'the tree',key:'xm',room:'great',x:0,z:0,nw:false,score:9};
{const f=homeHighlights;homeHighlights=function(o){if(VY.on&&VY.a&&(VY.a.xm===1||VY.a.xm===3)&&!(o&&o.all)&&YLX.tw){const s=ylStage(),q=ylL(s[0]+(s[0]<0?1.38:-1.38),s[1]-.12),dx=40-q.x,dz=76-q.z,d=Math.hypot(dx,dz)||1;/* vyNext stops .8 before a thing, on the side of the middle of the room */YLWP.x=q.x-dx/d*.8;YLWP.z=q.z-dz/d*.8;return[YLWP]}return f.apply(this,arguments)}}
{const f=vyLine;vyLine=function(it){if(it&&it.code==='xmtree'){const x=XM();if(x.u)return pick(["i came to look at it again",'the tree is taller than me. i checked twice']);return VY.a&&VY.a.xm===3?"you didn't open it?? open it. open it. i'm not looking. i'm looking":"open it. open it. i'm not looking. i'm looking"}return f.apply(this,arguments)}}
{const f=vyEnd;vyEnd=function(a){const x=a&&a.xm,u0=x&&XM().u,r=f.apply(this,arguments);if(x===1||x===3){YLX.came=1;if(!XM().u&&!ylHas(YLB.here))ylSet(YLB.here|YLB.door);
  a.lines=[XM().u?`Took ${ylMe()} the big red umbrella. It's for two. I measured: I stood next to ${ylMe()} for a week and nobody noticed. We fit. I have never seen a present get opened that fast.`:`Went to ${ylMe()}'s with the long present and nobody was home, so I leaned it on the door. It has a bow. It does not look like an umbrella at all. (It looks exactly like an umbrella.)`]}return r}}
// the long one in his arms, from his door to yours
function ylCarry(){const a=G.act,on=!!(a&&(a.xm===1||a.xm===2)&&!ylHas(YLB.here)&&!XM().u&&(a.xm!==2||G.mode==='travel'));let m=YLX.m.car;if(on&&!m){m=YLX.m.car=ylGift('u');m.name='ylcarry';m.position.set(.1,-.12,.66);m.rotation.set(0,0,.24);m.scale.setScalar(.82);ylLoose(m);body.add(m)}if(m&&m.visible!==on)m.visible=on;
 if(!a||!a.xm)return;
 if(a.xm===1&&VY.on&&VY.a===a&&VY.ph==='look'&&!ylHas(YLB.here)){ylSet(YLB.here);if(YLX.g){ylPlace();const o=YLX.m.gift.u,p=toWorldInv(G.x,G.z);YLX.drop={o,t:0,x:p.x,z:p.z,p:o.position.clone()};ylSnd('tok',{g:.6})}}
 if(a.xm===2&&G.mode==='activity'&&!ylHas(YLB.here)){ylSet(YLB.here|YLB.door);try{sfx('knock',{x:40,z:69})}catch(e){}}
 // while you are at it he stays and looks: only the pause of the visit is held, never his own clock
 if(VY.on&&VY.a===a&&VY.ph==='look'){YLX.hold=(YLX.hold||0)+1;const L=ylLeft();if(L.length&&YLX.hold<150&&ylHome()&&(YLX.s||YLX.hold<60||Math.hypot(YOU.x-YLX.tx,YOU.z-YLX.tz)<3.4))VY.t=0;if(!YLX.s&&YLX.hold===22&&L.includes('u'))say(pick(["it's the long one. hint","you can guess first. it's an umbr... it's a surprise"]),4)}else YLX.hold=0;
 if(VY.on&&VY.a===a&&VY.ph==='in'&&!YLX.said){YLX.said=1;say(a.xm===3?`hi ${ylMe().toLowerCase()}! did you open it`:`merry christmas ${ylMe().toLowerCase()}!! can i come in? i have a thing. it's long. don't guess`,4)}}
// he asks about it when you opened it without him
function ylAsk(){if(!(ylHas(YLB.alone))||ylHas(YLB.asked)||YLX.s||TK.open||!mocha.visible||G.sleep||bubbleT>0||popBusy())return;if(Math.hypot(G.x-YOU.x,G.z-YOU.z)>6||camS.mode!=='walk')return;try{if(KR.busy())return}catch(e){}ylSet(YLB.asked);say("you opened it! the long one! it's for two. i measured",6);try{emote(mocha,'heart',2.4)}catch(e){}}
// ---------- waking up on Christmas morning in your own cabin ----------
function ylWakeOk(t){if(!ylAfter(t)||ylHas(YLB.woke)||t-ylMorn(t)>7*36e5||t<ylMorn(t))return false;if(S.r16===0||isNew)return false;return true}
// the whole corner in one picture: the tree, the fire, the stockings
function ylShot(){const st=YLX.at||YLP[0];const m=ylL(st[0]<0?-2.95:1.2,-2);CAM.push('ylwake',{prio:4,tx:m.x,ty:1.12,tz:m.z,dist:8.9,range:[3,14],pitch:.27,yaw:byId.cabin.ry+.10,ease:3,lock:true});inSnap&&(()=>{const e=CAM.cur;if(e&&e.owner==='ylwake'){camS.tx=e.tx;camS.ty=e.ty;camS.tz=e.tz;camS.dist=e.dist;camS.pitch=e.pitch;camS.yaw=e.yaw;e.k=1}})();document.body.classList.add('ylxw');YLX.wc=T;}
function ylWake(t){const w=YLX.wk;if(w===2)return;const busy=(()=>{try{return wdL.on||wdL.arm===1||wdL.hide||R16.on||IN.ph!=='idle'}catch(e){return false}})();
 if(!w){if(!ylWakeOk(t)||T>150){YLX.wk=2;return}if(performance.now()-JN.tap<2500&&camS.mode==='walk'&&T>20){YLX.wk=2;return}
  // the dark comes first, so that nobody sees the street for a second
  const e=YLX.wEl=document.createElement('div');e.id='ylW';document.body.appendChild(e);YLX.wk=1;YLX.wt=performance.now()}
 if((busy||GOV.fr<8)&&performance.now()-YLX.wt<15e3)return;while((YLX.bn|0)<4)ylBuild();/* behind the dark nobody sees it take its time */
 YLX.wk=2;ylSet(YLB.woke);YLX.woke=T;const q=ylL(-1.45,.1);YS.spawn=1;if(camS.mode!=='walk')setCamMode('walk');if(YOU.seat)youStand();YOU.x=q.x;YOU.z=q.z;const st=YLX.at||YLP[0],p=ylL(st[0],st[1]);YOU.yaw=Math.atan2(p.x-YOU.x,p.z-YOU.z);if(AG.you){AG.you.x=YOU.x;AG.you.z=YOU.z}camS.tx=YOU.x;camS.tz=YOU.z;INX.lx=null;
 ylShot();
 setTimeout(()=>{const e=YLX.wEl;if(e){e.classList.add('off');setTimeout(()=>e.remove(),2600)}},900);setTimeout(()=>{try{toast('🎄 Christmas morning. The fire is going, and it snowed')}catch(e){}},3200)}
{const f=f6Busy;f6Busy=function(){if(YLX.wk===1||YLX.woke!=null&&T-YLX.woke<240&&ylHome())return true;return f.apply(this,arguments)}}
// ---------- the big red umbrella over his own head when it rains (Mocha's walks have their own) ----------
{const f=youUmb;youUmb=function(){if(S&&S.xm&&S.xm.u)return{c:YLC.red,nm:'big red one'};return f.apply(this,arguments)}}
{const f=youUmbShow;youUmbShow=function(on){const u=visitor.userData,m=YLX.m.my;if(YLX.s&&YLX.s.up){if(m)m.visible=false;u.st.umb=1;return}if(!(S&&S.xm&&S.xm.u)){if(m)m.visible=false;return f.apply(this,arguments)}if(u.umb)u.umb.visible=false;let hh=0;try{hh=HH.on||HH.uw>.02}catch(e){}if(!on||hh||!u.wk){if(m)m.visible=false;u.st.umb=0;return}
 let q=m;if(!q){q=YLX.m.my=new THREE.Mesh(WKIT.wkUmb(YLC.red),CHIBI_MAT);q.castShadow=false;q.name='yl:umb'}const gp=u.wk.R.grip[1],h=u.top+.1-u.wk.c.y(1.72);if(q.parent!==gp)gp.add(q);u.st.umb=1;q.position.set(-h*.07,h+.12,-.03);q.rotation.z=.07;q.scale.set(1.3,1.25,1.3);q.visible=true}}
Object.assign(YOUX,{xmb:{name:'big red umbrella for two',e:'☂️',price:0,cat:'find',tags:['keep','cozy','winter']}});// (it stands by the door and is written in S.xm.u: it can not be sold, given or lost)
// ---------- once a second, and every frame ----------
function ylSecond(){const t=Date.now(),x=XM();ylYearTick(t);const inC=ylHome();
 if(ylOn(t)&&(YLX.bn|0)<4&&T>1.5)ylBuild();else if(!YLX.s&&(x.u||ylHas(YLB.mug))&&(x.u&&!YLX.m.um||ylHas(YLB.mug)&&!YLX.m.cup)&&T>3)ylPlace();
 if(YLX.gg==null&&YLX.g)YLX.gg=glowPt(0,-60,0,'#FFD08A',2.6,0,0,'yule');
 const on=ylOn(t),k=on+'|'+ylLeft(t).join()+'|'+x.u+'|'+cabSig();if(YLX.g&&k!==YLX.key&&!YLX.s&&!YLX.drop&&!DECO.on){YLX.key=k;ylPlace()}
 if(YLX.g){const gl=on&&IN.on&&IN.pid==='cabin';glowSet(YLX.gl,gl?.20:0);glowSet(YLX.sg,gl?.5:0);if(!YLX.s&&YLX.gg>=0)glowSet(YLX.gg,0)}
 // the fire of that morning burns by itself, until noon
 if(ylAfter(t)&&t-ylMorn(t)<7*36e5&&!YLX.f0){YLX.f0=1;const n=new Date(t);n.setHours(12,0,0,0);if(!(S.you.home.hf>t)&&YLX.f1!==1){S.you.home.hf=+n}}
 // after one o'clock the long one is simply there
 if(ylAfter(t)&&!x.u&&!ylHas(YLB.here)&&!ylBrings(t)&&t-ylMorn(t)>=8*36e5&&!(G.act&&G.act.xm))ylSet(YLB.here);
 // something leaned on your door: you carry it in
 if(inC&&ylHas(YLB.door)){x.o&=~YLB.door;save();ylPlace();if(!x.u)toast('🎁 Something was leaning on your door. Long, thin, and not good at secrets')}
 // the first evening of a new game: somebody lit your fire
 if(inC&&!ylHas(YLB.fire)){const young=t-(+S.born||0)<3*864e5;x.o|=YLB.fire;save();if(young&&!(S.you.home.hf>t)){const d=new Date(t);d.setHours(23,30,0,0);S.you.home.hf=Math.max(t+36e5,Math.min(+d,t+4*36e5));save();setTimeout(()=>{try{if(ylHome())toast('🔥 Somebody lit the fire for you. There are small wet paw prints, and one bottle cap')}catch(e){}},2600)}}
 // it is January 7: nothing is lost, somebody put it away for you
 if(!ylOn(t)&&x.y===ylYear(t)&&x.y>0&&ylMD(t)>=107&&ylMD(t)<1220&&!ylHas(YLB.late)&&inC){x.o|=YLB.late;const n=[];if(!ylHas(YLB.sq)){const d=ylPiece();if(d&&canPut(d)){x.o|=YLB.sq;putItem(d.code,0);catOwn(d.n);n.push(d.name.toLowerCase())}}if(!ylHas(YLB.fl)){const s={id:'fl',d:{id:'xm'+x.y,title:`${ylMe()}'s cabin, with a cloud I know`,subject:'cabin',raw:'your cabin',colors:['#F2C9A0','#8FB0C9','#F6E9D0','#C4473A'],seed:x.y*31+7,t,where:'you'}},ph=ylPrint();if(ph)s.d.ph=ph;ylGive(s);n.push('a framed picture')}save();if(n.length)setTimeout(()=>toast(`🎁 Wendell unwrapped what was left before the tree went out: ${n.join(' and ')}. He is very sorry and very neat`),2500)}
 if(!YLX.s)ylHang();ylCarry();ylAsk()}
const cabSig=()=>{const h=S.you&&S.you.home,r=h&&h.rooms&&h.rooms.great;return h?h.lv+(r?r.it:''):''};
let ylT=0;V21.tick.push(dt=>{try{if((ylT-=dt)<=0){ylT=YLX.wk===1||(YLX.bn|0)<4?.25:1;ylSecond()}if(YLX.wk!==2)ylWake(Date.now());if(YLX.s)ylScene(dt);
 {const c=ylHome();if(c&&!YLX.wasC&&!YLX.gl0&&YLX.wc==null&&YLX.wk===2&&YLX.g&&STICK.id===null&&!DECO.on&&!YLX.s&&ylLeft().length){YLX.gl0=1;/* the first time you come home to presents, the eye goes there by itself for a moment */YLX.wd=3.4;ylShot()}YLX.wasC=c}
 if(YLX.wc!=null){const e=T-YLX.wc;if(e>(YLX.wd||7)||e>(YLX.wd?.3:1.5)&&(STICK.id!==null||YOU.moving>.1||YLX.s)||!ylHome()&&e>3){YLX.wc=null;YLX.wd=0;CAM.pop('ylwake');document.body.classList.remove('ylxw')}}
 ylPorch(!!(IN.on&&IN.pid==='cabin'));
 const d=YLX.drop;if(d){d.t+=dt;const k=ylEo(d.t/.8);d.o.position.set(d.x+(d.p.x-d.x)*k,d.p.y+(1-k)*.9+Math.sin(k*3.1416)*.4,d.z+(d.p.z-d.z)*k);if(d.t>=.8)YLX.drop=null}
}catch(e){ylErr(e)}});
try{window.__yl=YLX;YLX.f={ylOpen,ylLeft,ylPlace,ylEnd,ylWake,ylCands,ylStage,ylPiece,XM}}catch(e){}
// the replay of the hours he missed would show him the street: not on this morning
try{if(ylWakeOk(Date.now())&&wdL.arm)wdDisarm()}catch(e){ylErr(e)}
