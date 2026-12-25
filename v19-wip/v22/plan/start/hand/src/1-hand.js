// ==== V22 MOCHA A ==== HAND IN HAND. He goes where he wants to go; you may come along. Nothing here writes G.act, G.target or G.mode:
// only how FAST he goes (he waits for a friend), where his arm is, and what he says. The walker follows by himself while the hands hold; a push of the stick lets go.
const HH={on:0,w:0,side:1,arm:1,lt:0,sw:0,t:0,m:0,h:null,inv:null,act:null,tg:0,late:0,tr:[],talk:4,um:null,uw:0,rest:0,wait:0,said:0,cam:0,H:new THREE.Vector3(),V:new THREE.Vector3(),T:new THREE.Vector3(),off:1.26,err:'',sq:0,ask:0,used:[]};
const hhPl=id=>wdNM_[id]||(byId[id]&&byId[id].name)||'over there';
const hhName=()=>(S.you&&S.you.name)||'my friend';
function hhErr(e,w){if(!HH.err){HH.err=w+': '+(e&&e.message);console.warn('V22 hand',w,e)}}
function hhS(){let h=S.hh;if(!h||typeof h!=='object'||Array.isArray(h))h=S.hh={};h.n=Math.max(0,h.n|0);h.m=Math.max(0,+h.m||0);h.d=+h.d||0;h.p=typeof h.p==='string'?h.p.slice(0,16):'';return h}
function hhCan(){return camS.mode==='walk'&&mocha.visible&&G.mode!=='trip'&&!G.sleep&&!G.ride&&!G.lift&&!G.lh&&!HS.on&&!YOU.seat&&!TK.open&&!P21R.on&&!(G.act&&/^(sleep|ferry|ride|movie|hang|bench|benchjoin)$/.test(G.act.fx||''))}
const hhD=()=>Math.hypot(YOU.x-G.x,YOU.z-G.z);
function hhSay(L,d){L=L.filter(x=>!HH.used.includes(x));if(!L.length)return'';const s=pick(L);HH.used.push(s);if(HH.used.length>40)HH.used.shift();say(s,d||Math.max(3,2+s.length*.05));return s}
// true things that happened to him, told where they happened
function hhHere(){let b=null,bd=26;for(const p of PLACES){if(!known(p)||p.id==='home')continue;const x=p.dx!=null?p.dx:p.x,z=p.dz!=null?p.dz:p.z,d=Math.hypot(x-G.x,z-G.z);if(d<bd){bd=d;b=p}}if(!b)return'';
  const L=(S.diary||[]).filter(e=>e&&!e.wdp&&!/^(Weather|Thought|Calendar|Goal|Note|Walk)$/.test(e.tag)&&wdPid(e)===b.id).slice(0,8);for(const e of L.sort(()=>Math.random()-.5)){let l=wdLead(e.text);if(!l||l.length>70||/^(i )?(spent|an hour)/.test(l))continue;const k='h:'+l;if(HH.used.includes(k))continue;HH.used.push(k);return pick(['see that door? {l}','right there. {l}','oh! {l}. in there!','{l}. true story'].filter(s=>1)).replace('{l}',l)}return''}
const HHL={go:['okay! this way','oh! your hand is so warm','hold on tight. i drift','best way to go anywhere'],
 way:['i usually do this street by myself','you walk, i float. it evens out','if you swing it a little… yes. like that','i know a shortcut. it isn\'t shorter','look, our shadow has three legs','everybody is looking at us. good','my hand doesn\'t get cold. it just is cold. sorry','i always thought people did this so nobody blows away','left foot, right foot. i\'m only guessing','we could go slower. i\'d like slower','one, two, three… whee. you have to say it too','don\'t let go at the crossing. that\'s the rule'],
 rain:['there\'s room for two under here','i like the sound it makes on the top','it\'s raining everywhere except on us','you\'re getting your shoulder wet for me. i saw that'],
 snow:['listen. nothing. that\'s what snow sounds like','you make two footprints. i make none. let\'s share yours','there\'s room for two under here','one landed on my face and stayed. i don\'t melt things'],
 night:['i can be the lamp, you be the feet','the windows are all warm. can you see somebody\'s soup?','it\'s darker than it was. good thing we\'re two'],
 wait:['come on, slow feet!','i\'m waiting! it\'s okay. take your time','i\'ll be right here. see? here'],
 end:['we\'re here! that was a good walk','here it is. thank you for walking me','oh, already? i\'d have gone around the block'],
 rest:['okay. i need both hands for this part','my hand is going back to work now. it had a nice time'],
 drop:['oh. okay! i\'m still right here','go on, look around. i\'m not far','i\'ll keep it out, in case'],
 bye:['okay! see you there, maybe','that\'s all right. next time!','i\'ll tell you all about it']};
function hhTake(){if(HH.on||!hhCan())return false;HH.on=1;HH.t=0;HH.inv=null;HH.tg=0;HH.h=G.yaw;HH.tr.length=0;HH.talk=5;HH.rest=0;HH.act=G.act;HH.m0=HH.m;HH.x0=G.x;HH.z0=G.z;
  const lx=(YOU.x-G.x)*Math.cos(G.yaw)-(YOU.z-G.z)*Math.sin(G.yaw);HH.side=lx>=0?1:-1;if(G.biking)parkBike();G.route=null;HH.sq=1;moV.sv-=1.6;B29V.bl=Math.max(B29V.bl,1);emote(mocha,'heart',1.8);youExpr('happy',3);try{sfx('plip',{x:G.x,z:G.z,g:.4})}catch(e){}
  if(G.mode==='travel'){const y=S.hh&&S.hh.d&&dkey(Date.now())!==S.hh.d&&S.hh.p&&byId[S.hh.p]&&!HH.said;HH.said=1;y?say('last time we walked to '+hhPl(S.hh.p)+'. i remember',4):hhSay(HHL.go)}else say(pick(['okay. one more minute here, then we go','oh! hi, hand','let me just finish this. don\'t let go']),3.5);
  hhCam(1);return true}
function hhDrop(why){if(!HH.on)return;HH.on=0;HH.lt=T;hhCam(0);const h=hhS();if(HH.m>12){h.n++;h.m=Math.round(h.m+HH.m);h.d=dkey(Date.now());h.p=(HH.act&&HH.act.p)||'';bondAdd('you',Math.min(6,2+HH.m/60),'walk');
    const pl=why==='end'&&HH.act&&HH.act.p?' to '+hhPl(HH.act.p):'';addEntry('Walk',pick([`Walked${pl} hand in hand with ${hhName()}. ${HH.uw>.2?'It rained on everyone but us.':'We didn\'t hurry.'}`,`${hhName()} held my hand${pl?' all the way'+pl:' for a while'}. I floated lower than usual so it would be easy to reach.`,`Went for a walk with ${hhName()}${pl}. My hand is still warm. Well. Room temperature.`]),HH.act&&HH.act.p&&byId[HH.act.p]?byId[HH.act.p].name:'')}
  HH.m=0;if(why==='you'){hhSay(HHL.drop,2.8);HH.tg=20}else if(why==='end'){}else if(why==='rest')hhSay(HHL.rest)}
// ---- how fast he goes: at your side when you hold hands, a pause and a look back when you fell behind, his own quick pace when he is alone
function hhPace(dt,x0,z0){const d=hhD(),tv=G.mode==='travel'&&!G.lift&&!G.lh&&!G.ride&&!G.biking;let k=1;
  // he sets off and you are right there: he holds out a hand and waits a moment
  if(tv&&G.act&&G.act.p&&HH.act!==G.act){HH.act=G.act;const far=G.target?Math.hypot(G.target.x-G.x,G.target.z-G.z):0;if(!HH.on&&hhCan()&&d<7&&far>14&&T-HH.ask>40&&S.needs.energy>12){HH.ask=T;HH.inv={t:0,dur:7,p:G.act.p};HH.tg=0;moV.sv+=1.4;say((G.act.p==='home'?'i\'m going home':'i\'m off to '+hhPl(G.act.p))+'. come with me?',6.5);emote(mocha,'note',1.6)}else if(HH.on&&T-HH.t0>5)0}
  if(HH.inv){const I=HH.inv;I.t+=dt;if(!hhCan()||!tv)HH.inv=null;else if(I.t>I.dur||d>9){HH.inv=null;hhSay(HHL.bye,3);try{moV.b='wave';moV.bt=0;moV.bd=moBD.wave;moV.bs=1}catch(e){}}else k=0}
  else if(tv&&HH.on){k=HH.bye?0:(4.3+.5*Math.sin(T*.3))/8/(1+level()*.02);if(d>1.7)k*=clamp(1-(d-1.7)/1.4,0,1);if(HH.t<.9)k*=HH.t/.9;/* the friend cannot follow (a fence, a crowd, a door): he waits 7 s, then goes on */if(k<.08&&!HH.bye&&HH.t>1&&!PU.on){if((HH.wt=(HH.wt||0)+dt)>7){HH.wt=0;k=1;hhDrop('far');hhSay(HHL.bye,3)}}else HH.wt=0}
  else if(tv&&HH.tg>0){HH.tg-=dt;if(d>30||!hhCan())HH.tg=0;else if(d<12&&d>4.5){k=clamp(1-(d-4.5)/3,0,1);if(k<.1&&(HH.wait+=dt)>14){HH.wait=0;HH.tg=0;hhSay(HHL.bye,3)}else if(HH.wait>1&&HH.wait-dt<=1)hhSay(HHL.wait,3)}else if(d<=4.5){k=.62;HH.wait=0;HH.tg=Math.max(HH.tg,12)}}
  HH.k=k;if(k<1&&tv){const mx=(G.x-x0)*(1-k),mz=(G.z-z0)*(1-k);G.x-=mx;G.z-=mz;mocha.position.x-=mx;mocha.position.z-=mz;shadowBlob.position.x=G.x;shadowBlob.position.z=G.z;TWD.t=Math.max(0,TWD.t-dt*(1-k));G.trT=Math.max(0,(G.trT||0)-dt*(1-k));if(k<.05)G.vx=G.vz=0}
  // he looks at you: while he asks, while he waits, and a glance now and then on the way
  let want=0;if((HH.inv||HH.tg>0&&k<.15)&&d<16)want=2;else if(HH.on&&HH.bye)want=2;else if(HH.on&&G.mode==='travel'){const c=HH.t%7;want=c>4.6&&c<6.2||G.talk>0?.95:0}else if(HH.on)want=.6;
  if(want){const y=Math.atan2(YOU.x-G.x,YOU.z-G.z)-G.yaw;let a=Math.atan2(Math.sin(y),Math.cos(y));a=clamp(a,-want,want);HH.lk=(HH.lk||0)+(a-(HH.lk||0))*Math.min(1,dt*5)}else HH.lk=(HH.lk||0)*Math.max(0,1-dt*5);
  if(Math.abs(HH.lk)>.002)mocha.rotation.y+=HH.lk;
  if(HH.on)hhStep(dt,Math.hypot(G.x-x0,G.z-z0))}
{const f=updateMocha;updateMocha=function(dt,t){const x=G.x,z=G.z,r=f.apply(this,arguments);try{hhPace(dt,x,z)}catch(e){hhErr(e,'pace')}return r}}
{const f=planRide;planRide=function(act,w){if(HH.on||HH.inv){G.route=null;if(G.biking)parkBike();return}return f.apply(this,arguments)}}
// ---- the walk itself: metres, talk, arriving
function hhStep(dt,mv){HH.t+=dt;HH.m+=mv;musingT=Math.max(musingT,8);if(!hhCan()||hhD()>6){hhDrop('far');return}
  if(HH.bye){if((HH.bye-=dt)<=0){HH.bye=0;hhDrop('end')}return}
  if(G.mode==='travel'&&G.act&&G.act.p&&!placeOf(YOU.x,YOU.z)&&HH.m>10){const p=byId[G.act.p];if(p&&(p.interior||p.kind==='home'||p.solid)&&p.dx!=null&&Math.hypot(p.dx-G.x,p.dz-G.z)<2.6){HH.bye=3.4;hhSay(HHL.end,3.4);emote(mocha,'heart',2);moV.sv-=1.8;youExpr('happy',4);return}}
  if(G.mode==='travel'){HH.rest=0;if((HH.talk-=dt)<=0&&bubbleT<=0){HH.talk=rand(8,13);const o=Math.random();let s='';if(o<.4)s=hhHere();if(s)say(s,Math.max(3.4,2+s.length*.055));else hhSay(HH.uw>.5&&o<.75?(WEATHER.kind==='snow'?HHL.snow:HHL.rain):nightAmt>.5&&o<.75?HHL.night:HHL.way)}}
  else{HH.rest+=dt;if(G.mode==='activity'&&HH.m>12&&HH.rest>1.1&&!HH.fin){HH.fin=1;hhSay(HHL.end,4);emote(mocha,'heart',2);moV.sv-=1.4;youExpr('happy',3)}if(HH.rest>(G.mode==='activity'?7:14)){const e=HH.fin;HH.fin=0;hhDrop(e?'end':'rest')}}
  if(G.mode==='travel')HH.fin=0}
// ---- the walker comes along by himself: at his side where there is room, in his footsteps where there is not (doors, between tables)
function hhFollow(dt){const T_=HH.tr,n=T_.length;if(!n||Math.hypot(T_[n-1][0]-G.x,T_[n-1][1]-G.z)>.35){T_.push([G.x,G.z]);if(n>60)T_.shift()}
  const sp=Math.hypot(G.vx,G.vz),mv=G.mode==='travel'&&HH.k>.05;if(mv&&sp>1){const a=Math.atan2(G.vx,G.vz);HH.h+=Math.atan2(Math.sin(a-HH.h),Math.cos(a-HH.h))*Math.min(1,dt*2.4)}
  const c=Math.cos(HH.h),s=Math.sin(HH.h),P=q=>[G.x+c*q*HH.off+s*.05,G.z-s*q*HH.off+c*.05],ok=q=>{const p=P(q);return youFree(p[0],p[1])&&youFree(p[0]+s*.9,p[1]+c*.9)&&placeOf(p[0],p[1])===placeOf(G.x,G.z)};
  let tx,tz,by=0;if(ok(HH.side)){[tx,tz]=P(HH.side);HH.bl=0}else if((HH.bl=(HH.bl||0)+dt)>.5&&ok(-HH.side)&&!mv){HH.side*=-1;[tx,tz]=P(HH.side)}else{by=1;while(T_.length>1&&Math.hypot(T_[0][0]-YOU.x,T_[0][1]-YOU.z)<.45)T_.shift();let q=T_[0];if(Math.hypot(G.x-YOU.x,G.z-YOU.z)<1.15)q=[YOU.x,YOU.z];tx=q[0];tz=q[1]}
  if(!by&&Math.hypot(tx-YOU.x,tz-YOU.z)<.8)T_.splice(0,Math.max(0,T_.length-4));
  const dx=tx-YOU.x,dz=tz-YOU.z,d=Math.hypot(dx,dz);if(d>.07){flGo(dx/d,dz/d,Math.min(8.5,d*(mv?5.5:3.2)+(mv?1.2:0)),dt,1);if(d<.75&&mv){YOU.yaw+=Math.atan2(Math.sin(HH.h-YOU.yaw),Math.cos(HH.h-YOU.yaw))*Math.min(1,dt*9)}}
  else{YOU.moving=0;F2W.vx=F2W.vz=0;F2W.sp=0;const a=mv?HH.h:Math.atan2(G.x-YOU.x,G.z-YOU.z)-HH.side*.0-Math.sign(1)*0,tg=mv?a:a+HH.side*.75;YOU.yaw+=Math.atan2(Math.sin(tg-YOU.yaw),Math.cos(tg-YOU.yaw))*Math.min(1,dt*3)}}
{const f=flEase;flEase=function(sat,dt){if(HH.on&&!sat&&dt>0&&!IN.lock)try{hhFollow(dt);return}catch(e){hhErr(e,'follow')}return f.apply(this,arguments)}}
{const f=updateYou;updateYou=function(dt,t){if(HH.on&&(Math.hypot(JOY.x,JOY.y)>.18||['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].some(k=>KEYS_DOWN[k])||TG.on))hhDrop('you');return f.apply(this,arguments)}}
// ---- the hands meet. The point between them is worked out first; his arm (the kit's own door for that: P.vb) and Mocha's both go there
function hhVb(q,i,x,z){if(HH.w>.02&&i===HH.arm){const s=i?1:-1,B=q.B,v=HH.T,up=HH.uw;return{T:[v.x,v.y,v.z],p:[s*.55,-.8,-.5+.2*up],f:up>.5?[-s*.2,.25,.95]:[s*.72,-.42,.28],n:up>.5?[-s*.9,.05,-.4]:[-s*.35,-.4,-.85]}}return HH.vb0?HH.vb0(q,i,x,z):null}
function hhHook(){const q=visitor.userData.wk;if(!q||!q.P||!q.L)return null;if(q.P.vb!==hhVb){HH.vb0=q.P.vb||null;q.P.vb=hhVb}if(!q.L.hh){const a=q.L.after;q.L.hh=1;q.L.after=function(u,dt,t){if(a)a(u,dt,t);if(HH.w>.02&&u===visitor.userData)u.arms[HH.arm].rotation.x+=.03}}return q}
function hhMeet(dt){const d=hhD(),inv=HH.inv&&HH.inv.t>.35?1:0,want=HH.on&&d<1.75&&visitor.visible&&mocha.visible?1:0;HH.w=clamp(HH.w+(want?dt*4:-dt*5),0,1);HH.iw=clamp((HH.iw||0)+(inv||HH.tg>0&&HH.k<.1?dt*3:-dt*4),0,1);
  const wet=(WEATHER.kind==='rain'||WEATHER.kind==='drizzle'||WEATHER.kind==='snow')&&!placeOf(YOU.x,YOU.z)&&!v21Covered(YOU.x,YOU.z)&&HH.w>.5;HH.uw=clamp(HH.uw+(wet?dt*2.2:-dt*3),0,1);
  if(HH.w<=0)return;const dx=mocha.position.x-YOU.x,dz=mocha.position.z-YOU.z,l=Math.hypot(dx,dz)||1,lx=dx*Math.cos(YOU.yaw)-dz*Math.sin(YOU.yaw);if(HH.w<.3||!want)0;HH.arm=lx>=0?1:0;hhHook();
  const f=navFloor(YOU.x,YOU.z),e=HH.w*HH.w*(3-2*HH.w),u=HH.uw*HH.uw*(3-2*HH.uw),mv=YOU.moving>.1?1:0;HH.sw+=((mv?1:0)-HH.sw)*Math.min(1,dt*4);const sg=Math.sin(F2W.t*5)*.075*HH.sw*(1-u),fx=Math.sin(YOU.yaw),fz=Math.cos(YOU.yaw);
  const r=.47,y=f+.74+.36*u+Math.abs(sg)*.35+.012*Math.sin(T*2),fo=.05+.16*u+sg;HH.H.set(YOU.x+dx/l*r+fx*fo,y,YOU.z+dz/l*r+fz*fo);
  // in his own frame, a hand's length short of the point
  const vs=visitor.scale.x||1,X=HH.H.x-YOU.x,Z=HH.H.z-YOU.z,c=Math.cos(YOU.yaw),s=Math.sin(YOU.yaw);HH.T.set((X*c-Z*s)/vs,(y-visitor.position.y)/vs+.02,(X*s+Z*c)/vs);const k=HH.arm?1:-1;HH.T.x-=k*.05}
{const f=b18Frame;b18Frame=function(dt,t){try{hhMeet(dt)}catch(e){hhErr(e,'meet')}return f.apply(this,arguments)}}
// after everybody is posed: Mocha's hand goes to the same point (or out to you, while he asks); the umbrella stands on it
function hhLate(dt){const w=HH.w,iw=HH.iw||0;if(w>0||iw>0){mocha.updateMatrixWorld(true);const dx=YOU.x-mocha.position.x,dz=YOU.z-mocha.position.z,yw=mocha.rotation.y+body.rotation.y,lx=dx*Math.cos(yw)-dz*Math.sin(yw),i=lx>=0?1:0,a=arms[i];
    if(w>0){HH.V.copy(HH.H);body.worldToLocal(HH.V);const e=w*w*(3-2*w);a.position.lerp(HH.V,e*.94)}
    else{const e=iw*iw*(3-2*iw),l=Math.hypot(dx,dz)||1,q=.98+.05*Math.sin(T*5);HH.V.set(mocha.position.x+dx/l*q,mocha.position.y+.12+.06*Math.sin(T*5),mocha.position.z+dz/l*q);body.worldToLocal(HH.V);a.position.lerp(HH.V,e)}}
  if(HH.uw>0){let m=HH.um;if(!m){m=HH.um=new THREE.Mesh(WKIT.wkUmb('#c4473a'),CHIBI_MAT);m.castShadow=false;m.name='hh:umb';scene.add(m)}m.visible=true;const u=HH.uw*HH.uw*(3-2*HH.uw);m.scale.set(2.05*(.25+.75*u),1.75,2.05*(.25+.75*u));m.position.set(HH.H.x,HH.H.y+1.56*u+.25*(1-u),HH.H.z);m.rotation.set(.05*Math.sin(T*1.3),T*.0,.04*Math.sin(T*1.7)+(HH.arm?-.05:.05))}else if(HH.um)HH.um.visible=false}
{const f=b41Frame;b41Frame=function(dt,t){try{hhLate(dt)}catch(e){hhErr(e,'late')}return f.apply(this,arguments)}}
// ---- the picture: low, a little from the side, both of them in it; it drifts slowly round. Your finger may turn it
// how much of the wanted distance is free of walls at this angle (0..1)
function hhSee(y){const D=innerHeight>innerWidth?6.2:5.8,p=HH.cv;try{const a=flReach(p.x,p.y,p.z,p.x,p.y,p.z,y,.1,D);return Math.min(1,(isFinite(FL.bw)?FL.bw:a)/D)}catch(e){return 1}}
function hhCam(on){document.body.classList.toggle('hhon',!!on);if(!on){CAM.pop('hh');return}if(IN.on)return;const por=innerHeight>innerWidth;HH.cy=0;CAM.push('hh',{prio:1,target:()=>{const f=navFloor(YOU.x,YOU.z);HH.cv=HH.cv||new THREE.Vector3();return HH.cv.set((YOU.x+G.x)/2,f+1.12,(YOU.z+G.z)/2)},dist:por?6.2:5.8,pitch:.1,yaw:camS.yaw,ease:3,range:[3,16],lock:false})}
// 12 s of faces (they come towards you), 9 s of the way ahead, and round again; slow, never a cut. A finger on the picture has the say for 6 s
{const f=placeCam;placeCam=function(dt){let on=0;try{const e=CAM.cur;on=HH.on&&e&&e.owner==='hh'&&!IN.on;if(on&&G.mode==='travel'){HH.cy+=dt;if(performance.now()-(HH.look||-1e9)>6000){const c=HH.cy%21,back=c>12.5&&c<19.5;let y=HH.h+(back?Math.PI:0)+HH.side*(back?-.5:.52)*(1+.15*Math.sin(HH.cy*.4));if(HH.cv){if((HH.ct=(HH.ct||0)-dt)<=0){HH.ct=.4;HH.ya=0;if(hhSee(y)<.93){let b=null,bs=-1;for(const q of [.35,-.35,.7,-.7,1.1,-1.1,1.6,-1.6,2.4,-2.4,3.1]){const r=hhSee(y+q)-Math.abs(q)*.07;if(r>bs){bs=r;b=q}}HH.ya=b||0}}y+=HH.ya||0}HH.yv=(HH.yv||0);const d=Math.atan2(Math.sin(y-camS.yaw),Math.cos(y-camS.yaw)),v=clamp(d*1.6,-1.15,1.15);HH.yv+=(v-HH.yv)*Math.min(1,dt*2.2);camS.yaw+=HH.yv*dt}if(HH.cv){const D=innerHeight>innerWidth?6.2:5.8,r=D*hhSee(camS.yaw);e.dist+=(Math.max(3.6,r)-e.dist)*Math.min(1,dt*(r<e.dist?12:1.5));if(r<camS.dist-.2)camS.dist+=(Math.max(3.6,r)-camS.dist)*Math.min(1,dt*10)}}else if(HH.on&&!e&&!IN.on&&HH.t>2)hhCam(1);if(HH.on&&IN.on&&e&&e.owner==='hh')hhCam(0)}catch(e){hhErr(e,'cam')}
  const r=f.apply(this,arguments);if(on&&HH.cv){const k=Math.min(1,dt*7);camS.tx+=(HH.cv.x-camS.tx)*k;camS.tz+=(HH.cv.z-camS.tz)*k}return r}}
{const st=document.createElement('style');st.textContent='body.hhon #near{opacity:0!important;pointer-events:none!important}body.hhon #zoom,body.hhon .stick,body.hhon #joy{opacity:.0!important;transition:opacity .8s}';document.head.appendChild(st);addEventListener('pointermove',e=>{if(HH.on&&e.pressure>0)HH.look=performance.now()},{passive:true})}
{const f=flPrompt;flPrompt=function(){if(HH.inv&&hhCan()){F2Q.man='v21';F2Q.manT=performance.now()+400}return f.apply(this,arguments)}}
V21.act.push({id:'hh',near:(x,z)=>{if(!hhCan()||HH.on)return 0;const d=hhD();return d<(HH.inv?6.5:2.6)?.1:0},label:()=>HH.inv?'🤝 Take his hand':G.mode==='travel'?'🤝 Walk with him':'🤝 Take his hand',run:()=>hhTake()});
// his beanie sat so low that from the front the brim covered his eyes: a hand higher, and a touch smaller
{const f=applyOutfit;const hat=()=>{for(const id in worn){const it=S.owned.find(o=>o.id===id),o=worn[id];if(it&&it.item==='beanie'&&o&&!o.userData.hh1){o.userData.hh1=1;o.position.y+=.2;o.position.z-=.05;o.rotation.x-=.16;o.scale.multiplyScalar(.93)}}};applyOutfit=function(){const r=f.apply(this,arguments);try{hat()}catch(e){hhErr(e,'hat')}return r};try{hat()}catch(e){hhErr(e,'hat')}}
// while they walk he does not read out old notes, think aloud or say "oop"
{const f=v2Threads;v2Threads=function(){return HH.on?[]:f.apply(this,arguments)}}
{const f=f1Tell;f1Tell=function(){return HH.on?'':f.apply(this,arguments)}}
{const f=say;say=function(t,d,k){if((HH.on||HH.uw>0)&&(k||/^(oop!|oh! hi|hi!!)/.test(String(t))))return;return f.apply(this,arguments)}}
Object.assign(window.__mocha,{hh:()=>({on:HH.on,w:HH.w,m:+HH.m.toFixed(1),inv:!!HH.inv,k:HH.k,tg:HH.tg,uw:HH.uw,arm:HH.arm,side:HH.side,err:HH.err,d:+hhD().toFixed(2),s:S.hh})});
// ==== V22 MOCHA A END ====
