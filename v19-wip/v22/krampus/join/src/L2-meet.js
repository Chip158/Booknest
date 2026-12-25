// ---- LIFE 2: THE FIRST MEETING (5.0). The street goes dark and still, BOO, and then nothing happens at all. The picture tells the joke: close and low while he is terrible, further and further away while he is not ----
const KRMEET=[// [second, what he does, what he says]
 [1.5,'look'],[2.7,'boo','BOO.'],[5.3,'quiet'],[6.5,'shy',"...that was it."],[8.3,'say',"that was the whole thing."],[10.4,'say',"i practised it on the train."],[13,'peek',"you are still standing there."],[15.2,'say',"most people are home by now, telling somebody."],[18.2,'talk']];
KR.meetScene=from=>{if(KR.on||KR.met())return null;if(!from)KR.bell(.5);KR.pose(from?null:'list');let m={a:0,l:1};try{m=krlAim(8.6,1)}catch(e){}const sd=m.l>0?1:-1;
 const go=R=>{while(R.n<KRMEET.length&&R.t>=KRMEET[R.n][0]){const [t,k,s]=KRMEET[R.n++],p=KR.pos();R.b=k;R.bt=0;
   if(k==='look'){krT().verb=null;KR.pose('snap');setTimeout(()=>{try{sfx('page',{g:.8,k:.7});audShot('tok',{x:p.x,z:p.z,ref:4,max:16,g:.7,k:.6})}catch(e){}},130);try{emote(KR.o,'!',1.1)}catch(e){}try{p21ArvEnd(false)}catch(e){}}
   else if(k==='boo'){krlVig(1);KR.pose('boo');try{sfx('boo',{x:p.x,z:p.z,k:.6,g:.9})}catch(e){}KR.ring();R.sh=1;setTimeout(()=>{try{youExpr('surprised',2.2);youGesture('hop',.7)}catch(e){}},260);try{p21Puffs(p.x,p.y+.3,p.z,5,1.6)}catch(e){}krlSub(s,1)}
   else if(k==='quiet'){krlVig(0);krlSub(null);R.b='boo'}
   else if(k==='shy'){KR.pose('shy');KR.bell(.22,1.35);try{emote(KR.o,'sweat',1.6)}catch(e){}}
   else if(k==='peek'){KR.pose(null)}
   else if(k==='talk'){krlSub(null);KR.stop('talk');talkOpen('krampus');return}
   if(s&&k!=='boo'){krlSub(s);try{babble('krampus',s)}catch(e){}}else if(s)try{babble('krampus',s)}catch(e){}}};
 return KR.start('meet',{sec:45,cine:1,t:from?1.4:0,b:'',bt:0,sh:0,
  next:R=>{if(R.t<3.4||R.n>=KRMEET.length)return;if(R.b==='boo'&&R.t<5.3){R.t=Math.max(R.t,6.5);R.n=3;krlVig(0)}else R.t=Math.max(R.t,KRMEET[R.n][0])},
  // over your shoulder; then a hard cut, low and near, while he is terrible; then a hard cut far back: a big round animal and a small person on an empty street. After that the lens comes closer again by itself
  shot:(dt,R)=>{if(R.t<1.5)return null;const c=R.cb!==R.b;R.cb=R.b;R.sh=Math.max(0,(R.sh||0)-dt*1.1);if(R.b==='look')return{back:3.2,a:m.a,sd,h:2.1,rt:.2,q:1.2,s:4.2};
   if(R.b==='boo')return{D:clamp(Math.hypot(YOU.x-KR.pos().x,YOU.z-KR.pos().z)-.3,3.3,4.7),h:.9,rt:.19,top:3.75,s:.5,cut:c,shake:R.sh};
   if(R.n<=6&&(R.b==='shy'||R.b==='say'))return{back:4.3-Math.min(1.1,R.bt*.12),a:m.a*.6,sd,h:3,rt:.3,s:1.5,cut:c&&R.b==='shy',off:.35};
   return{back:2.8,a:m.a,sd,h:2.05,rt:.2,s:1.6}},
  you:(dt,R)=>{YOU.moving=0;if(R.t<6.5){JOY.x=JOY.y=0;for(const k in KEYS_DOWN)KEYS_DOWN[k]=false;try{F2W.vx=F2W.vz=0;if(!R.ts){R.ts=1;tapStop()}}catch(e){}YOU.yaw+=ctlN(Math.atan2(KR.pos().x-YOU.x,KR.pos().z-YOU.z)-YOU.yaw)*Math.min(1,dt*5)}return false},
  frame(dt,R){R.bt+=dt;if(R.t>1.4)KR.face(YOU.x,YOU.z,dt*5);if(camS.mode!=='walk'||IN.on||Math.hypot(YOU.x-krT().x,YOU.z-krT().z)>14&&R.t>3){KR.stop('left');return}go(R)},
  end:w=>{krlHush();krlVig(0);if(w==='error'||w==='time')KR.metNow()}})};
// after the very first talk: he takes his basket and goes. Eight steps on he looks back, and when he thinks you do not see it, there is a heart
function krlLeave(){if(KR.on||performance.now()-(KL.hook||-1e9)<5000||KL.bit(64)||!KR.o||KR.pos().hide)return false;const p=KR.pos(),K=KR.S();if(!K.met||!(K.fl&2))return false;KL.set(64);const D=[[-6.5,1.2],[-6.5,0],[6.5,1.2],[0,-6],[0,6]];let q=null;for(const [a,b] of D){const x=p.x+a,z=p.z+b;if(walkable(x,z)&&youFree(x,z)&&fmJoin(x,z,p.x,p.z)&&Math.hypot(x-YOU.x,z-YOU.z)>3.5){q=[x,z];break}}if(!q)return false;
 const eve=KL.md()===1224,L=eve?['you may scream tomorrow as well. i am flexible.','...merry christmas.']:['you may scream tomorrow as well.','i am flexible.'];let sd=1;try{sd=krlAim(8,1).l>0?1:-1}catch(e){}
 return KR.start('leave',{sec:20,cine:1,s:0,shot:(dt,R)=>{const c=!R.p;if(c){const o={back:3,sd,h:2.2,rt:.24,cut:1};krlShot(0,o);R.p=KL.v.clone()}return{pos:R.p,rt:.24,s:2.6,cut:c}},next:R=>{if(R.s>3)KR.stop('done')},frame(dt,R){if(!R.s&&R.t>.8){R.s=1;KR.go(q[0],q[1],null,()=>{R.s=2;R.t0=R.t},1.9)}
   else if(R.s===2&&R.t>R.t0+.2){R.s=3;try{emote(KR.o,'heart',1.7)}catch(e){}}
   else if(R.s>=3){const t=R.t-R.t0;if(t>1.1)KR.face(YOU.x,YOU.z,dt*6);if(R.s===3&&t>2.3){R.s=4;KR.pose('shy');KR.bell(.4);krlSub(L[0])}else if(R.s===4&&t>4.9){R.s=5;KR.pose('wave');krlSub(L[1])}else if(R.s===5&&t>7)KR.stop('done')}},end(){krlHush()}})}
{const c0=talkClose;talkClose=function(){const me=TK.open&&TK.id==='krampus',r=c0.apply(this,arguments);if(me&&!KR.on){krlHush();KR.pose(null);if(!KL.bit(64))setTimeout(()=>{try{if(!TK.open&&!KR.on&&!IN.on)krlLeave()}catch(e){krE(e,'leave')}},500)}return r}}
await BOOT.r();
