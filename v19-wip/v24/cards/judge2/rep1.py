import sys
C='/tmp/claude-0/s/506499491324/scratchpad/v24/cards/'
def rep(f,L):
    s=open(C+f,encoding='utf8').read()
    for a,b in L:
        n=s.count(a)
        if n!=1: raise SystemExit('%s: %d times: %s'%(f,n,a[:110]))
        s=s.replace(a,b)
    open(C+f,'w',encoding='utf8').write(s);print('ok',f,len(L))
rep('happen/src/4b-stage.js',[
 ("const find=(w,o)=>{const P=X_(),c=camera.position,y0=Math.atan2(YOU.x-c.x,YOU.z-c.z);","const find=(w,o)=>{const P=X_(),c=camera.position,/* (judge2) he walks: then it lies where he is going, not where he comes from */y0=YOU.moving>.12?YOU.yaw:Math.atan2(YOU.x-c.x,YOU.z-c.z);"),
 ("h.mvd&&hy(YOU.x-Z.x,YOU.z-Z.z)>11.5){drop();return}","h.mvd&&hy(YOU.x-Z.x,YOU.z-Z.z)>Math.max(11.5,/* (judge2) it began nine steps away: three more are no walking away */h.d0+5)){drop();return}"),
 ("const q=h.sh;if(!q)return;const mv=","const q=h.sh;if(!q)return;if(h.d0==null)h.d0=hy(YOU.x-Z.x,YOU.z-Z.z);const mv="),
])
rep('door/2-when.js',[
 ("if(e.snow&&!SEASON.snowy)return 0;if(e.id==='boat')","if(e.snow&&!SEASON.snowy)return 0;/* (judge2) two giant snowballs in one evening are one joke told twice: on the day of the first fights the ball waits, and the guest sheet has its turn */if(e.id==='ball'&&!wish&&last('fight')===day())return 0;if(e.id==='boat')"),
 ("if(A.age<A.nx+(baby()?55:0))return;","if(A.age<A.nx+(baby()?55:0))return;/* (judge2) nothing small begins behind the back of somebody who is walking away: it waits until he stands, a quarter of a minute at most */if((STICK.id!==null||YOU.moving>.12)&&(A.sw=(A.sw||0)+dt)<15)return;A.sw=0;"),
 ("if(e&&e.hush)H.hush(e.hush);note(ok?'was there'","if(e&&e.hush)H.hush(e.hush);/* (judge2) he sits here for a while: after the next big one there is again something open */if(ok&&!more&&H.nBig>1)A.ed=A.et=A.en=A.ew=0;note(ok?'was there'"),
])
G=[("a.on=1;a.t=0;a.near=0;a.l2=a.l3=0;","a.on=1;a.t=0;a.near=0;a.fr=0;a.l2=a.l3=0;/* (judge2) the lens turns to him: he said it outside the picture */{const H=window.HAP,q=Math.atan2(YOU.x-G.x,YOU.z-G.z);if(H&&H.au&&STICK.id===null)H.au.lk={h:q+.32,t:3.2}}"),
 ("||IN.on||d>13||a.t>(a.near>3?55:75)","||IN.on||/* (judge2) he walks on: Mocha comes after him with it */(a.fr=d>9?(a.fr||0)+dt:0)>16||d>30||a.t>(a.near>3?55:75)"),
 ("arms.forEach((q,i)=>{const s=i?1:-1;q.position.set(s*.44,.02,.74)});if(d<5)a.near+=dt;","arms.forEach((q,i)=>{const s=i?1:-1;q.position.set(s*.44,.02,.74)});if(d<5)a.near+=dt;if(d>7&&window.HAP&&window.HAP.fetch)window.HAP.fetch();"),
 ("can:()=>{if(a.no)return 0;","can:()=>{if(a.no)return 0;if(YOU.moving>.12&&(a.mw=(a.mw||0)+1)<30)return 0;"),
 ("V21.tick.push(dt=>{if((ask.on||T<(F.stT9||0))&&","V21.tick.push(dt=>{if((ask.on&&Math.hypot(G.x-YOU.x,G.z-YOU.z)<7||T<(F.stT9||0))&&"),
 ("if(!ask.on&&T>=(F.stT9||0))return r;","if((!ask.on||Math.hypot(G.x-YOU.x,G.z-YOU.z)>=7)&&T>=(F.stT9||0))return r;"),
]
rep('ghost/w/6-day.js',G);rep('ghost/6-day.js',G)
rep('mind/mind.js',[
 ("&&(S.hh&&S.hh.n>0||window.HAP&&window.HAP.nBig>0||pn()-M.w0>3e5))wakeAsk();","&&(S.hh&&S.hh.n>0||window.HAP&&window.HAP.nBig>0||pn()-M.w0>3e5)&&spot_(dt))wakeAsk();"),
 ("const wakeAsk=()=>{","/* (judge2) he stood in a wooden fence while he said the most important thing of the evening: first two steps to where nothing sticks in him (nine seconds at most) */const spot_=dt=>{if(!COL.hit(G.x,G.z,.55)||(M.sw=(M.sw||0)+dt)>9)return 1;if(!M.sq){let b=null,bs=99;for(let i=0;i<18;i++)for(const r of [2,2.4,2.9]){const a=i*Math.PI/9,x=YOU.x+Math.sin(a)*r,z=YOU.z+Math.cos(a)*r;if(!walkable(x,z)||COL.hit(x,z,.62)||hhIn(x,z)!==hhMe())continue;let c=hy(x-G.x,z-G.z);for(const f of [.35,.65])if(COL.hit(YOU.x+(x-YOU.x)*f,YOU.z+(z-YOU.z)*f,.25))c+=3;if(c<bs){bs=c;b=[x,z]}}if(!b)return 1;M.sq=b}const dx=M.sq[0]-G.x,dz=M.sq[1]-G.z,d=hy(dx,dz)||1,s=Math.min(d,2.4*Math.min(.1,dt||0));G.x+=dx/d*s;G.z+=dz/d*s;if(d<.12)M.sq=null;return 0};\nconst wakeAsk=()=>{"),
])
rep('play/4-fight.js',[("/poof|white/.test(s)||s==='heap'&&F.fT<1.6)F.sid=STICK.id;","/poof|white/.test(s)||s==='heap'&&F.fT<4.2/* (judge2) 1.6 was too short: he was out before anybody had laughed */)F.sid=STICK.id;")])
