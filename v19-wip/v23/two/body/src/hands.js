// ==== V23 HANDS: what there is to touch, the fire on the winter market, who comes to it, and what makes everybody look up ====
// The fire: an iron basket with burning logs between the chestnut stall and the woollen hats, as long as the winter market stands (Dec 1 to Jan 6). It lies in the market's own shapes (no draw of its own); flame, sparks and crackle are those of every hearth in town
const MFI={x:-37.75,z:38.35,y:.06,on:0,H:null,err:''};
{const lit=()=>{try{const h=hourAt(Date.now());return w1Win()&&WMK.built&&WMK.on&&h>=7&&h<22.75?1:0}catch(e){return 0}};MFI.lit=lit;
 {const f=w1Garland;w1Garland=function(R){f.apply(this,arguments);try{const G=W1G,ir='#2B2A2E',ir2='#3A383C';w1F(MFI.x,MFI.z,.3);
   w1P('vc',G.c12,'#5B4C44',0,.075,0,1.02,.012,.98);w1P('vc',G.c12,'#6E5E54',.05,.082,-.03,.78,.012,.74);/* the snow has melted here */
   for(let i=0;i<9;i++){const a=i/9*6.283+.2;w1P('vc',G.sph,i%3?'#8A857C':'#77726A',Math.cos(a)*.56,.12,Math.sin(a)*.56,.13,.085,.11,-a)}
   for(let i=0;i<3;i++){const a=i/3*6.283+.5;w1P('vc',G.box,ir,Math.cos(a)*.27,.24,Math.sin(a)*.27,.05,.36,.05,-a)}
   w1P('vc',G.c12,ir2,0,.43,0,.33,.05,.33);for(const [y,r] of [[.5,.35],[.82,.42]])for(let i=0;i<12;i++){const a=(i+.5)/12*6.283;w1P('vc',G.box,ir,Math.cos(a)*r,y,Math.sin(a)*r,.035,.05,r*.54,-a)}
   for(let i=0;i<12;i++){const a=i/12*6.283,r=.385;w1P('vc',G.box,ir2,Math.cos(a)*r,.65,Math.sin(a)*r,.03,.4,.03,-a,-.2)}
   for(const [a,y,c] of [[.3,.53,'#6A4A32'],[1.7,.57,'#5A3C28'],[2.7,.62,'#74523A'],[4.0,.68,'#4E3424']])w1P('vc',G.c8,c,0,y,0,.075,.6,.075,a,Math.PI/2-.12);
   for(let i=0;i<7;i++){const a=i*2.4,r=.09+.03*(i%4);w1P('win',G.ico,i%2?'#FF7A28':'#FFB04A',Math.cos(a)*r,.56+.02*(i%3),Math.sin(a)*r,.085,.06,.085,a,a)}
   for(const [a,r,h,c] of [[.4,.13,.34,'#FF9A3C'],[2.3,.15,.27,'#FF8A30'],[3.6,.12,.4,'#FFA848'],[5.1,.16,.24,'#FF8230']])w1P('win',G.k6,c,Math.cos(a)*r,.6+h/2,Math.sin(a)*r,.085,h,.085,a,-.12);
   // split logs beside it, with a little snow on top
   for(let j=0;j<5;j++)w1P('vc',G.c8,j%2?'#7A5638':'#8A6442',.95+(j<3?j*.17:.085+(j-3)*.17),.13+(j<3?0:.14),-.62,.082,.42,.082,.15,0,Math.PI/2);w1P('vc',G.box,'#ECE9F2',1.12,.35,-.62,.36,.05,.36,.15)}/* (where nobody stands: it lay under the feet of the guest on the right) */catch(e){MFI.err='build '+e.message}}}
 const P={id:null,name:'the market fire',x:MFI.x,z:MFI.z,ry:0,w:3,d:3,inVis:true,hearthLit:lit};MFI.H={p:P,sp:null,x:MFI.x,y:.5,z:MFI.z,room:'yard',lit:false,n:.5,f:1,seed:91.3};HEARTH.push(MFI.H);
 {const f=mb3Frame;mb3Frame=function(){const n=MB3.t,r=f.apply(this,arguments);if(MB3.t!==n)try{mb3Fire('mkt',!!lit(),MFI.x,MFI.z,null)}catch(e){}return r}}
 {const f=COL.hit;COL.hit=function(x,z,r=.45){const v=f.call(this,x,z,r);if(v||Math.abs(x-MFI.x)>2||!WMK.on)return v;const a=x-MFI.x,b=z-MFI.z,q=.48+r,c=a-1.12,d=b+.62,w=.3+r*.8;return a*a+b*b<q*q||c*c+d*d<w*w?1:v}}
 try{LUM.add({x:MFI.x,z:MFI.z,r:7.5,c:'#FF9A4C',i:.62,pw:0,k:()=>lit()*(.86+.14*(MFI.H.n||.5))})}catch(e){MFI.err='light '+e.message}}
// ---- the places. Everything here is looked up when the town stands
(()=>{const W=BDY.W,hyp=Math.hypot,occ=s=>()=>s.occ[0]||s.occ[1]||YOU.seat&&YOU.seat.s===s;let done=0;
const lay_=()=>{done=1;const F=(k,x,y,z,r,on)=>BDY.place({k:'fire',x,y,z,r,R:3,on});F('m',MFI.x,.85,MFI.z,.42,()=>!IN.on&&MFI.lit());
 {const s=W1S[1],o=s[5]/2-.4;F('c',s[1]+Math.sin(s[3])*o,1.45,s[2]+Math.cos(s[3])*o,.3,()=>!IN.on&&WMK.on&&hourAt(Date.now())<21.5)}/* the pan of the chestnut stall */
 for(const id in HEARTHBY){const H=HEARTHBY[id];if(H)F(id,H.x,(H.y||.4)+.35,H.z,id==='cabinpit'?1:.75,()=>H.lit&&(id==='cabinpit'?!IN.on:IN.on&&IN.pid===id))}
 for(const [a,b] of LM.railZ)if(b-a>1.4)BDY.place({k:'rail',x0:-60.45,x1:-60.45,z0:a,z1:b,x:-60.45,z:(a+b)/2,y:1.45,R:(b-a)/2+1,on:()=>!IN.on});
 // shop windows: the glass stands .34 before the wall. 1 = left of the door, 2 = right of it (seen from inside), measured shop by shop
 const G={cafe:3,records:3,bookstore:2,thrift:3,petstore:3,studio:3,phones:3,bikes:2,arcade:3,bakery:3,threads:2,nursery:1,lantern:3};BDY.glass=[];
 for(const id in G){const p=byId[id];if(!p||!p.w)continue;const n=toWorld(p,0,1),nx=n.x-p.x,nz=n.z-p.z;for(const s of [-1,1]){if(!(G[id]&(s<0?1:2)))continue;const a=id==='bakery'||id==='lantern'?1.3:1.85,b=p.w/2-.65,q=toWorld(p,s*(a+b)/2,p.d/2+.34),y=navFloor(q.x+nx*.8,q.z+nz*.8);BDY.glass.push(BDY.place({k:'glass',id,x:q.x,z:q.z,nx,nz,hw:(b-a)/2,y,y0:y+.6,y1:y+2.1,R:(b-a)/2+1.4,on:()=>!IN.on}))}}
 for(const s of SEATS)if(s.b&&!s.y0&&(!s.tag||s.tag==='bench')&&!s.in)BDY.place({k:'back',x:s.x-Math.sin(s.yaw)*.38,z:s.z-Math.cos(s.yaw)*.38,a:s.yaw,y:navFloor(s.x,s.z)+1,s,R:1.8,sit:occ(s),on:()=>!IN.on});
 {const p=LAMPS.pts.find(p=>hyp(p[0]-44,p[1]-63.6)<1.2);if(p)BDY.place({k:'post',x:p[0],z:p[1],y:1.5,r:.1,R:1.4,on:()=>!IN.on})}};
// ---- the crowd: some of them come to the fire, lean on the rail and look into a window from close by
let pois=0;const PQ=[],spots=PX=>{pois=1;for(const p of PX.P)p.u.px=p;guard(PX);/* the layer finds their joints, their eyes and their place by this */{const f=PX.ARMS.talk;PX.ARMS.talk=function(){if(!BDY.on)return f.apply(this,arguments)}}/* the one swinging arm: they talk with both hands now */const add=(k,x,z,ry,tc,fx)=>{if(!PX.spot(x,z))return;const q={k,x,z,ry,tc,fx:fx==null?x:fx};PX.POI.push(q);PX.CA.push(q);PQ.push(q)};
 for(const [a,r] of [[2.75,1.12],[1.35,1.14],[-.15,1.12],[-1.6,1.16]]){const x=MFI.x+Math.sin(a)*r,z=MFI.z+Math.cos(a)*r;add('view',x,z,Math.atan2(MFI.x-x,MFI.z-z),'fire')}
 {const s=W1S[1];add('view',s[1]-.35,s[2]-1.16,0,'fire')}
 for(const z of [-4.7,2.7,4.6,6.6,20.4,22,27.4,34.2,39.6,41.4,50,54,58,-50,-60.5])add('view',-59.92,z,-Math.PI/2,'rail',-60.07);/* the last step goes up onto the stone lip: from below the rail is too high for most of them */
 (BDY.glass||[]).forEach((g,i)=>{for(const k of i%2?[.35,0,-.35,.6,-.6]:[-.35,0,.35,-.6,.6]){const o=k*g.hw,x=g.x+g.nx*.67+g.nz*o,z=g.z+g.nz*.67-g.nx*o;if(PX.spot(x,z)){add('win',x,z,Math.atan2(-g.nx,-g.nz),'glass');break}}});BDY.pq=PQ};
// nobody walks through the fire: whoever comes too close is led round it on the side where he already is
const round=(q,dt,go)=>{const ex=q.x-MFI.x,ez=q.z-MFI.z;if(ex>.95||ex<-.95||ez>.95||ez<-.95)return;const e=hyp(ex,ez)||.01,R=go?.92:.8;if(e>R)return;const k=Math.min(R-e,3.4*dt);q.x+=ex/e*k;q.z+=ez/e*k;if(go){const c=Math.cos(q.ry||0),n=Math.sin(q.ry||0),s=(ex*c-ez*n>=0?1:-1)*2*dt;q.x+=c*s;q.z-=n*s}};
// (all passers-by share one list of faces. A picture that was not drawn, behind a menu, lost what was still waiting to be sent, and somebody stood there with shut eyes until his next blink: now it waits)
const faces=PX=>{const U=PX.aF&&PX.aF.updateRange;if(!U||!(U.count>0)||!PX.fu)return;const l=PX.P[0].lv[0],r=l.stub.geometry.attributes.aF.updateRange,b=l.b*2;let a0=U.offset,a1=U.offset+U.count;if(r.count>0){a0=Math.min(a0,b+r.offset);a1=Math.max(a1,b+r.offset+r.count)}r.offset=a0-b;r.count=a1-a0};
const guard=PX=>{const f=PX.tick;PX.tick=function(dt){if(f)f.apply(this,arguments);try{faces(PX)}catch(e){}if(WMK.on&&!IN.on){for(const p of PX.P)if(p.on&&!p.fix)round(p,dt,p.walk||p.lead);for(const t of TOWN.set)if(!t.n.inP&&!t.n.hide)round(t.n,dt,t.n.walk)}}};
// the fire of the market is never quite alone: who is on his way home comes by first, three at most
const FQ=()=>PQ.filter(q=>q.tc==='fire'&&hyp(q.x-MFI.x,q.z-MFI.z)<2);let nf=4;
// who may be sent somewhere: nobody with a job, a friend, a dog, a cup or an umbrella
const who=(PX,q,r,um)=>{let b=null,bd=r;for(const p of PX.P){if(!p.on||p.role||p.fix||p.lead||p.mate||p.dog||p.seat||p.umb&&!um||p.u.st.box||p.cup||p.map||p.kid||p.walk===2||p.poi&&p.poi.tc||!(p.leave||p.st==='idle'||p.poi&&/^(pass|view|sky|photo)$/.test(p.poi.k)))continue;const d=hyp(p.x-q.x,p.z-q.z);if(d<bd&&d>1){bd=d;b=p}}return b},
send=(PX,b,q)=>{const o=b.poi;if(!PX.go(b,q.x,q.z))return 0;if(o)o.by=null;b.leave=0;b.life=Math.max(1,b.life);b.ps=null;b.arm=null;b.poi=q;q.by=b;return 1};
// somebody sits on a bench: now and then a friend stops behind it and lays a hand on the back (never behind you)
let nb=30;const behind=PX=>{const L=BDY.places.filter(p=>p.k==='back'&&!(p.q&&p.q.by)&&!(YOU.seat&&YOU.seat.s===p.s)&&hyp(p.x-YOU.x,p.z-YOU.z)<26&&p.s.occ.some(o=>o&&o!=='you'));if(!L.length)return;const p=L[Math.random()*L.length|0],c=Math.cos(p.a),n=Math.sin(p.a),i=p.s.occ[0]&&p.s.occ[0]!=='you'?0:1,v=(i?1:-1)*.12,q=p.q||(p.q={k:'view',tc:'back',ry:p.a});q.x=p.x-n*.74+c*v;q.z=p.z-c*.74-n*v;if(!PX.spot(q.x,q.z)||PX.lane(q.x,q.z,0))return;const b=who(PX,q,22);if(b)send(PX,b,q)};
// and somewhere in sight one or two press a palm to a shop window or lean on the rail
const near_=PX=>{const h=hourAt(Date.now());if(IN.on||h<7.5||h>21.8)return;const L=PQ.filter(q=>q.tc!=='fire'&&(q.dy=hyp(q.x-YOU.x,q.z-YOU.z))<(q.tc==='rail'?36:27));if(L.filter(q=>q.by).length>=2)return;const F=L.filter(q=>!q.by&&q.dy>(q.tc==='rail'?2.4:5)&&!PX.lane(q.x,q.z,0)&&T>(q.nx||0));if(!F.length)return;const q=F[Math.random()*F.length|0],b=who(PX,q,q.tc==='rail'?42:26,q.tc==='glass');if(b&&send(PX,b,q))q.nx=T+70};
const call=PX=>{near_(PX);if((nb-=3.5)<=0){nb=24+Math.random()*26;if(!IN.on)behind(PX)}if(!MFI.lit()||IN.on||hyp(YOU.x-MFI.x,YOU.z-MFI.z)>38)return;const L=FQ(),h=hourAt(Date.now());if(L.filter(q=>q.by).length>=(h>=16&&h<21?3:h<9||h>=21.5?1:2))return;const q=L.filter(q=>!q.by&&!PX.lane(q.x,q.z,0)&&hyp(q.x-YOU.x,q.z-YOU.z)>1.5)[0];if(!q)return;const b=who(PX,q,30);if(b)send(PX,b,q)};
// ---- what everybody looks up at: a horn, a bell, a roar. Once in two minutes at most; at New Year's midnight the bursts themselves call
let hl=-1e9;const eve=()=>{const d=new Date(),h=d.getHours()+d.getMinutes()/60;return d.getMonth()===11&&d.getDate()===31&&h>=20.9||d.getMonth()===0&&d.getDate()===1&&h<.5};
BDY.all=(x,y,z,s,r)=>{if(IN.on||T<hl+115&&T>hl-1&&!eve())return 0;hl=T;BDY.hey(x,y,z,s||2.2,r||18);return 1};
const NEAR=(x,z,r)=>hyp(x-YOU.x,z-YOU.z)<r,HEAR={bikebell:o=>o&&o.ref===4&&NEAR(o.x,o.z,24)&&BDY.all(o.x,1.8,o.z,2.2,15),ferry:o=>NEAR(-60,YOU.z,30)&&BDY.all(-110,5,o&&o.z||0,3,34),foghorn:()=>NEAR(-60,YOU.z,30)&&BDY.all(-120,4,-30,3,34),krbell:o=>o&&!o.pid&&NEAR(o.x,o.z,14)&&BDY.all(o.x,1.9,o.z,2,12),lmpgo:()=>BDY.all(44,3.8,63.6,2.6,16),train:o=>o&&NEAR(o.x,o.z||0,40)&&BDY.all(o.x,2.5,o.z||0,2.6,26)};
{const f=audShot;audShot=function(n,o){const r=f.apply(this,arguments),h=HEAR[n];if(h&&BDY.on)try{h(o)}catch(e){}return r}}
{const f=KR.pose;KR.pose=function(n){const r=f.apply(this,arguments);if(n==='boo')try{const p=KR.pos();NEAR(p.x,p.z,16)&&BDY.all(p.x,2.1,p.z,2.4,12)}catch(e){}return r}}
let yk=0,nh=0;const calls=()=>{// a burst in the sky, the yellow plane over the roofs, a fish in the air
 try{const c=YR.c;if(c&&c[3]>.85&&yk<=.85&&T>nh&&eve()){nh=T+4;const a=camera.position;BDY.hey(YR.p?YR.p[0]:-110,YR.p?YR.p[1]:38,YR.p?YR.p[2]:YOU.z,2.6,60)}yk=c?c[3]:0}catch(e){}
 try{const f=OTR.F;if(f&&!f.on&&f.y>6&&NEAR(f.x,f.z,46))BDY.all(f.x,f.y,f.z,3,40)}catch(e){}
 try{const f=THR.fly&&!IN.on&&THR.f;if(f&&NEAR(f[3],f[5],16))BDY.all(f[3],f[4]+.6,f[5],1.8,10)}catch(e){}};
// ---- scenes: while one of these stands on the page the player's guy and whoever is close to him keep their hands still. A scene of your own: BDY.quiet.push('yourclass')
BDY.quiet=['krcine','drcine','hrcine','yrcine','lmpon','fly','snwc','b35fishing','plsing','skon','sktop','gumOn','salon','ladon','lteon','mgOn','ylOn','ylxon','ylxw','wddream','wdlapse'];
{const f=BDY.feed,h=BDY.hush;BDY.feed=function(W,t){f(W,t);const c=document.body.classList;W.sc=0;for(const k of BDY.quiet)if(c.contains(k)){W.sc=1;break}
  if(!done&&BOOT.shown&&WMK){try{lay_()}catch(e){done=2;MFI.err='places '+e.message}}const PX=window.__PX;if(done===1&&PX&&PX.ready&&PX.P.length&&PX.CA.length>40){if(!pois)try{spots(PX)}catch(e){pois=2;MFI.err='spots '+e.message}if(pois===1){for(const p of PX.P)if(p.on&&p.poi&&p.poi.tc&&p.st===p.poi.k&&!p.walk){p.ps=null;p.arm=null;if(p.tcq!==p.poi){p.tcq=p.poi;/* he has come for this: the last small step up to it, and he stays a while */const X=p.poi.fx==null?p.poi.x:p.poi.fx;if(hyp(p.x-X,p.z-p.poi.z)>.07)p.side=[X,p.poi.z];p.t=(p.poi.tc==='fire'?28:15)+Math.random()*(p.poi.tc==='fire'?26:14)}}else p.tcq=null;if((nf-=.2)<=0){nf=3.5;try{call(PX)}catch(e){MFI.err='call '+e.message}}}}calls()};
 BDY.hush=(u,g)=>!!(W.sc&&(u.you||hyp(u.al.wx-YOU.x,u.al.wz-YOU.z)<5))||h(u,g)}
try{const f=v=>{BDY.eco=v?1:0};f.at=5;LKX.down.push(f)}catch(e){}
})();
