// ==== V22 HAND 1 ==== HAND IN HAND. He goes where he wants to go; you may come along. Nothing here writes G.act, G.target or G.mode:
// only how FAST he goes (he waits for a friend), where his arm is, and what he says. The walker follows by himself while the hands hold; a push of the stick lets go.
const HH={on:0,w:0,side:1,arm:1,lt:0,sw:0,t:0,m:0,h:null,inv:null,act:null,tg:0,late:0,tr:[],talk:4,um:null,uw:0,rest:0,wait:0,said:0,cam:0,H:new THREE.Vector3(),V:new THREE.Vector3(),T:new THREE.Vector3(),off:1.26,err:'',sq:0,ask:-1e9,used:[],
 lp:'',day:0,nd:0,dt:0,inM:-1,ul:0,oth:null,B:[],W:[],bT:-9,min:45/* the first moments after the start ask for nothing */,hv:null,dc:0,tris:0};
const hhPl=id=>wdNM_[id]||(byId[id]&&byId[id].name)||'over there';
const hhName=()=>(S.you&&S.you.name)||'my friend';
function hhErr(e,w){if(!HH.err){HH.err=w+': '+(e&&e.message);console.warn('V22 hand',w,e)}}
// ---- the save: S.hh={n walks, m metres, d day of the last one, p where to, a invitations of a day (day*10+how many), q the last question he asked you and your answer, l the longest walk in metres}. Small, every field optional
function hhFix(s){s=s||S;if(!s||typeof s!=='object')return s;const h=s.hh&&typeof s.hh==='object'&&!Array.isArray(s.hh)?s.hh:{},I=(v,b)=>{v=Math.floor(+v);return v>0&&isFinite(v)?Math.min(b,v):0},o={n:I(h.n,99999),m:I(h.m,9999999),d:I(h.d,99999999),p:typeof h.p==='string'?h.p.slice(0,16):''};if(I(h.a,1e9))o.a=I(h.a,1e9);if(I(h.q,9999))o.q=I(h.q,9999);if(I(h.l,99999))o.l=I(h.l,99999);s.hh=o;return s}
function hhS(){if(!S.hh||typeof S.hh!=='object'||typeof S.hh.p!=='string')hhFix(S);return S.hh}
try{if(S.hh)hhFix(S)}catch(e){hhErr(e,'fix')}
{const u=svUnion;svUnion=function(a,b){const r=u.apply(this,arguments);try{if(a&&b&&a.born===b.born&&b.hh){hhFix(a);const x=a.hh,y=hhFix({hh:b.hh}).hh;if(y.d>x.d){x.p=y.p}for(const k of ['n','m','d','a','q','l'])if(y[k])x[k]=Math.max(x[k]||0,y[k])}}catch(e){}return r}}
// ---- may he? hhCan: the two of you stand somewhere where hands can meet. hhFree: and nobody else is telling you something
// Krampus's scene is running (his KR.busy() also says yes in every room, so it is not asked), or a picture of an arrival
function hhKr(){try{if(!HH.kb&&KR.busy){const b=KR.busy;KR.busy=()=>!!(HH.on||HH.inv||HG.ph)||b();HH.kb=1;if(KR.pose){const q=KR.pose;KR.pose=function(n){const r=q.apply(this,arguments);if(n==='boo'&&!KR.on)try{const p=KR.pos();if(p&&Math.hypot(p.x-G.x,p.z-G.z)<12)setTimeout(()=>hhFright('boo',p.x,p.z),450)}catch(e){}return r}}}/* and he starts nothing while the two of you hold hands */if(KR.on)return true}catch(e){}return !!V21P.arv}
function hhTram(){try{const t=window.__PX&&window.__PX.TR;return !!(t&&t.you)}catch(e){return false}}
function hhCan(){return camS.mode==='walk'&&(mocha.visible||HH.on)&&G.mode!=='trip'&&!G.sleep&&!G.ride&&!G.lift&&!G.lh&&!HS.on&&!YOU.seat&&!TK.open&&!P21R.on&&!hhTram()&&!(G.act&&(/^(hang|trip|tripback)$/.test(G.act.fx||'')||G.mode!=='travel'&&/^(sleep|ferry|ride|movie|bench|benchjoin)$/.test(G.act.fx||'')))}
function hhFree(){const c=document.body.classList;if(p21Busy()||DECO.on||c.contains('skon')||c.contains('sktop')||c.contains('krcine')||c.contains('b35fishing')||hhKr()||PU.on||V2D.on)return false;try{if(wdL.on||wdL.arm||wdG.sayAt)return false/* his first words come first */}catch(e){}try{if(EYE.rest&&EYE.rest.on)return false/* the phone is a postcard just now */}catch(e){}const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.type!=='checkbox')return false;const e=CAM.cur;return !e||e.owner==='room'||e.owner==='hh'||e.owner==='hhi'||e.owner==='hg'||!(e.prio>1)}
const hhD=()=>Math.hypot(YOU.x-G.x,YOU.z-G.z);
function hhIn(x,z){try{return inPlaceAt(x,z)||null}catch(e){return null}}
const hhMe=()=>IN.on?IN.pid:null;
function hhSay(L,d){L=L.filter(x=>!HH.used.includes(x));if(!L.length)return'';const s=pick(L);HH.used.push(s);if(HH.used.length>70)HH.used.shift();const t=s.replace(/\{me\}/g,hhName());hhTell(t,d||Math.max(3,2+t.length*.05));return t}
// a line of ours: while he asks, says goodbye or waits for your answer nobody else's words lie on top of it (file 3)
function hhTell(t,d){if(HQ.on&&HQ.t>.1)hqOff();HH.my=1;HH.myT=T+Math.min(3.2,d||3);try{say(t,d)}finally{HH.my=0}}
// true things that happened to him, told where they happened
function hhHere(){let b=null,bd=26;for(const p of PLACES){if(!known(p)||p.id==='home')continue;const x=p.dx!=null?p.dx:p.x,z=p.dz!=null?p.dz:p.z,d=Math.hypot(x-G.x,z-G.z);if(d<bd){bd=d;b=p}}if(!b)return'';
  const L=(S.diary||[]).filter(e=>e&&!e.wdp&&!/^(Weather|Thought|Calendar|Goal|Note|Walk|Posted|Gift)$/.test(e.tag)&&wdPid(e)===b.id).slice(0,16),A=[];for(const e of L){let l=wdLead(e.text);if(!l||l.length>58||l.length<12||/^(i )?(spent|an hour|think i|got a new)|new goal|hobby| again$|…$|\($|[:;,]$/.test(l))continue;l=l.replace(/[.\s]+$/,'');if(!HH.used.includes('h:'+l))A.push(l)}
  if(!A.length)return'';const sh=A.filter(l=>l.length<=42),l=pick(sh.length?sh:A);HH.used.push('h:'+l);/* it must fit on one bubble: two lines */const P=(b.interior?['see that door? {l}','right there. {l}','oh! {l}. in there!','{l}. true story','{l}']:['right here. {l}','oh! {l}. here!','{l}. true story','{l}']).filter(t=>t.length-3+l.length<=56);return(P.length?pick(P):'{l}').replace('{l}',l)}
function hhTake(){if(HH.on||!hhCan())return false;HH.on=1;HH.t=0;HH.inv=null;HH.tg=0;HH.h=G.yaw;HH.tr.length=0;HH.talk=5;HH.rest=0;HH.act=G.act;HH.fin=0;HH.bye=0;HH.by0='';HH.inM=-1;HH.dt=0;HH.fl=null;HH.nm=0;HH.vn=null;HH.here=0;HH.sh=0;HH.wt=0;HH.ubs=0;HH.x0=G.x;HH.z0=G.z;hqOff();
  const lx=(YOU.x-G.x)*Math.cos(G.yaw)-(YOU.z-G.z)*Math.sin(G.yaw);HH.side=lx>=0?1:-1;{const v=AG.mocha.nv;if(v&&v.n>v.i&&v.i>0){HH.h=Math.atan2(v.P[2*v.i]-G.x,v.P[2*v.i+1]-G.z);const q=Math.sin(camS.yaw-HH.h);if(!IN.on&&Math.abs(q)>.2)HH.side=q>0?1:-1}}if(G.biking)parkBike();G.route=null;G.navFor=null;HH.sq=1;try{if(TG.on)tapStop()}catch(e){}moV.sv-=1.6;B29V.bl=Math.max(B29V.bl,1);emote(mocha,'heart',1.8);youExpr('happy',3);try{sfx('plip',{x:G.x,z:G.z,g:.4})}catch(e){}try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}
  if(G.mode==='travel'){const h=hhS(),y=h.d&&dkey(Date.now())!==h.d&&h.p&&byId[h.p]&&!HH.said;HH.said=1;y?hhTell(h.p==='home'?'last time you walked me home. i remember':'last time we walked to '+hhPl(h.p)+'. i remember',4):hhSay(HHL.go)}else hhTell(pick(['okay. one more minute here, then we go','oh! hi, hand','let me just finish this. don\'t let go']),3.5);
  hhCam(1);return true}
function hhDrop(why){if(!HH.on)return;HH.on=0;HH.fl=null;HH.lt=T;HH.bye=0;HH.fin=0;hhCam(0);const h=hhS(),a=HH.act;if(HH.m>12){h.n++;h.m=Math.round(h.m+HH.m);h.l=Math.max(h.l||0,Math.round(HH.m));h.d=dkey(Date.now());h.p=String(a&&a.p||'').slice(0,16);bondAdd('you',Math.min(6,2+HH.m/60),'walk');
    const nm=a&&a.p&&byId[a.p]?a.p==='home'?'my house':byId[a.p].name.replace(/^The /,'the '):'',pl=why==='end'&&nm?' to '+nm:'';addEntry('Walk',pick([`Walked${pl} hand in hand with ${hhName()}. ${HH.wetW?HH.wetW==='snow'?'It snowed on everyone but us.':'It rained on everyone but us.':'We didn\'t hurry.'}`,`${hhName()} held my hand${pl?' all the way'+pl:' for a while'}. I floated lower than usual so it would be easy to reach.`,`Went for a walk with ${hhName()}${pl}. My hand is still warm. Well. Room temperature.`,`We walked${pl||' a while'}, ${hhName()} and me. ${HH.m>90?'It was a long way. It felt like four steps.':'I counted the lamps. Then I forgot to count.'}`]),a&&a.p&&byId[a.p]?byId[a.p].name:'')}
  HH.m=0;HH.wetW='';hhQuiet(6);if(why==='you'){hhSay(HHL.drop,2.8);HH.tg=20}else if(why==='rest')hhSay(HHL.rest)}
// the red umbrella for two: whoever missed it under the tree (a town that began later) gets it after the first wet walk, any day from Jan 7 to the middle of November
function hhGive(){const d=new Date(),m=d.getMonth(),q=d.getDate();if(S.xm&&S.xm.u||m===11||m===0&&q<7||m===10&&q>14)return false;let x=null;try{x=XM()}catch(e){}x=x||(S.xm&&typeof S.xm==='object'?S.xm:(S.xm={y:0,o:0,u:0}));x.u=1;try{hhTell('the umbrella? keep it. it\'s for two. i measured',4.6);spark('gift',.5);addEntry('Gift',`Gave ${hhName()} the big red umbrella. It's for two. I measured. Now if it rains there is no reason to walk alone.`,'');save()}catch(e){hhErr(e,'give')}return true}
// after a walk (or a goodbye) nobody starts anything new for a moment
function hhQuiet(s){HH.q0=Math.max(HH.q0||0,T+s)}
// ---- how fast he goes: at your side when you hold hands, a pause and a look back when you fell behind, his own quick pace when he is alone
function hhDay(){const k=dkey(Date.now()),h=hhS(),a=h.a||0;return Math.floor(a/10)===k?a%10:0}
function hhAsk(d,far){// may he invite you now? At most one in six minutes, six a day, never the same place twice running; the first of the day comes early
  const p=G.act.p,n=hhDay();if(hhSecret(G.act)||T<HH.min||!hhCan()||!hhFree()||far<=14||G.act.explore||S.needs.energy<=4||n>=6||p===HH.lp||HG.ph||HQ.on||T<(HH.q0||0))return false;return n===0?d<12:d<8&&T-HH.ask>360}
function hhPace(dt,x0,z0){const d=hhD(),tv=G.mode==='travel'&&!G.lift&&!G.lh&&!G.ride&&!G.biking;let k=1,sx=0,sz=0;
  // he sets off and you are right there: he holds out a hand, comes over and waits a moment
  if(tv&&G.act&&G.act.p&&HH.act!==G.act){HH.act=G.act;HH.tr0=HH.on?0:1}
  if(G.mode==='travel'&&G.biking&&G.act&&G.act.p&&(HH.act!==G.act||HH.tr0>0)){/* off on the bicycle: no hand free, but a word */HH.act=G.act;HH.tr0=0;if(!HH.on&&d<14&&camS.mode==='walk'&&mocha.visible&&!TK.open&&!popBusy())hhBye()}
  if(HH.tr0>0){if(!tv||HH.on||HH.inv||HG.ph)HH.tr0=0;else if(hhIn(G.x,G.z)===hhMe()&&G.act&&G.act.p){const far=G.target?Math.hypot(G.target.x-G.x,G.target.z-G.z):0;
    if(hhAsk(d,far)){HH.tr0=0;HH.ask=T;HH.lp=G.act.p;const h=hhS(),dk=dkey(Date.now());h.a=dk*10+Math.min(9,hhDay()+1);hhInv(7,(G.act.p==='home'?G.act.fx==='sleep'?'bedtime. i\'m going home':pick(['i\'m going home','home time']):pick(['i\'m off to ','i\'m going to ','next: '])+hhPl(G.act.p))+'. come with me?')}
    else if((HH.tr0-=dt*1.6)<=0&&d<14&&far>7&&camS.mode==='walk'&&mocha.visible&&!TK.open&&!popBusy())hhBye()}else HH.tr0-=dt*1.6}
  if(HH.inv){const I=HH.inv;I.t+=dt;if(!hhCan()||!tv)HH.inv=null;else if(I.go&&d<2.2){hhTake()}else if(I.t>I.dur||d>(I.go?34:14)){HH.inv=null;G.navFor=null;if(!I.go||d<14)hhSay(HHL.bye,3);hhWave()}
    else{k=0;if(d>2.3&&d<13&&!I.go&&hhIn(G.x,G.z)===hhMe()){const s=Math.min(3.4,(d-2.1)*2)*dt,a=Math.atan2(YOU.x-x0,YOU.z-z0);for(const w of [0,I.w||.8,-(I.w||.8),(I.w||.8)*1.8]){const nx=x0+Math.sin(a+w)*s,nz=z0+Math.cos(a+w)*s;if(walkable(nx,nz)&&(!COL.hit(nx,nz,.4)||COL.hit(x0,z0,.38)===1)&&!gridHit(nx,nz)){sx=nx-x0;sz=nz-z0;if(w)I.w=w>0&&w<1?w:w<0?w:I.w;break}}}}}
  else if(tv&&HH.on){k=HH.bye?0:(4.3+.5*Math.sin(T*.3))/8/(1+level()*.02);if(d>1.7&&!HH.dt)k*=clamp(1-(d-1.7)/1.4,0,1);if(HH.t<.9)k*=HH.t/.9;if(HH.fl)k*=.5;if(HH.dt)k=hhDoorK(k);
    /* the friend cannot follow (a fence, a crowd): he waits 7 s, then goes on */if(k<.08&&!HH.bye&&HH.t>1&&!PU.on&&!HH.dt){if((HH.wt=(HH.wt||0)+dt*(HH.np?.7:1))>7){HH.wt=0;k=1;hhDrop('far');hhSay(HHL.bye,3);hhWave()}}else HH.wt=0}
  else if(tv&&HH.tg>0){HH.tg-=dt;if(d>30||!hhCan())HH.tg=0;else if(d<12&&d>4.5){k=clamp(1-(d-4.5)/3,0,1);if(k<.1&&(HH.wait+=dt)>14){HH.wait=0;HH.tg=0;hhSay(HHL.bye,3)}else if(HH.wait>1&&HH.wait-dt<=1)hhSay(HHL.wait,3)}else if(d<=4.5){k=.62;HH.wait=0;HH.tg=Math.max(HH.tg,12)}}
  else if(tv&&HH.by>0){HH.by-=dt;k=.3}else if(tv&&HH.tr0>0&&d<9)k=.45
  HH.k=k;if((k<1||sx||sz)&&tv){const mx=(G.x-x0)*(1-k)-sx,mz=(G.z-z0)*(1-k)-sz;G.x-=mx;G.z-=mz;mocha.position.x-=mx;mocha.position.z-=mz;shadowBlob.position.x=G.x;shadowBlob.position.z=G.z;TWD.t=Math.max(0,TWD.t-dt*(1-k));G.trT=Math.max(0,(G.trT||0)-dt*(1-k));if(k<.05)G.vx=G.vz=0;mocha.visible=G.mode!=='trip'&&!(G.lh&&G.lh.ph!=='top')&&IN.see('mocha')/* he was asked before he was slowed down: on the sill that is another place */}
  // he looks at you: while he asks, while he waits, when he says goodbye, and a glance now and then on the way
  let want=0;if((HH.inv||HH.tg>0&&k<.15)&&d<34)want=2.6;else if(HH.by>0)want=2.2;else if(HH.on&&HH.bye)want=2.6;else if(HH.on&&G.mode==='travel'){const c=HH.t%7;want=c>4.6&&c<6.2||G.talk>0?.95:0}else if(HH.on)want=.6;
  if(want){const y0=Math.atan2(YOU.x-G.x,YOU.z-G.z),y=y0+(HH.bye?hhToCam(G.x,G.z,y0,.6,1):HH.inv&&d<5?hhToCam(G.x,G.z,y0,.3,.4):0)-G.yaw;let a=Math.atan2(Math.sin(y),Math.cos(y));a=clamp(a,-want,want);HH.lk=(HH.lk||0)+(a-(HH.lk||0))*Math.min(1,dt*5)}else HH.lk=(HH.lk||0)*Math.max(0,1-dt*5);
  if(Math.abs(HH.lk)>.002)mocha.rotation.y+=HH.lk;
  if(HH.on)hhStep(dt,Math.hypot(G.x-x0,G.z-z0));else if(HH.inv)hhLook(dt);else if(CAM.cur&&CAM.cur.owner==='hhi')hhLookOff()}
// how far a face turns from where it looks towards the lens, so that the picture never shows a cheek only
function hhToCam(x,z,y0,k,mx){return clamp(ctlN(Math.atan2(camera.position.x-x,camera.position.z-z)-y0)*k,-mx,mx)}
function hhInv(dur,line,go){HH.inv={t:0,dur,p:G.act&&G.act.p,go:go?1:0};HH.tg=0;HH.by=0;moV.sv+=1.4;hqOff();HT.hi=1;hhTell(line,go?3.6:6.5);emote(mocha,go?'!':'note',1.6)}
function hhWave(){try{moV.b='wave';moV.bt=0;moV.bd=moBD.wave;moV.bs=1;moV.bk2=0}catch(e){}}
// he leaves and did not ask: a short word, a look back, a wave. Never again without one
function hhSecret(a){return !!(a&&(a.xm||/^(xmdoor|visitNote)$/.test(a.fx||'')))}
function hhBye(){hqOff();if(T-(HH.byT||-99)<20)return;HH.byT=T;HH.by=2.4;const p=G.act.p;hhSay(hhSecret(G.act)?HHL.byeS:p==='home'?HHL.byeH:HHL.byeP.map(s=>s.replace('{p}',hhPl(p))),3);hhWave()}
// he asks and you stand still: the picture comes round by itself until both faces are in it, with nothing thin in front. The stick or a finger on the picture has it back at once
function hhLook(dt){const I=HH.inv,d=hhD(),ok=!IN.on&&!I.go&&!(YOU.moving>.1)&&STICK.id===null&&!ptrs.size&&d<9&&T-CTL.lkT>1;if(I.cam&&(!ok||!CAM.cur||CAM.cur.owner!=='hhi')){hhLookOff();return}if(!ok||I.no||I.t<.25)return;
  HH.cv=HH.cv||new THREE.Vector3();HH.cv.set((YOU.x+G.x)/2,navFloor(YOU.x,YOU.z)+1.12,(YOU.z+G.z)/2);
  if(!I.cam&&(CAM.cur||F2W.idle<.5))return;if(!((I.lc=(I.lc||0)-dt)>0)){I.lc=.6;HH.bT=-9;hhThin();const y0=Math.atan2(YOU.x-G.x,YOU.z-G.z);let bs=-9,b=y0+.6;const qm=Math.asin(Math.min(1,2.2/Math.max(d,.1)))/* far apart: over his shoulder, near: from the side; both must fit on a narrow phone */;for(const u of [1,-1,.8,-.8,.62,-.62,.45,-.45]){const q=u*Math.min(1.5,qm),c=hhView(y0+q)-Math.abs(ctlN(y0+q-camS.yaw))*.09+(I.cam&&Math.abs(ctlN(y0+q-I.y))<.25?.35:0);if(c>bs){bs=c;b=y0+q}}I.y=b;if(I.cam)CAM.cur.yaw=b}
  if(!I.cam){I.cam=1;const b=I.y;CAM.push('hhi',{prio:1,target:()=>HH.cv,dist:clamp(4.6+d*.6,5.6,8.5),pitch:.12,yaw:b,ease:2.6,range:[3.5,12],lock:true})}
  const e=CAM.cur,D=clamp(4.6+d*.6,5.6,8.5),k=hhSee(I.y);e.dist+=(Math.max(5,D*k)-e.dist)*Math.min(1,dt*3)}
function hhLookOff(){const I=HH.inv;if(I)I.no=1;if(CAM.S.some(e=>e.owner==='hhi')){CAM.pop('hhi');if(!CAM.S.length){CAM.ret=0;CAM.base=null;if(camS.mode==='walk'){CTL.h=ctlN(camS.yaw);CTL.oy=CTL.oyc=0}}}}
{const f=updateMocha;updateMocha=function(dt,t){const x=G.x,z=G.z,r=f.apply(this,arguments);try{hhPace(dt,x,z)}catch(e){hhErr(e,'pace')}return r}}
{const f=planRide;planRide=function(act,w){if(HH.on||HH.inv){G.route=null;if(G.biking)parkBike();return}return f.apply(this,arguments)}}
// you tap him on the way: he stops, holds out a hand and waits for you to come over. Hand in hand a tap is a squeeze
function hhCall(){if(HH.on){if(!(HH.sqT>T)){HH.sqT=T+2.5;moV.sv-=1.7;emote(mocha,'heart',1.6);B29V.bl=Math.max(B29V.bl,1);try{navigator.vibrate&&navigator.vibrate([9,60,9])}catch(e){}if(bubbleT<=.4)hhSay(HHL.sq,2.6)}return true}
  if(G.mode!=='travel'||!hhCan()||!hhFree()||hhIn(G.x,G.z)!==hhMe()||G.biking)return false;const d=hhD();if(d>32)return false;if(d<2.4)return hhTake();hhInv(14,pick(['oh! you want to come? come on!','wait, are you coming? i\'ll wait','oh! yes. here, hand']),1);
  const a=Math.atan2(YOU.x-G.x,YOU.z-G.z);let x=G.x+Math.sin(a)*1.7,z=G.z+Math.cos(a)*1.7;if(!youFree(x,z))for(let i=1;i<12;i++){const b=a+(i%2?1:-1)*Math.ceil(i/2)*.5,X=G.x+Math.sin(b)*1.7,Z=G.z+Math.cos(b)*1.7;if(youFree(X,Z)){x=X;z=Z;break}}tapGo(x,z,{why:'person',jog:d>8});return true}
{const f=talkTap;talkTap=function(){try{if(camS.mode==='walk'&&!TK.open&&mocha.visible&&(HH.on||G.mode==='travel')){const h=ray.intersectObject(shell,true);if(h.length){let nearer=0;for(const c of CAST){if(!tkVis(c))continue;c.obj.getWorldPosition(HH.V);if(Math.hypot(HH.V.x-YOU.x,HH.V.z-YOU.z)>32)continue;const q=ray.intersectObject(c.obj,true);if(q.length&&q[0].distance<h[0].distance){nearer=1;break}}if(!nearer&&hhCall())return true}}}catch(e){hhErr(e,'tap')}return f.apply(this,arguments)}}
// ---- through doors: he floats in, half a second later you are inside with him (the same way in as when you walk through the door yourself), and he waits for you on the other side
function hhDoorOf(q){let b=null,bd=5;for(const d of DOORS){if(d.pid!==q||d.kind==='gate')continue;const e=Math.hypot(G.x-d.wx,G.z-d.wz);if(e<bd){bd=e;b=d}}return b||inDoorOf(q)}
function hhLetIn(d){return !d.lock&&(!doorLocked(d)||doorCan(d,AG.mocha))}
function hhDoorK(k){const g=hhIn(G.x,G.z),d=HH.dr;if(!d)return k;const dep=Math.abs((G.x-d.wx)*d.nx+(G.z-d.wz)*d.nz);return dep<(g?2.3:1.9)?Math.max(k,.42):0}
function hhBeside(){// put him at Mocha's side after the swap, wherever there is room
  let b=null;for(const r of [1.26,1.5])for(const q of [HH.side,-HH.side]){if(b)break;const c=Math.cos(HH.h),s=Math.sin(HH.h),x=G.x+c*q*r,z=G.z-s*q*r;if(youFree(x,z)&&hhIn(x,z)===hhIn(G.x,G.z)){b=[x,z];HH.side=q}}
  if(!b)for(let i=0;i<14&&!b;i++){const a=i*.449,x=G.x+Math.sin(a)*1.4,z=G.z+Math.cos(a)*1.4;if(youFree(x,z)&&hhIn(x,z)===hhIn(G.x,G.z))b=[x,z]}
  if(b){YOU.x=b[0];YOU.z=b[1];YOU.yaw=HH.h;YOU.moving=0;F2W.vx=F2W.vz=0;if(AG.you){AG.you.x=b[0];AG.you.z=b[1]}HH.tr.length=0;try{INX.lx=null;if(IN.on)inSnap(CAM.cur&&CAM.cur.owner==='room'?CAM.cur:null)}catch(e){}}return !!b}
function hhDoor(dt){const g=hhIn(G.x,G.z),y=hhMe();if(g===y){if(HH.dt>0){if(IN.ph==='out'||IN.ph==='swap')return 1;HH.dt=0;if(hhD()>1.5||hhIn(YOU.x,YOU.z)!==g)hhBeside();HH.inM=g?0:-1;HH.dr=null;if(!g)hhCam(1)}return 0}
  if(!HH.dt){HH.dr=hhDoorOf(g||y);HH.dt=.001}HH.dt+=dt;if(IN.ph!=='idle')return 1;
  if(HH.dt>7){HH.dt=0;HH.dr=null;hhDrop('far');return 2}
  if(HH.dt>.5&&!(HH.dT>T)){HH.dT=T+2.5;const d=HH.dr;if(g&&d&&!d.cab){if(!hhLetIn(d)){HH.dt=0;HH.dr=null;hhDrop('end');hhSay(HHL.shut);return 2}d.guest=Math.max(d.guest||0,Date.now()+6e5)}inStart(g||null,'you',d,g?'in':'out')}return 1}
// ---- the walk itself: metres, talk, arriving
function hhStep(dt,mv){HH.t+=dt;HH.m+=mv;if(HH.inM>=0)HH.inM+=mv;musingT=Math.max(musingT,8);
  if(!hhCan()){const up=G.lift||G.lh||G.ride||G.act&&/^(ferry|ride|movie|bench|benchjoin)$/.test(G.act.fx||'');if(up&&!TK.open&&!YOU.seat){hhDrop('end');hhSay(G.lift||G.lh?HHL.up:HHL.end)}else hhDrop('far');return}
  if(hhKr()){hhDrop('far');return}if(V2D.on){hhDrop('end');return}const dr=hhDoor(dt);if(dr===2)return;if(!dr&&hhD()>6){hhDrop('far');return}
  if(HH.bye){if((HH.bye-=dt)<=0){HH.bye=0;hhDrop('end')}return}
  if(dr)return;const a=G.act;
  if(G.mode==='travel'&&a&&a.p&&!HH.act)HH.act=a;
  // at the door of a house that is shut for you: the goodbye is outside
  if(G.mode==='travel'&&a&&a.p&&!IN.on&&HH.m>10){const p=byId[a.p];if(p&&p.dx!=null&&INX.set&&INX.set.has(p.id)&&Math.hypot(p.dx-G.x,p.dz-G.z)<3){const d=inDoorOf(p.id);if(d&&!d.cab&&!hhLetIn(d)){hhGood(3.4);return}}else if(p&&p.dx!=null&&(p.solid||p.kind==='home')&&!(INX.set&&INX.set.has(p.id))&&Math.hypot(p.dx-G.x,p.dz-G.z)<2.6){hhGood(3.4);return}}
  // inside: three steps together, then he needs both hands
  if(IN.on&&HH.inM>2.8&&HH.m>8&&a&&a.p===IN.pid){hhGood(3.8,1);return}
  if(G.mode==='travel'){HH.rest=0;hhChat(dt)}
  else{HH.rest+=dt;if(G.mode==='activity'&&HH.m>8&&HH.rest>.7){hhGood(3.8,IN.on);return}if(HH.rest>(G.mode==='activity'?9:14))hhDrop('rest')}}
// the goodbye: he stops, turns to you, one line, one squeeze. Then he is busy
function hhGood(s,inn){if(HH.bye)return;HH.bye=s;if(HH.wetW&&HH.t>9&&hhGive())HH.bye=5;else hhSay(inn?HHL.rest.concat(HHL.endIn):HHL.end,s);emote(mocha,'heart',2);moV.sv-=1.8;youExpr('happy',4);if(IN.on){hhStand();hhCamIn()}}
// where he stands for the goodbye: beside Mocha, across the picture, so that nobody hides anybody
function hhStand(){HH.bs=null;const y=IN.P.ry+(IN.yo||0),x0=mocha.position.x,z0=mocha.position.z,c=Math.cos(y),s=Math.sin(y);let b=null,bd=1e9;for(const r of [1.34,1.6,1.1])for(const q of [1,-1])for(const w of [0,.45,-.45]){const x=x0+(c*Math.cos(w)+s*Math.sin(w))*q*r,z=z0+(-s*Math.cos(w)+c*Math.sin(w))*q*r;if(!youFree(x,z)||hhIn(x,z)!==IN.pid)continue;const d=Math.hypot(x-YOU.x,z-YOU.z)+Math.abs(w)+Math.abs(r-1.34);if(d<bd){bd=d;b=[x,z]}}HH.bs=b}
// what he says on the way: something true from his diary where it happened (once per walk at least, if there is one), the weather, the street, a question
function hhChat(dt){{const v=AG.mocha.nv,c=v&&v.hold>0?v.cw:-1;if(c>=0&&c!==HH.cw){HH.cw=c;if(T-(HH.cwT||-99)>25&&bubbleT<=.8&&!HQ.on&&!IN.on){HH.cwT=T;hhSay(HHL.cross,2.8);HH.talk=Math.max(HH.talk,5)}}else if(c<0)HH.cw=-1}
  if((HH.talk-=dt)>0||bubbleT>0||HQ.on||PU.on)return;HH.talk=rand(8,13);HH.sh++;const o=Math.random(),snow=WEATHER.kind==='snow',wet=HH.uw>.5;let s='';
  if(!HH.here||o<.3){s=hhHere();if(s){HH.here=1;hhTell(s,Math.max(3.4,2+s.length*.055));return}}
  if(HH.sh>1&&!HH.asked&&HH.sh%3===2&&hqAsk(1))return;
  const L=[];const add=(l,n)=>{const q=l.filter(x=>!HH.used.includes(x));if(q.length)for(let i=0;i<n;i++)L.push(q)};
  const pl=hhNear();if(pl)add(pl,4);if(wet)add(snow?HHL.snow:HHL.rain,4);else add(hhSeason(),2);if(nightAmt>.5)add(HHL.night,4);let pp=0;try{for(const g of AGENTS)if(g.kind!=='you'&&g.id!=='mocha'&&!g.gone&&Math.hypot(g.x-G.x,g.z-G.z)<9)pp=1}catch(e){}if(pp)add(HHL.ppl,3);add(HHL.way,3);add(HHL.silly,2);
  if(L.length)hhSay(pick(L))}
function hhNear(){let b='',bd=16;for(const id in HHP){const p=byId[id];if(!p||!known(p))continue;const d=Math.hypot((p.dx!=null?p.dx:p.x)-G.x,(p.dz!=null?p.dz:p.z)-G.z)-(p.kind==='needle'||p.kind==='wheel'||p.kind==='park'?16:0);if(d<bd){bd=d;b=id}}return b?HHP[b]:null}
function hhSeason(){const m=new Date().getMonth();return m===11||m<2?HHL.win:m<5?HHL.spr:m<8?HHL.sum:HHL.fal}
// ---- the walker comes along by himself: at his side where there is room, in his footsteps where there is not (doors, between tables)
function hhFollow(dt){const T_=HH.tr,n=T_.length;if(!n||Math.hypot(T_[n-1][0]-G.x,T_[n-1][1]-G.z)>.35){T_.push([G.x,G.z]);if(n>60)T_.shift()}
  const sp=Math.hypot(G.vx,G.vz),mv=G.mode==='travel'&&HH.k>.05;if(mv&&sp>1){const a=Math.atan2(G.vx,G.vz),e=Math.atan2(Math.sin(a-HH.h),Math.cos(a-HH.h));HH.h+=e*Math.min(1,dt*2.4);HH.tw=(HH.tw||0)+(Math.min(1,Math.abs(e)*1.3)-(HH.tw||0))*Math.min(1,dt*4)}else HH.tw=(HH.tw||0)*Math.max(0,1-dt*2);
  const c=Math.cos(HH.h),s=Math.sin(HH.h),P=q=>[G.x+c*q*HH.off+s*.05,G.z-s*q*HH.off+c*.05],ok=q=>{const p=P(q);return youFree(p[0],p[1])&&youFree(p[0]+s*.9,p[1]+c*.9)&&placeOf(p[0],p[1])===placeOf(G.x,G.z)};
  let tx,tz,by=0;if(HH.bye&&IN.on&&HH.bs){tx=HH.bs[0];tz=HH.bs[1]}else if(HH.dt){// a door between you: straight on to the sill, in his footsteps
    by=1;while(T_.length>1&&Math.hypot(T_[0][0]-YOU.x,T_[0][1]-YOU.z)<.45)T_.shift();tx=T_[0][0];tz=T_[0][1]}
  else if(HH.fl){/* round behind him to the other hand, so that his face is in the picture again */const F=HH.fl;F.t+=dt/1.05;const e=Math.min(1,F.t),a=HH.h+F.s*(Math.PI/2+Math.PI*e*e*(3-2*e));tx=G.x+Math.sin(a)*1.32;tz=G.z+Math.cos(a)*1.32;by=1;if(F.t>=1.05){HH.side=-F.s;HH.fl=null;T_.length=0;if(bubbleT<=0&&Math.random()<.5){hhSay(HHL.flip,2.4);HH.talk=Math.max(HH.talk,6)}}}
  else if(ok(HH.side)){[tx,tz]=P(HH.side);HH.bl=0}else if((HH.bl=(HH.bl||0)+dt)>.5&&ok(-HH.side)&&!mv){HH.side*=-1;[tx,tz]=P(HH.side)}else{by=1;while(T_.length>1&&Math.hypot(T_[0][0]-YOU.x,T_[0][1]-YOU.z)<.45)T_.shift();let q=T_[0];if(Math.hypot(G.x-YOU.x,G.z-YOU.z)<1.15)q=[YOU.x,YOU.z];tx=q[0];tz=q[1]}
  // he hangs on a post, a gate or a fence that a ghost does not notice: the proper way round, as when you tap somewhere
  const gd=Math.hypot(G.x-YOU.x,G.z-YOU.z);HH.far=gd>1.95&&!HH.dt&&!HH.bye?(HH.far||0)+dt:0;if(HH.far>.7){if(!((HH.nt=(HH.nt||0)-dt)>0)){HH.nt=.6;HH.np=null;try{const r=navRoute(YOU.x,YOU.z,G.x,G.z,AG.you,{grass:1});if(r&&r.ok)for(let i=1;i<r.n;i++)if(Math.hypot(r.P[2*i]-YOU.x,r.P[2*i+1]-YOU.z)>.55){HH.np=[r.P[2*i],r.P[2*i+1]];break}}catch(e){}}if(HH.np){tx=HH.np[0];tz=HH.np[1];by=1;if(Math.hypot(tx-YOU.x,tz-YOU.z)<.3)HH.nt=0}}else HH.np=null;
  if(!by&&Math.hypot(tx-YOU.x,tz-YOU.z)<.8)T_.splice(0,Math.max(0,T_.length-4));
  const dx=tx-YOU.x,dz=tz-YOU.z,d=Math.hypot(dx,dz);if(d>.07){flGo(dx/d,dz/d,Math.min(8.5,d*(mv?5.5:3.2)+(mv?1.2:0)+(HH.np?3:0)),dt,1);if(d<.75&&mv){YOU.yaw+=Math.atan2(Math.sin(HH.h-YOU.yaw),Math.cos(HH.h-YOU.yaw))*Math.min(1,dt*9)}}
  else{YOU.moving=0;F2W.vx=F2W.vz=0;F2W.sp=0;const a=mv?HH.h:Math.atan2(G.x-YOU.x,G.z-YOU.z),tg=mv?a:HH.bye?a+hhToCam(YOU.x,YOU.z,a,.5,.85):a+HH.side*.75;YOU.yaw+=Math.atan2(Math.sin(tg-YOU.yaw),Math.cos(tg-YOU.yaw))*Math.min(1,dt*3)}}
{const f=flEase;flEase=function(sat,dt){if(HH.on&&!sat&&dt>0&&!IN.lock)try{hhFollow(dt);return}catch(e){hhErr(e,'follow')}return f.apply(this,arguments)}}
{const f=updateYou;updateYou=function(dt,t){if(HH.on&&(Math.hypot(JOY.x,JOY.y)>.18||['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].some(k=>KEYS_DOWN[k])||TG.on))hhDrop('you');return f.apply(this,arguments)}}
// ---- the hands meet. The point between them is worked out first; his arm (the kit's own door for that: P.vb) and Mocha's both go there
function hhVb(q,i,x,z){if(HH.w>.02&&i===HH.arm){const s=i?1:-1,B=q.B,v=HH.T,up=HH.uw;return{T:[v.x,v.y,v.z],p:[s*.55,-.8,-.5+.2*up],f:up>.5?[-s*.2,.25,.95]:[s*.72,-.42,.28],n:up>.5?[-s*.9,.05,-.4]:[-s*.35,-.4,-.85]}}return HH.vb0?HH.vb0(q,i,x,z):null}
function hhHook(){const q=visitor.userData.wk;if(!q||!q.P||!q.L)return null;if(q.P.vb!==hhVb){HH.vb0=q.P.vb||null;q.P.vb=hhVb}if(!q.L.hh){const a=q.L.after;q.L.hh=1;q.L.after=function(u,dt,t){if(a)a(u,dt,t);if(HH.w>.02&&u===visitor.userData)u.arms[HH.arm].rotation.x+=.03}}return q}
function hhWet(){return(WEATHER.kind==='rain'||WEATHER.kind==='drizzle'||WEATHER.kind==='snow')&&!IN.on&&!placeOf(YOU.x,YOU.z)&&!v21Covered(YOU.x,YOU.z)}
function hhMeet(dt){const d=hhD(),inv=HH.inv&&HH.inv.t>.35?1:0,want=HH.on&&!HH.fl&&d<1.9&&visitor.visible&&mocha.visible?1:0;HH.w=clamp(HH.w+(want?dt*4:-dt*5),0,1);HH.iw=clamp((HH.iw||0)+(inv||HH.tg>0&&HH.k<.1?dt*3:-dt*4),0,1);
  const wet=hhWet()&&HH.w>.5&&HH.on;HH.uw=clamp(HH.uw+(wet?dt*2.2:-dt*3),0,1);if(IN.on)HH.uw=0;
  if(wet&&HH.uw>.9&&!HH.ubs&&HH.t>5&&bubbleT<=0&&!HH.dt&&G.target&&Math.hypot(G.target.x-G.x,G.target.z-G.z)>14){HH.ubs=1;hhSay(S.xm&&S.xm.u?HHL.umbY:HHL.umbM);HH.talk=Math.max(HH.talk,8)}
  HH.ul+=(((HH.tw||0)>.28?.25:0)-HH.ul)*Math.min(1,dt*3.5);
  if(HH.w<=0)return;const dx=mocha.position.x-YOU.x,dz=mocha.position.z-YOU.z,l=Math.hypot(dx,dz)||1,lx=dx*Math.cos(YOU.yaw)-dz*Math.sin(YOU.yaw);HH.arm=lx>=0?1:0;hhHook();
  const f=navFloor(YOU.x,YOU.z),u=HH.uw*HH.uw*(3-2*HH.uw),mv=YOU.moving>.1?1:0;HH.sw+=((mv?1:0)-HH.sw)*Math.min(1,dt*4);const sq=HH.sqT>T?Math.sin((HH.sqT-T)*9)*.03:0,sg=Math.sin(F2W.t*5)*.075*HH.sw*(1-u),fx=Math.sin(YOU.yaw),fz=Math.cos(YOU.yaw);
  const r=.47,y=f+.74+.36*u+Math.abs(sg)*.35+.012*Math.sin(T*2)+sq,fo=.05+.16*u+sg;HH.H.set(YOU.x+dx/l*r+fx*fo,y,YOU.z+dz/l*r+fz*fo);
  // in his own frame, a hand's length short of the point
  const vs=visitor.scale.x||1,X=HH.H.x-YOU.x,Z=HH.H.z-YOU.z,c=Math.cos(YOU.yaw),s=Math.sin(YOU.yaw);HH.T.set((X*c-Z*s)/vs,(y-visitor.position.y)/vs+.02,(X*s+Z*c)/vs);const k=HH.arm?1:-1;HH.T.x-=k*.05}
{const f=b18Frame;b18Frame=function(dt,t){try{hhMeet(dt)}catch(e){hhErr(e,'meet')}return f.apply(this,arguments)}}
// after everybody is posed: Mocha's hand goes to the same point (or out to you, while he asks); the umbrella stands on it
function hhLate(dt){const w=HH.w,iw=HH.iw||0;if(w>0||iw>0){mocha.updateMatrixWorld(true);const dx=YOU.x-mocha.position.x,dz=YOU.z-mocha.position.z,yw=mocha.rotation.y+body.rotation.y,lx=dx*Math.cos(yw)-dz*Math.sin(yw),i=lx>=0?1:0,a=arms[i];
    if(w>0){HH.V.copy(HH.H);body.worldToLocal(HH.V);const e=w*w*(3-2*w);a.position.lerp(HH.V,e*.94)}
    else{const e=iw*iw*(3-2*iw),l=Math.hypot(dx,dz)||1,q=1.16+.05*Math.sin(T*4.4);HH.V.set(mocha.position.x+dx/l*q,mocha.position.y+.3+.07*Math.sin(T*4.4),mocha.position.z+dz/l*q);body.worldToLocal(HH.V);a.position.lerp(HH.V,e)}}
  if(HH.uw>0){if(!HH.wetW)HH.wetW=WEATHER.kind==='snow'?'snow':'rain';let m=HH.um;if(!m){m=HH.um=new THREE.Mesh(WKIT.wkUmb('#c4473a'),CHIBI_MAT);m.castShadow=false;m.name='hh:umb';scene.add(m);INX.keep.add(m)}m.visible=true;const u=HH.uw*HH.uw*(3-2*HH.uw);m.scale.set(2.05*(.25+.75*u),1.75,2.05*(.25+.75*u));{/* his own umbrella: the handle is in his hand; Mocha's: in Mocha's */const k=S.xm&&S.xm.u?.09:-.07,dx=YOU.x-HH.H.x,dz=YOU.z-HH.H.z,l=Math.hypot(dx,dz)||1;m.position.set(HH.H.x+dx/l*k,HH.H.y+(1.56+HH.ul)*u+.25*(1-u),HH.H.z+dz/l*k)}m.rotation.set(.05*Math.sin(T*1.3),0,.04*Math.sin(T*1.7)+(HH.arm?-.05:.05))}else if(HH.um)HH.um.visible=false}
{const f=b41Frame;b41Frame=function(dt,t){try{hhLate(dt)}catch(e){hhErr(e,'late')}const r=f.apply(this,arguments);try{hhNear1()}catch(e){hhErr(e,'near')}return r}}
{const f=updateMocha;updateMocha=function(){if(HHZ.length){for(const o of HHZ)o.visible=true;HHZ.length=0}return f.apply(this,arguments)}}
// ---- the picture: low, a little from the side, both of them in it; it drifts slowly round. Your finger may turn it
const hhPor=()=>innerHeight>innerWidth,hhDist=()=>hhPor()?6.2:5.8;
const HHSG=[[1.3,6.3],[59.7,6.3],[1.3,-41.7],[59.7,-41.7],[1.3,51.7],[72.3,51.7]];// the street name boards
// every post, lamp and trunk of the town, once (benches, bicycle racks and tubs are low: they hide no face)
function hhPosts(){const o=[],low=(x,z)=>{for(const s of SEATS)if(Math.abs(s.x-x)<.95&&Math.abs(s.z-z)<.95)return 1;for(const r of RACKS)if(Math.abs(r.x-x)<.2&&Math.abs(r.z-z)<.2)return 1;return 0},L=[];for(let i=0;i<COL.nc;i++)L.push([COL.CX[i],COL.CZ[i],COL.CR[i]]);for(const q of COLP)L.push(q);for(const q of L)if(q[2]<=.72&&!low(q[0],q[1])&&!o.some((v,i)=>i%3===0&&Math.abs(v-q[0])<.05&&Math.abs(o[i+1]-q[1])<.05))o.push(q[0],q[1],Math.min(.3,q[2]*.8));HH.nP=COLP.length;return HH.S0=o}
const hhFirs=()=>{const m=new Date().getMonth(),d=new Date().getDate(),L=[[-23.6,38.9,1.6]];if(m===11||m===0&&d<7)L.push([2.7,9.6,2.7]);return L};
// what is thin and stands about: posts, lamps, trunks, people, the tram. Collected twice a second
function hhThin(){if(T-HH.bT<.5&&HH.bT<=T)return;HH.bT=T;if(HH.nP!=null&&HH.nP!==COLP.length)HH.S0=null;const B=HH.B,p=HH.cv;B.length=0;flNear(p.x,p.z,p.y);const R=9;const S0=HH.S0||hhPosts();for(let i=0;i<S0.length;i+=3){const dx=S0[i]-p.x,dz=S0[i+1]-p.z;if(dx*dx+dz*dz<R*R)B.push(S0[i],S0[i+1],S0[i+2])}
  for(const b of COLX)if(b[2]<.4&&b[3]<.4){const dx=b[0]-p.x,dz=b[1]-p.z;if(dx*dx+dz*dz<R*R)B.push(b[0],b[1],.12)}
  {const W=HH.W;W.length=0;for(let j=0;j<COL.ns;j++){const k=j*4,ax=COL.SG[k],az=COL.SG[k+1],bx=COL.SG[k+2],bz=COL.SG[k+3];if(COL.SD[j]>=0||Math.min(ax,bx)>p.x+R||Math.max(ax,bx)<p.x-R||Math.min(az,bz)>p.z+R||Math.max(az,bz)<p.z-R)continue;W.push(ax,az,bx,bz)}}
  for(const q of HHSG){const dx=q[0]-p.x,dz=q[1]-p.z;if(dx*dx+dz*dz<R*R)B.push(q[0],q[1],.75)}
  for(const q of hhFirs()){const dx=q[0]-p.x,dz=q[1]-p.z;if(dx*dx+dz*dz<144)B.push(q[0],q[1],q[2])}HH.fir=hhFirs();
  const who=(x,z,r)=>{const dx=x-p.x,dz=z-p.z;if(dx*dx+dz*dz<R*R&&dx*dx+dz*dz>.2)B.push(x,z,r||.5)};try{for(const c of CAST){if(!c.obj||!tkVis(c))continue;c.obj.getWorldPosition(HH.V);who(HH.V.x,HH.V.z,c.id==='krampus'?1.05:.5)}}catch(e){}
  try{const q=KR.pos&&KR.o&&KR.o.visible&&KR.pos();if(q)who(q.x,q.z,1.05)}catch(e){}
  try{const X=window.__PX;if(X&&X.P)for(const q of X.P)if(q&&q.x!=null&&!q.off&&q.on!==0)who(q.x,q.z);}catch(e){}}
// the tram is a wall on wheels: it waits a little way off while the two of you are on Main Street, and the lens never stands behind it or in it
function hhTr(){try{const t=window.__PX&&window.__PX.TR;return t&&!t.out&&isFinite(t.x)&&(!t.st||t.st!=='out')?t:null}catch(e){return null}}
function hhTrHit(ax,az,bx,bz){const t=hhTr();if(!t)return 1;const L=4,W=1.7,dx=bx-ax,dz=bz-az;let t0=0,t1=1;for(const [o,d,h] of [[ax-t.x,dx,L],[az,dz,W]]){if(Math.abs(d)<1e-6){if(Math.abs(o)>h)return 1;continue}let a=(-h-o)/d,b=(h-o)/d;if(a>b){const q=a;a=b;b=q}t0=Math.max(t0,a);t1=Math.min(t1,b);if(t0>t1)return 1}return t0}
// how good is the picture from this angle (1 = nothing in the way): walls first, then thin things in front of either face, then too much town behind them
function hhSee(y){const D=hhDist(),p=HH.cv;try{const a=flReach(p.x,p.y,p.z,p.x,p.y,p.z,y,.1,D),w=isFinite(FL.bw)?FL.bw:a;HH.cr=w-a>.6?1:0;/* branches in front: they dissolve, but it is no picture */return Math.min(1,w/D,hhTrHit(p.x,p.z,p.x+Math.sin(y)*D*(STYLE.fovK||1),p.z+Math.cos(y)*D*(STYLE.fovK||1)))}catch(e){return 1}}
// thin things between a lens at (X,Z) and either face: 0 = none
function hhBlk(X,Z){const B=HH.B,W_=HH.W;let s=0;for(let j=0;j<2;j++){const ex=(j?G.x:YOU.x)-X,ez=(j?G.z:YOU.z)-Z,L=ex*ex+ez*ez||1;let w=0;for(let i=0;i<B.length;i+=3){const t=((B[i]-X)*ex+(B[i+1]-Z)*ez)/L;if(t<-.08||t>(B[i+2]<.4?.97:.88))continue;const h=Math.hypot(B[i]-X-ex*t,B[i+1]-Z-ez*t),m=B[i+2]+.34;if(h<m)w=Math.max(w,t<.3?1.2:.75)}if(w<1)for(let i=0;i<W_.length;i+=4){/* a thin garden wall or a fence between */const ax=W_[i],az=W_[i+1],bx=W_[i+2]-ax,bz=W_[i+3]-az,q=ex*bz-ez*bx;if(Math.abs(q)<1e-6)continue;const u=((ax-X)*bz-(az-Z)*bx)/q,v=((ax-X)*ez-(az-Z)*ex)/q;if(u>.02&&u<.97&&v>-.02&&v<1.02){w=1.1;break}}s+=w}return s}
function hhView(y){const D=hhDist(),p=HH.cv,r=hhSee(y),cr=HH.cr,d=Math.max(4.7,D*r)*(STYLE.fovK||1),X=p.x+Math.sin(y)*d,Z=p.z+Math.cos(y)*d;let s=(r<.8?r-(.8-r)*1.2:r)-hhBlk(X,Z)*.42-cr*.5;if(G.mode==='travel'&&hhTr()){const hx=Math.sin(HH.h),hz=Math.cos(HH.h);for(const k of [4,8])if(hhTrHit(p.x+hx*k,p.z+hz*k,X+hx*k,Z+hz*k)<.96){s-=.55;break}}/* and where the tram will be in a moment */
  for(const q of HH.fir||[])if(Math.hypot(q[0]-X,q[1]-Z)<q[2]+1.2)s-=1.1;
  {/* the two do not stand in front of each other; if one is nearer, better the smaller one */const ax=YOU.x-X,az=YOU.z-Z,bx=G.x-X,bz=G.z-Z,la=Math.hypot(ax,az)||1,lb=Math.hypot(bx,bz)||1,e=Math.abs(ax*bz-az*bx)/(la*lb)*Math.min(la,lb);if(e<1)s-=(1-e)*(lb<la-.1?.95:.5);HH.ov=e<1&&lb<la-.1?1:0}
  const H=HH.hv;if(H&&T-H.t<25&&Math.hypot(p.x-H.x,p.z-H.z)<14&&Math.abs(ctlN(y-H.y))<.6)s-=.6;return s}
function hhCam(on){if(CAM.S.some(e=>e.owner==='hhi'))CAM.pop('hhi',true);document.body.classList.toggle('hhon',!!on);if(!on){CAM.pop('hh');return}if(IN.on)return;HH.cy=0;HH.ya=0;HH.ct=0;CAM.push('hh',{prio:1,target:()=>{const f=navFloor(YOU.x,YOU.z);HH.cv=HH.cv||new THREE.Vector3();return HH.cv.set((YOU.x+G.x)/2,f+1.12,(YOU.z+G.z)/2)},dist:hhDist(),pitch:.1,yaw:camS.yaw,ease:3,range:[3,16],lock:false})}
// somebody walks right past the lens: for that moment he is not drawn (nobody's back fills the picture). Put back before anything else happens to him
const HHZ=[];function hhNear1(){for(const o of HHZ)o.visible=true;HHZ.length=0;const e=CAM.cur;if(!(HH.on||HH.inv)||IN.on||!e||e.owner!=='hh'&&e.owner!=='hhi')return;const c=camera.position,p=HH.cv,V=HH.V;if(!p)return;const vx=p.x-c.x,vz=p.z-c.z,L=Math.hypot(vx,vz)||1,ck=(o,x,z)=>{if(!o||!o.visible)return;const dx=x-c.x,dz=z-c.z,f=(dx*vx+dz*vz)/L;if(f<-.4||f>L-1.7)return;const s=Math.abs(dx*vz-dz*vx)/L;if(f<2.7&&s<1.5+f*.2||s<.55){o.visible=false;HHZ.push(o)}};
  for(const q of CAST){if(!q.obj||q.id==='mocha'||!q.obj.visible)continue;q.obj.getWorldPosition(V);ck(q.obj,V.x,V.z)}try{const X=window.__PX;if(X&&X.P)for(const q of X.P)if(q&&q.g&&q.on)ck(q.g,q.x,q.z)}catch(e){}}
// inside, for the goodbye: down from the ceiling to their faces, from the side where the room is open
function hhCamIn(){if(!IN.on||HH.camI)return;const P=IN.P,y0=P.ry+(IN.yo||0);HH.camI=1;CAM.push('hh',{prio:2,target:()=>{HH.cv=HH.cv||new THREE.Vector3();return HH.cv.set((YOU.x+mocha.position.x)/2,IN.fy+1.1,(YOU.z+mocha.position.z)/2)},dist:hhPor()?5.8:5,pitch:.3,yaw:y0,ease:3.2,range:[3,12],lock:true})}
{const f=hhCam;hhCam=function(on){if(!on)HH.camI=0;return f(on)}}
// 12 s of faces (they come towards you), 9 s of the way ahead, and round again; slow, never a cut. A finger on the picture has the say for 6 s
let HHR=false;try{HHR=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
const HHQ=[0,.3,-.3,.6,-.6,.9,-.9,1.2,-1.2,1.6,-1.6,2.1,-2.1,2.7,-2.7];
{const f=placeCam;placeCam=function(dt){let on=0;try{const e=CAM.cur;on=HH.on&&e&&e.owner==='hh'&&!IN.on;if(on&&HH.cv){{const t=hhTr();if(t&&Math.abs(HH.cv.z)<8&&Math.abs(t.x-HH.cv.x)<17)t.hold=T+1.2}HH.cy+=dt;hhThin();if(performance.now()-(HH.look||-1e9)>6000){const c=HH.cy%21,dq=G.mode==='travel'&&HH.act&&HH.act.p&&INX.set&&INX.set.has(HH.act.p)?inDoorOf(HH.act.p):null,dn=dq?Math.hypot(dq.wx-G.x,dq.wz-G.z):99,back=G.mode==='travel'&&(dn<12||!HHR&&c>12.5&&c<18.5&&dn>20);/* a door ahead: from behind, early enough */let y=HH.h+(back?Math.PI:0)+HH.side*(back?-.5:.52)*(1+.15*Math.sin(HH.cy*.4));
      if((HH.ct=(HH.ct||0)-dt)<=0){HH.ct=.4;HH.dc=GFX.calls|0;HH.tris=GFX.tris|0;if(T<(HH.hvT||0));else if(HH.dc>HHX.dc||HH.tris>HHX.tris){HH.hvN=(HH.hvN||0)+1;if(HH.hvN>2){HH.hv={y:camS.yaw,x:HH.cv.x,z:HH.cv.z,t:T};HH.hvT=T+3;HH.hvN=0}}else HH.hvN=0;
        const cost=q=>hhView(y+q)-Math.abs(q)*.07-(Math.abs(q)>1.3?.12:0)-Math.abs(q-(HH.ya||0))*.05-Math.abs(ctlN(y+q-camS.yaw))*(HH.cy<4?.13:.06),now=cost(HH.ya||0);let b=HH.ya||0,bs=now+.12;for(const q of HHQ){const r=cost(q);if(r>bs){bs=r;b=q}}HH.ya=b;HH.see=now;HH.vn=hhView(camS.yaw);const o1=HH.ov;hhView(y+b);if(HH.ov&&o1&&!back&&!HH.dt&&!HH.bye&&!PU.on&&G.mode==='travel'&&HH.k>.2){if((HH.nm=(HH.nm||0)+.4)>1.1&&T-(HH.flT||-99)>9&&!HH.fl&&dn>14){const c=Math.cos(HH.h),q=Math.sin(HH.h),x=G.x-c*HH.side*HH.off,z=G.z+q*HH.side*HH.off;if(youFree(x,z)&&youFree(G.x-q*1.3,G.z-c*1.3)){HH.fl={t:0,s:HH.side};HH.flT=T;HH.nm=0}}}else HH.nm=0}
      y+=HH.ya||0;HH.yv=(HH.yv||0);const d=Math.atan2(Math.sin(y-camS.yaw),Math.cos(y-camS.yaw)),v=clamp(d*1.6,-1.15,1.15)*(HH.t<1.6?1.7:dn<12?1.5:HH.vn!=null&&HH.vn<.05||HH.bad>.05?2.8:1);HH.yv+=(v-HH.yv)*Math.min(1,dt*2.2);camS.yaw+=HH.yv*dt}
    const D=hhDist(),v0=hhSee(camS.yaw),r=D*v0;HH.bad=v0<.75?(HH.bad||0)+dt:0;/* passing behind a board or a corner: in front of it for that second, not behind it */const mn=HH.bad<1.2?3.3:4.7;e.dist+=(Math.max(mn,r)-e.dist)*Math.min(1,dt*(r<e.dist?12:1.5));if(r<camS.dist-.2)camS.dist+=(Math.max(mn,r)-camS.dist)*Math.min(1,dt*10)}else if(HH.on&&!e&&!IN.on&&HH.t>2)hhCam(1);if(HH.on&&IN.on&&e&&e.owner==='hh'&&!HH.camI){CAM.pop('hh')}}catch(e){hhErr(e,'cam')}
  const r=f.apply(this,arguments);if(on&&HH.cv){const k=Math.min(1,dt*7);camS.tx+=(HH.cv.x-camS.tx)*k;camS.tz+=(HH.cv.z-camS.tz)*k}return r}}
// how much town may be in one picture (the game counts it for every picture it draws)
const HHX={dc:255,tris:300e3};
{const st=document.createElement('style');st.textContent='body.hhon #near{opacity:0!important;pointer-events:none!important}body.hhon #ptag{display:none!important}body.hhon .v22tag{opacity:0!important;pointer-events:none!important}body.hhon #zoom,body.hhon .stick,body.hhon #joy{opacity:.0!important;transition:opacity .8s}';document.head.appendChild(st);addEventListener('pointermove',e=>{if(HH.on&&e.pressure>0)HH.look=performance.now()},{passive:true})}
{const f=flPrompt;flPrompt=function(){if(HH.inv&&!HH.inv.go&&hhCan()){F2Q.man='v21';F2Q.manT=performance.now()+400}return f.apply(this,arguments)}}
V21.act.push({id:'hh',get in(){return IN.on?IN.pid:undefined},ic:'🤝',near:()=>{if(!hhCan()||HH.on||HG.ph||IN.on&&hhIn(G.x,G.z)!==IN.pid)return 0;const d=hhD();return d<(HH.inv?14:G.mode==='travel'?3.4:2.6)&&(HH.inv||G.mode==='travel')?.1:0},at:()=>[G.x,navFloor(G.x,G.z)+.1,G.z],get x(){return G.x},get z(){return G.z},label:()=>HH.inv?'🤝 Take his hand':'🤝 Walk with him',run:()=>{if(hhD()>2.4&&HH.inv){HH.inv.go=1;HH.inv.t=0;HH.inv.dur=12}else hhTake();if(HH.inv&&HH.inv.go)hhGoTo()}});
function hhGoTo(){const a=Math.atan2(YOU.x-G.x,YOU.z-G.z);for(let i=0;i<13;i++){const b=a+(i%2?1:-1)*Math.ceil(i/2)*.5,X=G.x+Math.sin(b)*1.7,Z=G.z+Math.cos(b)*1.7;if(youFree(X,Z)){tapGo(X,Z,{why:'person',jog:0});return}}hhTake()}
Object.assign(window.__mocha,{hh:()=>({on:HH.on,w:HH.w,m:+HH.m.toFixed(1),inv:!!HH.inv,k:HH.k,tg:HH.tg,uw:HH.uw,arm:HH.arm,side:HH.side,err:HH.err,d:+hhD().toFixed(2),s:S.hh,see:HH.see,ya:HH.ya,dc:HH.dc,tris:Math.round((HH.tris||0)/1e3),hv:HH.hv?1:0})});
