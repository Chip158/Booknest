// ==== s6-krampus-act: how he acts. Poses by name (KRPOSE), things in his hands (birch, lump, book, pencil, pan), points on his body, rings on his horns, somebody in his basket. Everything hangs on g.userData.kr, see API.md. Prefix kr ====
// Own joints (xj of FOLKB.krampus, in this order): 0 1 light of the eyes, 2 3 tongue, 4 5 6 bells, 7 basket, 8 9 lids, 10 the heap of coal in the basket, 11 12 the two halves of the List, 13 a loose page, 14 pencil, 15 pan, 16 Christmas sock
const KRJ={tong:2,bell:4,bask:7,heap:10,bookR:11,bookL:12,page:13,pen:14,pan:15,sock:16};
const krQ=()=>new THREE.Quaternion(),krE=new THREE.Euler(),krQ1=krQ(),krQ2=krQ(),krQ3=krQ(),krV1=new THREE.Vector3(),krV2=new THREE.Vector3(),krM1=new THREE.Matrix4(),krUp=new THREE.Vector3(0,1,0);
// what a pose writes. ch hd = turn of chest and head, pv = shift of the whole body, pr = its lean, A = [right hand, left hand] as {at,f,n,p} (own side positive x) or null, F = [right foot, left foot] as [x, z, turn, pitch, lift] or null, tip = tiptoe,
// face = [eyes, mouth], tg = tongue [x turn, z turn, tip x, tip z], bl = how much the bells shake, er = ears up (+) or down, bk = the List {p, r, open, page}, br = where the twigs point (birch), hold = things that show
const krO=()=>({ch:[0,0,0],hd:[0,0,0],pv:[0,0,0],pr:[0,0,0],A:[null,null],F:null,tip:0,face:null,tg:[0,0,0,0],bl:0,er:0,bk:null,br:null,hold:null,sw:1});
const krBk=(o,y,z,rx,open,page)=>{o.bk={p:[0,y,z],r:[rx,0,0],open,page}};
const krM=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
// a = seconds since the pose began, t = clock, P = the options given with the pose. go:1 = may walk while he does it
const KRPOSE={
 // both arms up, on his toes, tongue out. .3 s crouch, then up; he holds it as long as nobody says anything
 boo:{go:1,f(o,a,t,P,go){const c=go?0:wkSm(0,.2,a)*(1-wkSm(.26,.42,a)),u=go?1:wkSm(.24,.44,a),q=u*Math.sin(t*31)*.02*(1-wkSm(.8,1.8,a)),y=wL(.95,2.06,u)+q;o.pv[1]=-.12*c+.02*u;o.pr[0]=.1*c+(go?.06:.03*u);o.ch=[.26*c-.05*u,Math.sin(t*1.7)*.05*u,q];o.hd=[.24*c-.1*u,0,Math.sin(t*2.3)*.05*u];o.tip=.05*u*(1-wkSm(1.2,2,a)*.6);
   o.A=[-1,1].map(s=>({at:[wL(.55,1.05,u)+Math.sin(t*3.1+s)*.015,y+Math.sin(t*2.6+s*.8)*.02,wL(.72,.5,u)],f:[.12+.1*u,wL(.1,.96,u),wL(.9,.28,u)],n:[-.15,wL(-.6,.1,u),1],p:[1,-.55,-.15]}));o.face=['open','laugh'];o.tg=[-.42*u,.1*Math.sin(t*8)*u,-.15*u,.18*Math.sin(t*8-1)*u];o.bl=u*(1-.85*wkSm(.9,2.2,a));o.er=.32*u;o.hold='none'}},
 // arms come down, he does not know where to look; two paws that hold each other, one foot draws on the floor
 shy:{f(o,a,t,P){const d=P.from==='boo'?wkSm(.05,1.25,a):1,l=Math.max(0,Math.sin(t*.9)),pk=wkSm(.75,.95,l),s=P.side||1,fi=Math.sin(t*3.3)*.012;o.ch=[.12*d,.1*s*d,0];o.hd=[wL(-.08,.26,d)*(1-.75*pk),.5*s*d*(1-pk),.12*s*d];o.pv[1]=-.015*d;
   o.A=[-1,1].map(e=>({at:krM([1.05,2.06,.5],[.075,.9+fi*e,.88+.03*e],d),f:krM([.22,.96,.28],[-.75,-.25,.55],d),n:krM([-.15,.1,1],[-.3,.35,-1],d),p:[1,-.35-.2*d,-.35]}));if(d>.99)o.F=[[-.21,-.03,-.1,0,0],[.25,.09,-.35+.4*Math.sin(t*1.9),.16,.012]];o.face=[pk>.3?'open':s>0?'left':'right','smile'];o.tg=[.1,-.12*s*d,0,-.1*s*d];o.er=-.22*d;o.hold='none'}},
 // reading THE LIST. Every seven seconds one finger is licked and a page turned. opt up:1 = he looks at you over the book, turn:0 = no turning
 list:{sit:1,f(o,a,t,P){const T=P.turn===0?0:a%7,lk=wkSm(3.7,4.15,T)*(1-wkSm(4.75,5.1,T)),tn=wkSm(5.05,5.3,T)*(1-wkSm(5.95,6.3,T)),pg=wkSm(5.3,5.9,T),up=P.up?1:wkSm(1.6,1.9,T)*(1-wkSm(2.7,3.1,T)),rd=(1-up)*(1-lk)*Math.sin(t*1.7)*.09;
   krBk(o,1.17,1.0,-.92,1,T>5.2&&T<6?pg:0);o.ch=[.07,0,0];o.hd=[wL(.3,.02,up)-.12*lk,rd,.05];const x=wL(-1,1,pg);
   o.A=[{at:lk>0||tn>0?krM(krM([.33,1.02,1.0],[.05,1.52,1.02],lk),[-.3*x,1.3+.24*Math.sin(pg*3.1416),1.02],tn):[.33,1.02,1.0],f:krM(krM([-.35,.35,.85],[-.5,.75,-.25],lk),[-.1,.2,.95],tn),n:krM(krM([-.35,.85,-.35],[-.15,.1,-1],lk),[-.2,-.9,-.2],tn),p:[1,-.6,-.2]},{at:[.33,1.02,1.0],f:[-.35,.35,.85],n:[-.35,.85,-.35],p:[1,-.7,-.2]}];
   o.face=[lk>.5?'half':'open',lk>.4?'laugh':'smile'];o.tg=[wL(-.3,-.3,lk),wL(1.3,.3,lk),0,wL(.6,.2,lk)];o.hold='book'}},
 // the book snaps shut: he looks up. (0.15 s; then he keeps it closed against his chest)
 snap:{f(o,a,t,P){const k=wkSm(0,.15,a),h=wkSm(.35,.75,a),j=wkSm(.13,.17,a)*(1-wkSm(.2,.5,a));o.bk={p:krM([0,1.17,1.0],[-.17,1.12,.94],h),r:krM([-.92,0,0],[-1.42,0,-1.5708],h),open:1-k,page:0};o.ch=[.05-.05*k,0,0];o.hd=[wL(.3,-.04,wkSm(.1,.35,a)),0,.04];o.pv[1]=-.03*j;
   o.A=[-1,1].map(s=>({at:krM(krM([.33,1.02,1.0],[.1,1.12,1.06],k),s<0?[.26,1.04,1.02]:[.2,.94,1.02],h),f:krM([-.35,.35,.85],[-.75,.35,.45],h),n:krM([-.75,.55,-.35],[-.35,.1,-1],h),p:[1,-.5,-.25]}));o.face=['open','smile'];o.tg=[0,.75-.1*h,0,.35];o.er=.2*j+.1;o.bl=.5*j;o.hold='book'}},
 // he hugs the closed book and looks at a lamp ("that page is private")
 private:{f(o,a,t,P){const s=P.side||1;o.bk={p:[-.17,1.13,.88],r:[-1.5,0,-1.5708],open:0,page:0};o.ch=[.1,.28*s,0];o.hd=[-.12+.03*Math.sin(t*.8),.62*s,.1*s];o.A=[{at:[.0,1.25,1.03],f:[-.95,.2,.05],n:[-.05,.05,-1],p:[1,-.45,-.1]},{at:[.02,.99,1.03],f:[-.95,.1,.05],n:[-.05,.05,-1],p:[1,-.6,-.1]}];o.face=[s>0?'left':'right','smile'];o.tg=[0,-.15*s,0,-.2*s];o.er=-.2;o.hold='book'}},
 // the List on his left arm, a pencil in the right paw, the tongue helps
 write:{sit:1,f(o,a,t,P){const w=wkSm(-.35,.1,Math.sin(t*.8)),q=(t*.55)%1;krBk(o,1.16,.98,-.62,1,0);o.ch=[.12,0,0];o.hd=[.34-.22*(1-w),-.06-.1*(q-.5)*w,-.1];o.A=[{at:[.05+.2*(1-q)+(w<.5?.06:0),1.3+.05*(1-w)+Math.sin(t*17)*.012*w,.97+Math.cos(t*13)*.014*w],f:[-.35,-.45,.75],n:[-.75,-.6,.0],p:[1,-.35,-.2]},{at:[.12,1.02,1.02],f:[-.75,.1,.6],n:[-.1,.98,-.1],p:[1,-.7,-.1]}];o.face=[w<.4?'open':'half','smile'];o.tg=[-.3,1.4+.06*Math.sin(t*6)*w,0,.7];o.hold='book pen'}},
 // down on one knee with the basket towards whoever wants to climb in (he turns his back: that is the game's r.y). 0.6 s
 kneel:{f(o,a,t,P){const k=P.k!=null?P.k:wkSm(0,.6,a),b=Math.sin(t*1.8)*.006;o.pv=[0,-.23*k+b*k,-.02*k];o.pr[0]=.11*k;o.ch=[.14*k,.1*k,0];o.hd=[-.1*k,.55*k*(P.look==null?1:P.look),.05*k];o.F=[[-.2,-.2*k,0,1.25*k,.09*k],[.25,.2*k,.12,0,0]];o.A=[{at:krM([.75,.62,.1],[.72,1.18,-.36],k),f:krM([0,-1,.15],[-.25,.3,-.9],k),n:krM([-1,0,0],[-.7,.3,.2],k),p:[1,-.2,-.7]},{at:krM([.75,.62,.1],[.4,.82,.86],k),f:krM([0,-1,.15],[-.2,-.35,.85],k),n:krM([-1,0,0],[-.05,-1,-.2],k),p:[1,-.1,-.3]}];o.face=['open','smile'];o.tg=[-.05,.2*k,0,.1];o.hold='none'}},
 // somebody sits in the basket: both paws on the straps, a little forward. Stands, walks (st.mv 1, st.pace 1..3) and runs (st.run 1, st.pace 4.4)
 carry:{go:1,f(o,a,t,P,go,ph,run){const w=go?1:0;o.pr[0]=.05+.03*w;o.ch=[.1+.04*w,0,0];o.hd=[-.12-.04*w,.1*Math.sin(t*.7)*(1-w),0];if(run){o.ch[2]=.05*Math.sin(ph);o.pv[1]=.035*Math.abs(Math.sin(ph))}o.A=[-1,1].map(s=>({at:[.4,1.27+.02*Math.sin(ph*2+s)*w,.66],f:[-.45,.8,.05],n:[-.15,.1,-1],p:[1,-.75,-.05]}));o.tg=run?[.1,1.3+.2*Math.sin(ph*2),.1,.3+.4*Math.sin(ph*2-1)]:[0,.12*Math.sin(t*1.3),0,0];o.bl=run?.9:w*.4;o.er=run?-.25+.25*Math.sin(ph*2):0;o.face=['open',run?'laugh':'smile'];o.hold='none'}},
 // rings the bell over his head and shouts, one paw beside the mouth. While he carries somebody, too
 shout:{go:1,f(o,a,t,P,go,ph,run){KRPOSE.carry.f(o,a,t,P,go,ph,run);const s=Math.sin(t*19);o.A=[{at:[.66+.07*s,2.12,.4],f:[.1+.25*s,.95,.1],n:[-.2,.1,1],p:[1,-.5,-.15]},{at:[.33,1.66,.98],f:[-.35,.85,.1],n:[-.7,0,-.5],p:[1,-.6,.1]}];o.hd[0]-=.12;o.face=['open','laugh'];o.bl=1;o.er=.2}},
 // running to frighten or for a train: arms up in the air while he runs (st.run 1, st.pace 4.4). Without the pose he runs with his arms swinging
 // a warm lump of coal in both paws, held away from the scarf. Walks with it
 coal:{go:1,f(o,a,t,P,go,ph){const b=go?.012*Math.sin(ph*2):0;o.ch=[.03,0,0];o.hd=[.16,0,.05];o.A=[{at:[.1,.96+b,.98],f:[-.55,.35,.75],n:[-.55,.8,.1],p:[1,-.6,-.2]},{at:[.02,.98+b,1.0],f:[-.4,.3,.85],n:[-.1,.98,-.1],p:[1,-.65,-.2]}];o.face=['open','smile'];o.tg=[.05,-.35,0,-.2];o.hold='lump'}},
 // holds the lump out to you
 give:{f(o,a,t,P){const k=wkSm(0,.5,a);o.pr[0]=.05*k;o.ch=[.12*k,-.14*k,0];o.hd=[.06*k,.12,.14*k];o.A=[{on:'hip'},{at:krM([.3,.95,.8],[.2,1.2,1.13],k),f:[-.1,.18,.97],n:[-.05,.98,-.15],p:[.9,-.75,-.2]}];o.face=['open','smile'];o.tg=[.05,-.5,0,-.35];o.hold='lump'}},
 // behind something thin: paws before his eyes, so nobody can see him
 hide:{f(o,a,t,P){const b=Math.sin(t*2.2)*.004;o.pv[1]=-.05+b;o.ch=[.1,0,0];o.hd=[.12,0,0];o.A=[-1,1].map(s=>({at:[.19,2.0+b*2,.86],f:[-.3,.94,-.1],n:[-.1,-.05,-1],p:[.75,-.9,.15]}));o.F=[[-.13,.02,-.15,0,0],[.13,.0,-.15,0,0]];o.face=['closed','smile'];o.tg=[.1,.06*Math.sin(t*3),0,0];o.er=-.3;o.hold='none'}},
 // leans out to one side and looks (opt side 1 = his left, -1 = his right), one paw on the post
 peek:{f(o,a,t,P){const s=P.side||1,k=P.k!=null?P.k:wkSm(0,.45,a)*(1-.75*wkSm(.82,.97,Math.sin(t*.8)));o.pr[2]=-.13*s*k;o.pv[0]=.1*s*k;o.ch=[.06,0,-.2*s*k];o.hd=[.02,.12*s,-.14*s*k];const post={at:[.02,1.35,.82],f:[-.2,.9,.1],n:[-.8,0,-.4],p:[.9,-.6,-.1]},free={at:[.36,1.0,.74],f:[-.4,.35,.8],n:[-.5,-.6,-.3],p:[1,-.5,-.3]};o.A=s>0?[post,free]:[free,post];o.F=[[-.2,.0,0,0,s>0?.07*k:0],[.2,0,0,0,s>0?0:.07*k]];o.face=['open','smile'];o.tg=[-.05,.3*s*k,0,.2*s];o.er=.12;o.hold='none'}},
 // the birch is a broom. Sweeps in front of him
 sweep:{f(o,a,t,P){const s=Math.sin(t*2.6),c=Math.cos(t*2.6);o.ch=[.2,.16*s,0];o.pr[0]=.05;o.hd=[.2,.1*s,.04];o.br=[.42*s-.08,-.92,.34+.1*c];o.A=[{at:[.2-.13*s,.93+.03*Math.abs(s),.88],f:[-.45,-.35,.75],n:[-.75,-.1,-.45],p:[1,-.35,-.35]},{at:[.12+.1*s,1.2+.03*Math.abs(s),.84],f:[-.7,-.15,.65],n:[-.55,-.2,-.6],p:[1,-.55,-.2]}];o.face=['open','smile'];o.tg=[.12,.35*s,0,.25*c];o.bl=.12;o.hold='birch'}},
 // a small iron pan with smoking fir and juniper; the other paw waves the smoke on. Walks with it. The smoke itself is the game's: kr.at('pan')
 pan:{go:1,f(o,a,t,P,go,ph){const w=Math.sin(t*2.1),b=go?.01*Math.sin(ph*2):0;o.ch=[.05,.05*w,0];o.hd=[.12,-.14,.05];o.A=[{at:[.3,1.02+b,.86],f:[-.3,.05,.95],n:[-.95,.1,-.2],p:[1,-.5,-.35]},{at:[.4+.13*w,1.38+.05*Math.cos(t*4.2),.98],f:[-.7,.1,.7],n:[.1,-.75,.6],p:[1,-.35,-.1]}];o.face=['half','smile'];o.tg=[-.02,.32,0,.28];o.hold='pan'}},
 // ring toss: stands like a post, eyes shut. opt lean = metres to his left (+) or right (-) by which he moves his horns (up to .35), so a near miss still lands
 toss:{f(o,a,t,P){const l=wCl(P.lean||0,-.36,.36);o.pr[2]=-.09*l;o.ch=[.0,0,-.3*l+Math.sin(t*1.4)*.006];o.hd=[.1,0,-.18*l];o.A=[-1,1].map(s=>({at:[.82,.74,.18],f:[.55,-.45,.3],n:[.1,-1,0],p:[.8,-.1,-.8]}));o.F=[[-.2,0,0,0,0],[.2,0,0,0,0]];o.face=['closed',P.peek?'laugh':'smile'];if(P.peek){o.hd[0]=-.22;o.face[0]='wink'}o.er=.1;o.hold='none'}},
 // a hug: 1.5 s as stiff as a board, then he gives in
 hug:{f(o,a,t,P){const k=wkSm(1.45,2.3,a),s=1-k,q=s*Math.sin(t*27)*.006*wkSm(0,.3,a);o.pr[0]=-.05*s;o.ch=[-.04*s+.14*k,0,q];o.hd=[-.1*s+.2*k,.12*k,.16*k+q*2];o.A=[-1,1].map(e=>({at:krM([1.02,1.3+q*3,.22],[.17,e<0?1.02:1.16,1.06],k),f:krM([.9,.25,.2],[-.9,.05,.3],k),n:krM([0,-1,0],[-.2,.05,-1],k),p:[1,-.3-.3*k,-.35]}));o.face=[k>.5?'happy':'surprised','smile'];o.er=.35*s-.15*k;o.tg=[-.1*s,-.2*k,0,0];o.bl=k*(1-wkSm(2.6,3.6,a));o.hold='none'}},
 // three knocks with a horn at .35, .65 and .95 s (stand 1.1 m before the door)
 knock:{f(o,a,t,P){const e=x=>Math.max(0,1-Math.abs(a-x)/.13),k=Math.max(e(.35),e(.65),e(.95)),w=wkSm(0,.22,a)*(1-wkSm(1.05,1.35,a));o.pr[0]=.05*w+.05*k;o.ch=[.16*w+.12*k,0,0];o.hd=[.32*w+.2*k,0,0];o.A=[-1,1].map(s=>({at:[.4,.98,.72],f:[-.35,.3,.85],n:[-.7,-.5,-.2],p:[1,-.4,-.5]}));o.face=[k>.4?'closed':'open','smile'];o.bl=k*.5;o.hold='none'}},
 // ties a shoe he does not have (Jan 6)
 shoe:{f(o,a,t,P){const k=wkSm(0,.55,a),w=Math.sin(t*5);o.pv=[0,-.22*k,-.05*k];o.pr[0]=.24*k;o.ch=[.42*k,.08*k,0];o.hd=[.16*k,-.05,.06];o.F=[[-.2,-.22*k,0,1.25*k,.09*k],[.22,.24*k,0,0,0]];o.A=[-1,1].map(s=>({at:krM([.75,.62,.1],[s<0?-.1+.05*w:.3+.05*w,.5,.86],k),f:krM([0,-1,.15],[-.3,-.8,.45],k),n:krM([-1,0,0],[-.8,0,-.4],k),p:[1,-.1,-.4]}));o.face=['open','smile'];o.tg=[-.5*k,.25*k,0,0];o.hold='none'}},
 // points with one arm (opt side, up = 0..1), for "look at that chimney"
 point:{f(o,a,t,P){const s=P.side||-1,u=P.up==null?.6:P.up,k=wkSm(0,.3,a);o.ch=[0,.2*s*k,0];o.hd=[-.15*u*k,.35*s*k,.05*s];const pt={at:krM([.7,.8,.3],[1.02,1.5+.35*u,.72],k),f:[.55,.15+.5*u,.65],n:[-.3,-.8,.2],p:[1,-.6,-.4]},ot={at:[.3,1.45,.72],f:[-.5,.75,.1],n:[-.2,0,-1],p:[1,-.7,0]};o.A=s<0?[pt,ot]:[ot,pt];o.face=['open','smile'];o.hold='none'}},
 // through a door: horns first, low. By itself while he walks within 1.4 m of a door that is lower than he is
 duck:{go:1,f(o,a,t,P){const k=wkSm(0,.3,a);o.ch=[.52*k,0,0];o.hd=[.5*k,.0,.0];o.pv[1]=-.03*k;o.er=-.3*k;o.tg=[.0,.35,0,.2]}},
 // pats all pockets (he has none)
 pockets:{f(o,a,t,P){const s=Math.sin(t*6),c=Math.sin(t*2);o.ch=[.1,.12*c,0];o.hd=[.24,.25*c,0];o.A=[{at:[.36,.95+.05*s,.74],f:[-.35,-.6,.4],n:[-.4,0,-1],p:[1,-.3,-.4]},{at:[.4,1.2-.05*s,.66],f:[-.6,-.3,.4],n:[-.35,0,-1],p:[1,-.4,-.3]}];o.face=['open','smile'];o.bl=.3;o.hold='none'}}};
KRPOSE.read=KRPOSE.list;
// is he in a low doorway? looks five times a second (DOORS is the town's list, it is not there in the workshop)
function krLow(u,dt){const q=u.wk;if((q.krd=(q.krd||0)-(dt||0))>0)return q.krdo;q.krd=.2;q.krdo=0;try{if(typeof DOORS==='object'){const e=u.pv.parent.matrixWorld.elements;for(const d of DOORS)if(d.kind!=='gate'&&(d.h||3)+(d.y0||0)<3.7){const x=d.wx-e[12],z=d.wz-e[14];if(x*x+z*z<1.96){q.krdo=1;break}}}}catch(e){}return q.krdo}
// ---- the frame. f0 = the kit's own wkPose: it stands, walks, runs, sits and sleeps; a pose is laid over it, legs only when he stands still ----
function krPose(f0,u,dt,t){const q=u.wk,st=u.st,R=q.R,B=q.B,K=u.kr,X=R.xj,lie=st.lie>0,seat=st.pose==='seat'||st.pose==='sit'||st.pose==='nap',go=!seat&&(st.mv||0)>.04;st.umb=0;/* no umbrella: the horns */
 let n=K.n||(st.pose==='read'?'list':null),p=n&&KRPOSE[n]||null;if(p&&(seat&&!p.sit||st.box||go&&!p.go))p=null;if(!p&&go&&!st.box&&krLow(u,dt)){n='duck';p=KRPOSE.duck}if(!p)n=null;if(n!==q.krn){q.krf=q.krn;q.krn=n;q.kra=0}else q.kra=(q.kra||0)+(dt||0);const a=K.age!=null?K.age:q.kra;
 {const x=R.pv.rotation.x;q.krl=q.krl==null||!(dt>1e-4)?x:q.krl+(x-q.krl)*Math.min(1,dt*7);R.pv.rotation.x=q.krl}/* he leans into a run slowly */
 const ps=st.pose,lt=q.late,go1=p&&p.go&&go;q.late=1;if(q.arm[0])q.arm[0].o.keep=!st.run;if(p&&!seat)st.pose=null;f0(u,dt,t);st.pose=ps;q.late=lt;
 const o=krO();if(p){const P=K.o||{};if(P.from==null)P.from=q.krf;p.f(o,a,t,P,go1,q.gp||0,st.run)}q.kro=o;q.krp=p;
 // chest, head and hips glide from one pose to the next (hands and legs: the kit does it)
 const T=[...o.ch,...o.hd,...o.pv,...o.pr],Z=q.krz||(q.krz=T.map(()=>0)),kk=!q.md||!(dt>0)||dt<1e-4||K.age!=null?1:Math.min(1,dt*(n==='knock'||n==='boo'?20:n==='snap'?14:9));for(let i=0;i<12;i++)Z[i]+=(T[i]-Z[i])*kk;const pv=R.pv,H=u.head;
 if(p||Z.some(v=>Math.abs(v)>1e-3)){const w=p?1:0,sw=Math.sin(t*1.5+q.ph)*.008;q.krw=(q.krw||0)+(w-(q.krw||0))*kk;const m=go1?0:q.krw;
  R.ch.rotation.set(R.ch.rotation.x*(1-m)+Z[0]+sw*m,R.ch.rotation.y*(1-m)+Z[1]+(st.look||0)*.06*m,R.ch.rotation.z*(1-m)+Z[2]);const tk=q.tk||0;H.rotation.set(H.rotation.x*(1-m)+Z[3],(H.rotation.y-tk*.85)*(1-m)+tk*.85*(1-m*.4)+Z[4],H.rotation.z*(1-m)+Z[5]);
  if(!seat){pv.position.x+=Z[6];pv.position.y+=Z[7];pv.position.z+=Z[8];pv.rotation.x+=Z[9];pv.rotation.y+=Z[10];pv.rotation.z+=Z[11]}
  if(!seat&&!go){// both soles where the pose wants them, or flat where he stands
   const F=o.F||[[-(B.hip[0]+.02),.03,-.06,0,0],[B.hip[0]+.02,-.02,-.06,0,0]],hy=B.hip[1],Qi=krQ1.copy(pv.quaternion).invert(),fw=q.krFt||(q.krFt=F.map(f=>f.slice()));if(kk===1||!q.krw)q.krFt=F.map(f=>f.slice());else for(const i of [0,1])for(let j=0;j<5;j++)fw[i][j]+=(F[i][j]-fw[i][j])*kk;const G=q.krFt;
   const tip=o.tip,up=[0,1].map(i=>WANK+G[i][4]+tip);
   for(const i of [0,1]){const s=i?1:-1,f=G[i],yw=f[2]*s,pt=f[3]+(tip?Math.asin(Math.min(.8,tip/.14)):0),V=krV1.set(f[0]-pv.position.x,up[i]+Math.max(0,Math.sin(pt))*.03-pv.position.y,f[1]-pv.position.z).applyQuaternion(Qi),kx=B.hip[0]+(B.kx||0),qa=u.legs[i].quaternion,qf=R.shin[i].quaternion;
    wkIK([s*B.hip[0],hy,0],[s*(kx-B.hip[0]),B.knee-hy,.005],[0,WANK-B.knee,-.017],[V.x,V.y,V.z],[Math.sin(yw)*.5,-.2,1],1,qa,qf);R.foot[i].quaternion.copy(krQ2.copy(pv.quaternion).multiply(qa).multiply(qf).invert()).multiply(krQ3.setFromEuler(krE.set(pt,yw,0)));const l=krE.setFromQuaternion(qa).x*.6;R.lap[i].rotation.set(l,0,0);R.drop[i].rotation.set(-l*.5,0,0);q.lr[i]=u.legs[i].rotation.x}}}
 for(const i of [0,1]){const A=o.A[i],s=i?1:-1;if(!A)continue;wkArmTo(q,i,wkHandTo(q,s,A));q.am[i]='kr'+n;q.ax[i*2]=u.arms[i].rotation.x;q.ax[i*2+1]=u.arms[i].rotation.z;(q.krA||(q.krA=[0,1].map(()=>[krQ(),krQ(),krQ()])))[i].forEach((c,j)=>c.copy([u.arms,R.fore,R.hand][j][i].quaternion))}
 if(p&&o.face&&u.k){u.k.tmp={eye:o.face[0],mouth:o.face[1]};u.k.tmpT=Math.max(u.k.tmpT||0,.12);q.krt=1;if((n==='boo'||n==='snap')&&u.k.bs<0)u.k.bk=Math.max(u.k.bk,1.2)/* no blink in the big moment */}else if(q.krt&&u.k){q.krt=0;u.k.tmpT=Math.min(u.k.tmpT,.05)}
 // tongue, bells, ears: what the pose adds, and more of it the faster he goes
 {const run=go&&st.run&&!p?1:0,ph=q.gp||0,g=q.krg||(q.krg=[0,0,0,0]),W=run?[.1,1.15+.2*Math.sin(ph*2),.1,.3+.4*Math.sin(ph*2-1)]:o.tg;for(let i=0;i<4;i++)g[i]+=(W[i]-g[i])*(kk===1?1:Math.min(1,(dt||0)*7.5));const a=X[KRJ.tong].rotation,b=X[KRJ.tong+1].rotation;a.x+=g[0];a.z+=g[1];b.x+=g[2];b.z+=g[3];
  K.jn=Math.max(0,(K.jn||0)-(dt||0)*1.1);const e=Math.max(o.bl,K.jn,run*.9,go?.3:0);for(let i=0;i<3;i++){const r=X[KRJ.bell+i].rotation;r.x+=e*.32*Math.sin(t*15+i*2.1)-.0;r.z+=e*.42*Math.sin(t*13+i*1.7)}q.er=(q.er||0)+(o.er-(q.er||0))*kk;for(const i of [0,1])R.ear[i].rotation.z=(i?1:-1)*q.er}
 if(!lt)wkPost(u,dt,t)}
// after the town's verbs: his own arms win while a pose is on; then the things in his hands
function krPost(f1,u,dt,t){const q=u.wk,R=q.R,X=R.xj,B=q.B,K=u.kr,st=u.st,o=q.kro;if(q.krp&&q.krA)for(const i of [0,1])if(o.A[i]){[u.arms,R.fore,R.hand].forEach((L,j)=>L[i].quaternion.copy(q.krA[i][j]))}
 f1(u,dt,t);
 // the head turns over as softly as the rest (the kit eases all joints but this one; with horns one sees it)
 {const h=u.head.quaternion,L=q.krh||(q.krh={q:h.clone(),s:h.clone(),x:0,z:0,sx:0,sz:0}),e=R.pv.position;if(q.bt<.3&&dt>1e-4){if(q.bt<=dt*1.01){L.s.copy(L.q);L.sx=L.x;L.sz=L.z}const w=wkSm(0,.3,q.bt);h.copy(krQ1.copy(L.s).slerp(krQ2.copy(h),w));e.x=wL(L.sx,e.x,w);e.z=wL(L.sz,e.z,w)}L.q.copy(h);L.x=e.x;L.z=e.z}
 const lie=st.lie>0,seat=q.mode==='seat',p=q.krp,H=p?(K.h!=null?K.h:o.hold||'none'):null,on=(j,v)=>X[j].scale.setScalar(v?1:.001),has=k=>H!=null?H.includes(k):K.h!=null?K.h.includes(k):null;
 // birch and lump: the kit shows them while the stance holds the hand (and the birch while he walks); K.h or a pose decides otherwise
 if(H!=null){R.prop[0].scale.setScalar(has('birch')?1:.001);R.prop[1].scale.setScalar(has('lump')?1:.001)}else if(K.h!=null){if(!has('birch'))R.prop[0].scale.setScalar(.001);if(!has('lump'))R.prop[1].scale.setScalar(.001)}
 const lvl=(i,Q,to)=>to.copy(krQ1.copy(R.pv.quaternion).multiply(R.ch.quaternion).multiply(u.arms[i].quaternion).multiply(R.fore[i].quaternion).multiply(R.hand[i].quaternion).invert()).multiply(Q);
 if(p){if(has('birch')){krV1.set(...(o.br||[-.1,1,.1])).normalize();lvl(0,krQ2.setFromUnitVectors(krUp,krV1),R.prop[0].quaternion)}if(has('lump'))lvl(1,krQ2.set(0,0,0,1),R.prop[1].quaternion)}
 const bk=H!=null&&has('book')&&o.bk;for(const j of [KRJ.bookR,KRJ.bookL])on(j,bk);on(KRJ.page,bk&&bk.page>0&&bk.page<1);on(KRJ.pen,H!=null&&has('pen'));on(KRJ.pan,H!=null&&has('pan'));
 if(bk){const P=X[KRJ.bookR].position.set(bk.p[0],bk.p[1]-B.waist,bk.p[2]);X[KRJ.bookL].position.copy(P);X[KRJ.page].position.copy(P);const Q=krQ1.setFromEuler(krE.set(bk.r[0],bk.r[1],bk.r[2])),c=(1-bk.open)*1.5708,g=(j,a)=>X[j].quaternion.copy(Q).multiply(krQ2.setFromEuler(krE.set(0,0,a)));g(KRJ.bookR,-.1*bk.open-c);g(KRJ.bookL,.1*bk.open+c);g(KRJ.page,-.15-2.84*bk.page)}
 if(H!=null&&has('pan'))lvl(0,krQ2.setFromEuler(krE.set(.02*Math.sin(t*2.2),.12,.05*Math.sin(t*2.6))),X[KRJ.pan].quaternion);
 if(u.krR&&q.bn===1){const g=q.near.geometry,c=u.krR[seat||lie||K.nb?4:H!=null&&has('pan')?3:bk||H!=null&&has('pen')?2:K.sock?1:0];if(g.drawRange.count!==c)g.setDrawRange(0,c)}
 // the basket stands on the floor beside him when he sits or sleeps (not drawn); the coal makes room for a guest; the sock is for Christmas
 on(KRJ.bask,!(seat||lie||K.nb));on(KRJ.heap,!K.guest);on(KRJ.sock,K.sock)}
{const f=wkPose;wkPose=function(u,dt,t){return u.kr?krPose(f,u,dt,t):krRide(f,u,dt,t)}}
{const f=wkPost;wkPost=function(u,dt,t){return u.kr?krPost(f,u,dt,t):f(u,dt,t)}}
// ---- somebody who rides in his basket: st.basket = 1 both hands on the rim, 2 one arm up in the air. Any body of the kit ----
function krRide(f0,u,dt,t){const b=u.st.basket;if(!b)return f0(u,dt,t);const q=u.wk,st=u.st,lt=q.late,mv=st.mv,ps=st.pose;q.late=1;st.mv=0;st.run=0;st.pose='kr';f0(u,dt,t);st.mv=mv;st.pose=ps;q.late=lt;const y=(b.rim||KRSEAT.rim)-(q.P.dip||0),w=Math.max(.3,q.c.S.at(q.c.y(2))[0]+.12);for(const i of [0,1]){const s=i?1:-1,up=b===2&&i;wkArmTo(q,i,wkHandTo(q,s,up?{at:[w+.12+.06*Math.sin(t*9),q.B.sh[1]+q.al*.72,.12],f:[.2,.95,.05],n:[0,0,1],p:[1,-.4,-.2]}:{at:[w,y+.03,.24],f:[-.15,-.25,.95],n:[-.05,-1,.1],p:[1,-.2,-.6]}));q.am[i]='bk'+up;q.ax[i*2]=u.arms[i].rotation.x;q.ax[i*2+1]=u.arms[i].rotation.z}u.head.rotation.x-=.04;if(!lt)wkPost(u,dt,t)}
// where a guest stands inside the basket (body space of Krampus at rest): p = under his soles, rim = the rim above his soles, rx rz = half the room inside at the rim, up = how high the crown of a guest of 2.3 comes
const KRPAN=[0,.09,.36],KRSEAT={p:[0,1.0,-.84],rim:1.0,rx:.66,rz:.36};
// ---- g.userData.kr ----
function krApi(g){const u=g.userData,q=u.wk,R=q.R,B=q.B,X=R.xj,J=KRJ,chl=(p)=>[p[0],p[1]-B.waist,p[2]];
 const PT={seat:()=>[R.ch,chl(KRSEAT.p)],rim:()=>[R.ch,chl([0,KRSEAT.p[1]+KRSEAT.rim,KRSEAT.p[2]-.2])],mouth:()=>[R.jaw,[0,0,.12]],tongue:()=>[X[J.tong+1],[0,-.28,.06]],book:()=>[X[J.bookR],[0,.05,0]],pan:()=>[X[J.pan],KRPAN],lump:()=>[R.prop[1],[0,.1,.05]],handR:()=>[R.grip[0],[0,0,0]],handL:()=>[R.grip[1],[0,0,0]],bell:()=>[X[J.bell],[0,-.2,0]],crown:()=>[R.hd,[0,(q.L.crown||2.62)-B.neck[0],.05]],horns:()=>[R.hd,[0,(q.L.emoY||3)-B.neck[0],0]],hornR:()=>[R.hd,krHornAt(q,0,0).p],hornL:()=>[R.hd,krHornAt(q,1,0).p],eyes:()=>[R.hd,[0,B.hc+.05,.6]]};
 const K=u.kr={n:null,o:null,h:null,age:null,sock:0,guest:0,nb:0,jn:0,J,
  pose(n,o){if(n&&!KRPOSE[n]){console.warn('krampus: no pose',n);n=null}const w=o&&o.again;K.o=o||null;if(w&&K.n===n)q.krn='';K.n=n||null;return K},   // null = back to his own stance
  hold(h){K.h=h==null?null:h;return K},            // 'birch' 'lump' 'birch lump' 'none', null = let the pose decide
  jingle(k){K.jn=Math.max(K.jn,k||1);return K},     // shakes the bells for about k seconds
  at(name,v){const e=(PT[name]||PT.crown)();v=v||new THREE.Vector3();g.updateWorldMatrix(true,true);return v.set(...e[1]).applyMatrix4(e[0].matrixWorld)},   // a point of his body in the world
  poses:Object.keys(KRPOSE).filter(k=>k!=='duck'),
  // a ring on horn i (0 his right, 1 his left): k 0 at the tip .. 1 where it comes to rest; n = how many lie there already. The mesh must be a torus in its own xy plane (THREE.TorusGeometry), about r .17 / .03
  ring(m,i,k,n){const E=krHornAt(q,i,wL(0,.8-(n||0)*.1,k));if(m.parent!==R.hd)R.hd.add(m);m.position.set(...E.p);m.quaternion.setFromUnitVectors(krV1.set(0,0,1),krV2.set(...E.d).normalize());return E},
  // the guest: k 0 = standing where he was put (from {x,y,z,ry}), 1 = in the basket; call it every frame after Krampus has moved. Give the guest st.basket = 1 so that he holds the rim
  carry(v,k,from){k=k==null?1:k;const P=K.at('seat',krV2),e=R.ch.matrixWorld,Q=krQ3;Q.setFromRotationMatrix(krM1.extractRotation(e));K.guest=k>.35?1:0;const par=v.parent;if(par)par.updateWorldMatrix(true,false);if(k<1&&from){const s=wkSm(0,1,k);P.set(wL(from.x,P.x,s),wL(from.y,P.y,s)+Math.sin(Math.PI*k)*.75,wL(from.z,P.z,s));krQ1.setFromAxisAngle(krUp,from.ry||0);Q.copy(krQ1).slerp(krQ3.clone(),s)}v.position.copy(P);if(par)par.worldToLocal(v.position);v.quaternion.copy(Q);return P}};
 u.seat=Object.assign(KRSEAT.p.slice(),{joint:R.ch,local:chl(KRSEAT.p),rim:KRSEAT.rim,rx:KRSEAT.rx,rz:KRSEAT.rz});
 for(const p of R.grip)p.visible=false;   // the town's shared book, mug and broom are not for him: he has his own
 krTop(u);return g}
// heights the game reads: u.top (speech bubble at top + .32), u.emY (the "!" and the heart stand between the horns), q.hatY (crown, for the talk camera), q.rd (how wide he is for others)
function krTop(u){const L=u.wk.L,q=u.wk;if(L.topY)u.top=L.topY;if(L.emoY)u.emY=L.emoY;if(L.crown)q.hatY=L.crown;if(L.radW){q.rd=L.radW;q.rdL=q.L}}
// what is not seen does not cost triangles: its part of the index stands at the end (sock, book and pencil, pan, the wool of his back behind the basket) and is drawn only when it is needed. u.krR = how far to draw: [normal, with the sock, with the book, with the pan, all]
function krParts(u,hi){const q=u.wk,m=q.L.krm;if(!hi||!m||q.bn!==1)return;const G=q.near.geometry,I=G.index.array,A=Array.from(I),n=A.length,bk=A.slice(m[0],m[1]),pn=A.slice(m[1],m[2]),so=A.slice(m[4],m[5]),R0=A.slice(0,m[0]).concat(A.slice(m[2],m[4]),A.slice(m[5])),R=[],ba=[],p=G.attributes.position.array,j=G.attributes.skinIndex.array,B=q.B,
  hid=v=>{const x=p[v*3],y=p[v*3+1],z=p[v*3+2],o=j[v*4+1],i=j[v*4];return i<=1&&(o<=1||o>18&&o<23)&&z<0&&z>-.62&&Math.abs(x)<.42&&y>.84&&y<1.72};for(let i=0;i<R0.length;i+=3){const t=[R0[i],R0[i+1],R0[i+2]];(hid(t[0])&&hid(t[1])&&hid(t[2])?ba:R).push(...t)}
  const a=R.length,b=a+so.length,c=b+bk.length,d=c+pn.length;u.krR=[a,b,c,d,n];I.set(R.concat(so,bk,pn,ba));G.index.needsUpdate=true;G.setDrawRange(0,a);const st=WKSTAT[q.id];if(st){st.all=n/3;st.near=a/3}}
{const f=wkFill;wkFill=function(u,hi){const r=f.apply(this,arguments);if(u.kr||u.wk.L.kr){krTop(u);krParts(u,hi)}return r}}
{const f=wkMake;wkMake=function(look,o){const g=f(look,o);if(g.userData.wk.L.kr)krApi(g);return g}}
// a point on horn i, t 0 tip .. 1 root, in the space of the head joint: p place, d direction towards the tip, r radius of the horn there
function krHornAt(q,i,t){const L=q.L,B=q.B,A=(L.hornP||[[[0,0,0],[0,.5,0]],[[0,0,0],[0,.5,0]]])[i],a=[0,0,0],b=[0,0,0];wkCR(A,1-t,a);wkCR(A,Math.min(1,1-t+.03),b);const c=[0,0,0];wkCR(A,Math.max(0,1-t-.03),c);return{p:[a[0],a[1]-B.neck[0],a[2]-(B.neck[1]||0)],d:[b[0]-c[0],b[1]-c[1],b[2]-c[2]],r:wL(.03,.16,t)}}
