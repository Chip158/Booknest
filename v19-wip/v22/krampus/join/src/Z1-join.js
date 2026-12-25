// ==== KRAMPUS JOIN ==== small things that need both blocks
// while his large bubble is up in a scene without a cinema picture (ride, round, coal, rings), Mocha's bubble waits
{const p0=popBub;popBub=function(){if(!(KR.on&&KL.sub&&KL.sub.classList.contains('on'))||!(bubbleT>0))return p0.apply(this,arguments);const t=bubbleT;bubbleT=0;try{return p0.apply(this,arguments)}finally{if(!bubbleT)bubbleT=t}}}
// he gave you the lump: s seconds later his left paw is empty, until nobody can see him (or two minutes are over)
KR.gave=s=>{setTimeout(()=>{const B=krB();if(B&&B.hold){B.hold('birch');KR.gv=Date.now()+12e4}},(s||0)*1e3)};
LIFE.every(()=>{if(KR.gv&&(Date.now()>KR.gv||!KR.on&&!krSeen())){KR.gv=0;const B=krB();if(B&&B.hold)B.hold(null)}},2000);
// he is big: the button "Talk to Krampus" is there from four metres on, when you look at him and nobody else and no door is near
{const t0=talkScan;talkScan=function(){const r=t0.apply(this,arguments);if(r||camS.mode!=='walk'||TK.open||YOU.seat||KR.on||!KR.o||!tkVis(KRC))return r;const p=KR.pos(),d=KR.dist();if(d<4.5&&!p.walk&&((p.x-YOU.x)*Math.sin(YOU.yaw)+(p.z-YOU.z)*Math.cos(YOU.yaw))/d>.45&&!DOORS.some(q=>Math.hypot(q.wx-YOU.x,q.wz-YOU.z)<3.2))TK.near={id:'krampus',name:'Krampus'};return TK.near}}
// lurking on the square: now and then he looks round a lamppost that is not there
LIFE.every(()=>{try{const p=KR.pos();if(!p||p.hide||p.walk||p.in||p.verb!=='krlurk'||KR.ps||KR.held()||KR.busy()||kBub&&kBub.t>0)return;const d=KR.dist();if(d>4.5&&d<18&&krSeen()&&Math.random()<.4)KR.pose('peek',5.5,{side:Math.random()<.5?1:-1})}catch(e){krE(e,'lurk')}},11000);
// "look at that chimney": he points at it
KR.pointAt=(x,z,s)=>{const p=KR.pos();if(!p||KR.on||TK.open)return;const a=ctlN(Math.atan2(x-p.x,z-p.z)-p.ry);KR.pose('point',s||3,{side:a>0?1:-1,up:.6})};
// a menu that opens during a ride lies over his bubble, not under it
{const st=document.createElement('style');st.textContent='body.panelOpen #krsub,body.msgOpen #krsub{visibility:hidden}';document.head.appendChild(st)}
