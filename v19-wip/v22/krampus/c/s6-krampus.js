// ==== s6-krampus: look C, the old-fashioned one. Body build, head and parts of Krampus, the shabby old gentleman of the Alps. Prefix kc ====
// old Alpine folklore, our own drawing: tall horns with brass tips, a wreath somebody tossed over one, a tree candle clipped to the other
WBD.krgent={h:2.3,hd:.74,nl:-.03,al:.73,hip:.9,kn:.48,wa:1.1,hx:.12,sh:[.2,.1],ax:[.085,.115],ar:1.45,lr:1.3,shoe:[.34,.11,.15],hk:1.2,hz:.08,ro:WRO([.165,.195,.205,.196,.2,.206,.186,.13,.098,.088],[.135,.158,.17,.164,.158,.15,.124,.096,.08,.072],[.14,.165,.18,.166,.158,.154,.142,.114,.092,.082],[0,-.004,-.007,.004,.004,.004,.006,.012,.02,.028])};
const kcRn=(i,s)=>{const x=Math.sin(i*91.7+(s||1)*37.3)*9713.1;return x-Math.floor(x)};
// a row of fur locks on any surface: F(a,t,h) writes the point at turn a, t along the lock, h above the skin. n locks (fn from afar), k points a lock, r rows, lift, lean, bs = how far down the row is closed, tip = how light the ends are
// from afar: a ball of eight faces
const kcOct=(p,r,m,o)=>wkGrid(4,2,(u,v,i,j)=>{const a=u*W1TP,k=j===1?1:0;WV[0]=p[0]+Math.sin(a)*r[0]*k;WV[2]=p[2]+Math.cos(a)*r[2]*k;WV[1]=p[1]+(j-1)*r[1]},m,Object.assign({w:1,c:p},o));
const kcFringe=(F,m,o)=>{const n=WHI?o.n:o.fn||Math.max(4,o.n>>1),k=WHI?o.k||3:2,R=WHI?o.r||2:1,a0=o.a0==null?-W1PI:o.a0,a1=o.a1==null?W1PI:o.a1,sd=o.sd||1,ro=(o.ph||0)*(a1-a0)/n,bs=o.bs==null?.42:o.bs;
 wkGrid(n*k,R,(u,v,i,j)=>{const c=i===n*k?n-1:i/k|0,x=(i%k)/k*2-1,p=WHI?Math.pow(Math.max(0,1-Math.abs(x)),o.pw||.8)*(k===3?1.35:1):i%2,q=.78+.44*kcRn(c,sd),t=v*(bs+(1-bs)*p*q);F(wL(a0,a1,u)+ro+(o.lean||0)*p*v*v*(kcRn(c,sd+3)-.3+(o.l0||0)),t,(WHI?(v?.012:-.004):.012)+(o.lift||.03)*Math.sin(v*1.5)*(.45+.55*p));
  WV[4]=(WHI?.7+.3*v:.94)*(.84+.16*p);WV[3]=0;wkMix(5,m.c2,(o.tip==null?.8:o.tip)*wkSm(.25,1,v)*(WHI?p:.7));if(o.g)o.g(c,v,p)},m,{w:o.a0==null?1:0,c:o.c,bone:o.bone})};
// a bow of felt that costs little: two loops, a knot, two ends
const kcBow=(M,k,m)=>mfQ(1,()=>{for(const s of WS){wkBall([s*.058*k,.012*k,0],[.056*k,.038*k,.022*k],m,{nu:7,nv:4,m:M,r:[0,0,s*.28],f:()=>{const q=wkSm(-.9,.5,WV[0]*s/(.054*k));WV[1]*=.35+.65*q;WV[4]=.74+.26*q}});wkGrid(1,2,(u,v)=>{const x=(u-.5)*(.03+.02*v)*k;WV[0]=s*(.012+.05*v)*k+x;WV[1]=(-.01-.085*v)*k+x*s*.4;WV[2]=.012*k*(1-v)},m,{m:M,c:[0,0,-.2]})}wkBall([0,0,.008*k],[.02*k,.022*k,.02*k],m,{nu:5,nv:3,m:M})});
// a small dome of brass or felt on a frame
const kcDot=(M,r,m)=>wkGrid(6,2,(u,v,i,j)=>{const a=u*W1TP,q=[1,.74,0][j]*r;WV[0]=Math.sin(a)*q;WV[1]=Math.cos(a)*q;WV[2]=[0,.42,.56][j]*r;WV[4]=[.8,1,1.05][j]},m,{w:1,m:M,c:[0,0,-r]});
// ---------- the head ----------
WSP.dkrampus=dH('dgoat',{g1:[.22,.14,.235,.265],hd:[48,25],clay:sCl({c:[.214,.206,.208],k:[.13,.112,.142],kx:.104,ky:-.076,m:[.08,.062,.094],my:-.1,mz:.186,add:[[[0,-.162,.118],[.054,.038,.066],{k:.055}],[[0,-.02,.19],[.04,.05,.05],{k:.05}]]}),
 eye:sEye(.117,.004,.082,{up:.004,upF:.011}),mouth:{x:0,y:-.139,w:.066,h:.06,flat:.35,up:dUp},brow:{x:.122,y:.103,w:.062,h:.042,tilt:-10,flat:.3},blush:{x:.186,y:-.088,w:.042,h:.027,flat:0},jaw:[0,-.1,.08],jawA:.5,
 paint(c,x,y,z){sWash(c,x,y,z,{low:0,top:.15});const a=Math.abs(x),f=mfIn(a,y,0,-.03,WHI?.2:.235,WHI?.17:.2)*wkSm(-.02,.06,z),L=c.fc||(c.fc=wkHex(c.L.face)),E=c.fe||(c.fe=wkMul(c.L.face,.8));WV[3]=0;wkMix(5,L,wkSm(.4,.56,f));wkMix(8,L,1);
  wkMix(5,c.lt,.5*wGs(Math.hypot((a-.05)/.05,(y-.02)/.09),1)*wkSm(.08,.14,z));wkMix(5,E,.5*wkSm(.05,.15,y)*wkSm(.45,.6,f));if(!WHI&&z>.08&&Math.hypot(x/.105,(y+.104)/.078)<1.15)wkMix(5,c.lt,1);wkMix(5,E,.75*wGs(Math.hypot((a-.12)/.075,(y+.078)/.022),1)*wkSm(.05,.12,z))},
 ears(h,c){for(const s of WS)hoEar(h,c,s,[[0,0,0],[.08,.0,-.004],[.16,-.03,.004],[.235,-.1,.02]],{lon:82,lat:10,w:[.04,.06,.052,.014],th:.032,rd:.18,in:.95,cup:.42,up:[-.06,.35,1],nu:15,nv:6,m:wkMat(c.L.fur,'fur',{c2:c.L.earIn,lit:WLF,s:-.3,z:.6,g:.4})})},
 extra(h,c){const L=c.L,lt=mfM(c,L.light);mfFelt(h,mfOv(0,-.104,.098,.07,0,.93),[0,-.104],lt,{n:28,far:7,th:WHI?.0068:.0095,st:L.seam||'#a98672',sk:.88});mfQ(.42,()=>sNose(h,c,{y:-.062,w:.04,h:.028,d:.034}));
  kcHorns(h,c);kcMane(h,c);kcFace(h,c)}});
// the horn: path in head units from its root
const KCH=[[0,0,0],[.02,.09,-.012],[.056,.18,-.04],[.112,.262,-.066],[.186,.318,-.07],[.268,.325,-.045],[.326,.27,-.008],[.324,.19,.018]];
const kcHP=(h,s)=>{const p=h.pt(s*27,58,-.035);return KCH.map(q=>[p[0]+s*q[0]*1.12,p[1]+q[1]*1.12,p[2]+q[2]*1.12])},kcAt=(Q,t)=>wkCR(Q,t,[0,0,0]);
const kcHorns=(h,c)=>{const L=c.L,m=wkMat(L.horn,'felt',{c2:L.horn2,g:.3,s:-.05,lit:WLF}),br=wkMat('#eab84c','felt',{g:.1,s:.8,lit:.34});for(const s of WS){const Q=kcHP(h,s);
   mfQ(1,()=>wkTube(Q,Array.from({length:9},(_,i)=>wL(.071,.031,i/8)),m,{nu:WHI?7:3,nm:WHI?7:3,nv:WHI?18:30,mv:5,up:[0,0,1],c0:0,c1:0,f:WHI?(u,t)=>1+.085*Math.sin(t*9*6.283)*(1-t*.5):null,g:(u,t)=>{WV[4]=WHI?.84+.16*Math.sin(t*9*6.283+.6):.94;wkMix(5,m.c2,wkSm(.3,1,t))}}));
   // the brass cap
   const a=Q[6],b=Q[7],T=t=>[wL(a[0],b[0],t),wL(a[1],b[1],t),wL(a[2],b[2],t)];if(!WHI)kcOct(T(.75),[.045,.055,.045],br);else mfQ(1,()=>wkTube([T(.3),T(.32),T(.5),T(.52),T(1.0),T(1.3)],[.034,.049,.049,.042,.038,.013],br,{nu:7,nm:7,ts:[0,.2,.4,.6,.8,1],nv:2,mv:2,c1:1,c0:0,up:[0,0,1]}))}};
// the mane: rows of locks brushed away from the face, longest at the jaw, all the way round the back of the head
const kcMane=(h,c)=>{const L=c.L,m=wkMat(L.fur,'hair',{c2:L.tip,g:.45,s:-.3,z:.34,lit:WLF}),A0=b=>{const k=Math.cos(b);return WD*(k>0?wL(72,57,k*k):wL(72,84,k*k))},Ln=b=>WD*(34-6*Math.max(0,-Math.cos(b))),F=(ad,lk,dr,z1)=>(b,t,d)=>{const a=Math.min(3.14,A0(b)+ad*WD*(1+.25*Math.cos(b))+Ln(b)*lk*t),s=Math.sin(a),x=s*Math.sin(b),y=s*Math.cos(b),z=Math.cos(a),r=h.hit(x,y,z)+d;WV[0]=h.O[0]+x*r;WV[1]=h.O[1]+y*r-dr*t*t*(1-.8*Math.max(0,Math.cos(b)));WV[2]=h.O[2]+z*r-(z1||0)*t};
  wBone=c.J(2);for(const [ad,lk,dr,n,k,li,sd,tp,bs] of WHI?[[45,1.0,.03,11,3,.045,7,.4,.84],[23,1.1,.04,15,3,.05,5,.5,.72],[0,1.1,.03,17,3,.05,2,.8,.5]]:[[34,1.9,.05,6,2,.05,5,.35,.7],[0,1.35,.05,9,2,.06,2,.7,.6]])kcFringe(F(ad,lk,dr,.01),m,{n,fn:n,k,lift:li,sd,ph:sd===7||sd===2?.5:0,c:h.O,lean:.12,tip:tp,bs});
  // the middle of the back: a few locks that simply hang down
  if(WHI)for(const [la,l,w,q] of [[-14,44,.62,0],[12,50,.8,1],[42,54,.85,2]])kcFringe((b,t,d)=>{const p=h.pt(180-b*57.3,la-l*t,d);WV[0]=p[0];WV[1]=p[1];WV[2]=p[2]},m,{n:4,a0:-w-(q%2)*.1,a1:w-(q%2)*.1+.1,lift:.05,sd:12+q,c:h.O,lean:.15,tip:.7,bs:.66})};
const kcLids=(h,c)=>{const E=WSP.dkrampus.eye,k=c.L.lid;if(!k)return;const m=wkMat(c.L.lidC||wkMul(c.L.face,.72),'felt',{g:.12,s:-.2,lit:WLF}),W=E.w*.83,H=E.h*.98;for(const s of WS){const on=sOn(h,s*E.x,E.y,E.flat);wkGrid(WHI?9:3,WHI?3:1,(u,v,i,j)=>{const x=(u*2-1)*.9,top=Math.sqrt(Math.max(0,1-x*x)),lo=wL(1-2*k,1-2*k-.16,(x*s+1)/2)-.10*(1-x*x),y0=Math.min(top,lo),q=WHI?[0,.12,.6,1][j]:j,p=on(x*W*1.15,wL(y0,top*1.09+.03,q)*H,WHI?[.0095,.0165,.0155,.002][j]:.019),n=h.nr(p);for(let e=0;e<3;e++){WV[e]=p[e];WV[14+e]=n[e]}WV[4]=[.62,.95,1,.96][j]},m,{c:h.O,nrm:1})}};
const kcFace=(h,c)=>{kcLids(h,c);const L=c.L,m=wkMat(L.fur,'hair',{c2:L.tip,g:.45,s:-.3,z:.34,lit:WLF}),gy=wkMat(L.grey,'hair',{c2:'#fff6ea',g:.35,s:-.3,z:.3,lit:.42});
  // locks over the brow, parted like an old gentleman's, one of them grey
  for(const [P,w,q] of [[[[5,72,-.02],[13,58,.03],[32,39,.018]],.048,m],[[[-4,72,-.02],[-11,57,.034],[-28,37,.02]],.048,gy],[[[-13,74,-.02],[-26,58,.026],[-45,42,.014]],.036,m]])if(WHI||w>.04)sLock(h,q,P,w*(WHI?1:1.3),.034,{pw:1.3,far:1,nu:9});
  // a forked beard: one end each side of the tongue
  for(const s of WS){const y0=-.15,z0=.15;wkTube([[s*.045,y0+.02,z0-.02],[s*.064,y0-.04,z0+.004],[s*.078,y0-.1,z0+.012],[s*.096,y0-.165,z0+.036]],WHI?sRnd(.04,.03,1.15):[[.034,.026],[.044,.03],[.008,.008]],m,{nu:WHI?11:18,nm:4,nv:3,ts:[0,.25,.5,.75,.9,1],mv:WHI?3:1,up:[0,0,1],c0:0,c1:WHI,g:(u,t)=>{WV[4]=.8+.2*t;wkMix(5,gy.c,wkSm(.35,.9,t))}})}
  // long side whiskers
  if(WHI)for(const s of WS)for(const [A,M1,B,w] of [[[70,-14,-.02],[82,-26,.03],[92,-44,.06],.046],[[56,-30,-.02],[66,-44,.024],[74,-62,.05],.042]])wkTube([h.pt(s*A[0],A[1],A[2]),h.pt(s*M1[0],M1[1],M1[2]),h.pt(s*B[0],B[1],B[2])],sRnd(w,.03,1.15),m,{nu:10,nv:3,ts:[0,.25,.5,.75,.9,1],mv:3,up:h.nr(h.pt(s*A[0],A[1])),c0:0,c1:0,soft:h.O,g:(u,t)=>{wkMix(5,gy.c,.8*wkSm(.35,1,t));WV[4]=.86+.14*t}});
  // two small teeth that look out beside the tongue
  if(WHI){const w=wkMat('#fff6e2','felt',{g:0,s:.3,lit:.5});for(const s of WS){const p=h.front(s*.052,-.146,.004);wkTube([[p[0],p[1]+.012,p[2]-.006],[p[0],p[1]-.008,p[2]+.004],[p[0]-s*.002,p[1]-.032,p[2]+.004]],[[.0145,.009],[.013,.008],[.002,.002]],w,{nu:9,nv:3,mv:2,up:[0,0,1],c1:1})}}
  kcTongue(h,c);
  // his candle: an old tree candle on a brass clip, on the horn of his right side; the wreath hangs on the other
  kcCandle(kcHP(h,-1),c);kcWreath(kcHP(h,1),c)};
// ---- the tongue: two own joints, hangs from the jaw, so it swings when he talks and walks
const kcTongue=(h,c)=>{const p=h.front(0,-.146,-.012),hs=c.L.hs,P=[[0,.012,-.026],[0,.012,.02],[-.003,-.024,.052],[-.012,-.092,.05],[-.018,-.16,.036],[-.008,-.218,.034],[.016,-.26,.05],[.04,-.274,.08]].map(q=>[p[0]+q[0],p[1]+q[1],p[2]+q[2]]),m=wkMat(c.L.tongue,'felt',{c2:wkMul(c.L.tongue,.72),g:.08,s:.3,lit:.42}),y1=c.hd[1]+(p[1]-.13)*hs;
  wBone=(x,y)=>{WB[0]=26;WB[1]=27;WB[2]=wkSm(y1+.09,y1-.09,y)};
  wkTube(P,[[.026,.013],[.036,.018],[.042,.0205],[.043,.0205],[.0435,.02],[.0435,.019],[.041,.017],[.024,.012]],m,{nu:WHI?18:3,nm:WHI?8:3,nv:WHI?18:30,mv:WHI?9:4,up:[0,0,1],c0:0,c1:1,g:(u,t,s,k)=>{WV[4]=.9+.1*s;if(WHI)wkMix(5,m.c2,.9*wkSm(.34,.06,Math.abs(k))*wkSm(0,.4,s)*wkSm(.05,.2,t)*wkSm(.95,.75,t))}});wBone=c.J(2)};
const kcCandle=(Q,c)=>{const p=kcAt(Q,.5),M=wkX([p[0],p[1]+.04,p[2]]),br=wkMat('#eab84c','felt',{g:.1,s:.8,lit:.4}),w=wkMat('#fff3d6','felt',{g:.05,s:.2,lit:.55}),f=wkMat('#ffc850','felt',{c2:'#ff8a30',g:0,s:0,lit:1});mfQ(1,()=>{
  if(WHI)wkLathe([[.015,-.035,.75],[.05,-.004,.9],[.058,.01,1],[.0,.004,.9]],br,{nu:11,m:M});wkTube([[0,0,0],[0,.1,0]],WHI?[.023,.02]:[.032,.028],w,{nu:WHI?7:3,nm:3,nv:1,mv:1,m:M,c1:WHI?1:0});
  if(!WHI){kcOct([0,.15,0],[.03,.055,.03],f,{m:M});return}wkTube([[0,.106,0],[0,.134,0],[.002,.162,0],[0,.2,0]],[.008,.02,.0155,.002],f,{nu:WHI?7:4,nm:4,nv:WHI?4:2,mv:2,m:M,c0:0,c1:0,g:(u,t)=>{wkMix(5,f.c2,wkSm(.35,0,t))}})})};
// the wreath: a ring of fir, its needles in two rows of locks (outwards and inwards), berries of felt
const kcWreath=(Q,c)=>{const p=kcAt(Q,.175),a=kcAt(Q,.12),b=kcAt(Q,.23),d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.lerp(new THREE.Vector3(.3,1,.95),.72).normalize()),M=new THREE.Matrix4().makeRotationFromQuaternion(q).setPosition(p[0]+.02,p[1]+.012,p[2]+.02),g=wkMat('#3f7f55','hair',{c2:'#8cc47c',g:.5,s:-.3,z:.2,lit:.3}),r=wkMat('#e0483e','felt',{g:.1,s:.6,lit:.4}),R=.087;
  if(!WHI){wkGrid(6,2,(u,v,i,j)=>{const a=u*W1TP,k=[-.03,.058,-.03][j];WV[0]=Math.sin(a)*(R+k);WV[2]=Math.cos(a)*(R+k);WV[1]=[-.034,0,.036][j];wkMix(5,g.c2,.35)},g,{w:1,m:M,c:[0,-.1,0]});kcOct([0,.02,R+.05],[.055,.04,.03],r,{m:M});return}
  mfQ(1,()=>{const n=13;wkGrid(n*2,4,(u,v,i,j)=>{const a=u*W1TP,pk=i%2,e=-v*W1TP+1.2,k=[.028,.045,.042,.028,.028][j]*(1+(pk?[.1,.65,.65,.2,.1][j]:-[.05,.1,.1,0,.05][j])),t=(pk?.1:0)*Math.cos(e);WV[0]=Math.sin(a+t)*(R+k*Math.cos(e));WV[2]=Math.cos(a+t)*(R+k*Math.cos(e));WV[1]=k*Math.sin(e);wkMix(5,g.c2,pk*.85*wkSm(.03,.07,k));WV[4]=.74+.26*wkSm(-.5,.8,Math.sin(e)+.4*Math.cos(e))},g,{w:1,m:M,c:null});
   for(const [a,e] of [[.62,1.0],[.9,.7],[2.0,.7],[-1.3,.8],[-1.58,1.1]])wkBall([Math.sin(a)*(R+.036*Math.cos(e)),.036*Math.sin(e)+.002,Math.cos(a)*(R+.036*Math.cos(e))],.02,r,{nu:5,nv:3,m:M});
   kcBow(M.clone().multiply(wkX([-.0,.012,R+.058],[-.25,0,0])),.72,r)})};
// ---------- the body ----------
// legs in long shaggy fur: a plain leg and rows of locks round it, longest over hoof and paw
WG.kcLegs=(c,o)=>{const m=M9(o.c,'fur',{c2:o.c2,g:.4,s:-.35,z:.5,lit:.16}),b=M9(wkMul(o.c,.92),'fur',{c2:o.c2,g:.4,s:-.35,z:.5,lit:.16});for(const s of WS){const A=c.leg(s),F=w1Limb(A,T=>c.legR(T,.004));wBone=c.Lg(s);
  for(const [T,l,n,li,bs] of WHI?[[.22,.3,6,.03,.62],[.42,.24,7,.034,.62],[.58,.21,7,.036,.62],[.73,.22,7,.04,.62]]:[[.3,.46,4,.05,.7],[.64,.4,4,.07,.7]]){wBone=c.Lg(s);kcFringe((a,t,h)=>F(a,Math.min(1.0,T+l*t),h),T<.3?b:m,{n,fn:n,lift:li,sd:T*50+s,ph:(T*10|0)%2*.5,c:wkCR(A,T+.05,[0,0,0]),lean:.5,tip:.6,bs})}}};
// chest and belly: rows of the same locks, only where the coat is open
WG.kcChest=(c,o)=>{const m=M9(o.c,'fur',{c2:o.c2,g:.4,s:-.35,z:.5,lit:.16}),S=c.S,w=o.w||.9;wBone=c.C(.93);
  (WHI?[[2.9,.5],[2.25,.48],[1.65,.46],[1.05,.5]]:[[2.7,.7],[1.5,.8]]).forEach(([v0,l],r)=>{const y0=c.y(v0);kcFringe((a,t,h)=>{const y=y0-l*t*.62;S.pt(a,Math.max(y,S.y0+.01),h);WV[1]=y},m,{n:4,fn:3,k:4,a0:-w,a1:w,lift:.045,sd:r+3,ph:0,c:[0,y0-.1,0],lean:.16,tip:.6,bs:.62})})};
// the tail coat: short and cut away in front, two long tails behind. Worn wine-red cord, darker velvet collar and cuffs, brass buttons in pairs
WG.kcCoat=(c,o)=>{const S=c.S,B=c.B,yN=B.neck[0]-.012,m=w1Mt(o.c,o.t||'cord',{g:.5,s:-.2,z:.4,lit:.12}),d=w1Mt(o.col,'felt',{g:.3,s:-.45,lit:.12}),br=w1Mt('#e2ab48','felt',{g:.2,s:.8}),yw=c.y(.86),yv=c.y(1.5),off=.03,th=.018,e=y=>.3+.2*wkSm(yv,yw,y)+.42*Math.pow(wkSm(yv,yN,y),1.1),hem=a=>{const q=a>W1PI?W1TP-a:a;return yw-.05*wkSm(.6,1.6,q)+.03*wkSm(.9,.5,q)},fo=(a,y)=>.02*wkSm(c.y(1.5),yw,y)+.004*Math.sin(a*5)*wkSm(c.y(1.6),yw,y),of=w1Shell(c,m,{y0:hem,y1:yN,e,off,th,fo,nu:24,nv:8,mu:5});w1Out(c,of,off+th);
  // the two tails
  const yt=o.tail||.33;for(const s of WS){wBone=c.C(.93);const T=(a,b,f)=>{const v=1-b,q=wL(wL(.5,1.36,Math.pow(v,1.05)),wL(3.13,2.86,wkSm(.1,1,v)),a),rd=v>.86?Math.sqrt(Math.max(0,1-Math.pow((v-.86)/.14,2))):1,A=wL(2.3,q,.25+.75*rd),y=wL(yt,c.y(1.06),b);S.pt(s*A,Math.max(y,c.y(-.2)),f+.03+.02*wkSm(0,.3,v)+(o.fl||.1)*Math.pow(v,1.5)+.012*Math.sin(A*7+v*3)*v);WV[1]=y;WV[4]=1-.08*v};wkPanel(9,WHI?12:9,T,.022,.016,m,{mu:WHI?4:2,mv:2,c:[0,.8,0]});
   if(WHI&&s<0){T(.2,.46,.046);const p=[WV[0],WV[1],WV[2]];patch9(wkX(p,[-.12,-.86,.1]),.125,.125)}}
  if(WHI){wBone=c.T;for(const s of WS)kcDot(S.on(s*2.62,c.y(1.02),of(s*2.62,c.y(1.02))+.014),.028,br)}
  wBone=c.T;mfQ(.45,()=>w1Lapel(c,d,{e,yb:yv-.03,yt:yN-.1,w:.135,rise:.05,of}));
  // the collar stands up behind the mane
  mfQ(.4,()=>gCollar(c,d,{gap:.74,edge:.085,pt:.02,stand:.05,off:off+th+.006,th:.018,open:.1,nu:26}));
  mfQ(.38,()=>{for(const s of WS)w1Slv(c,s,m,{ease:.022,end:.9,cuff:null,fold:.008,elbow:null})});
  // wide turned cuffs of loden
  for(const s of WS){const q=c.armR(.88,.03);wBone=c.A(s);mfQ(1,()=>wkCuff(c.arm(s),.865,q,.105,.016,d,{nu:WHI?9:4,nm:4}))}
  wBone=c.T;if(WHI)for(const s of WS)for(let i=0;i<2;i++){const y=c.y(1.02+i*.2),a=s*(e(y)+.11);kcDot(S.on(a,y,of(a,y)),.026,br)}
  // fur looks out at the cuffs
  if(WHI){const fm=M9(c.L.fur,'fur',{c2:c.L.tip,g:.4,s:-.3,z:.5});for(const s of WS){const A=c.arm(s),F=w1Limb(A,T=>c.armR(T,.004));wBone=c.A(s);kcFringe((a,t,h)=>F(a,.87+.2*t,h),fm,{n:6,lift:.035,sd:s+9,c:wkCR(A,.95,[0,0,0]),lean:.4,tip:.6})}}};
// a chain hung like a watch chain, with bells
const kcBell=(p,r,m,dk)=>{if(!WHI){kcOct(p,[r*1.15,r*1.15,r],m);return}wkBall(p,[r,r,r],m,{nu:WHI?9:4,nv:WHI?6:3});if(WHI){wkGrid(9,1,(u,v,i,j)=>{const a=u*W1TP,q=r*1.09;WV[0]=p[0]+Math.sin(a)*q;WV[2]=p[2]+Math.cos(a)*q;WV[1]=p[1]+(j-.5)*.2*r;WV[4]=.8+.3*j},m,{w:1,c:p});wkBall([p[0],p[1]-r*.52,p[2]+r*.76],[r*.36,r*.13,r*.2],dk,{nu:5,nv:3,r:[.5,0,0]})}};
const kcChain=(c)=>{const S=c.S,br=M9('#e8b44a','felt',{g:.1,s:.85,lit:.22}),dk=M9('#3a2a2e','felt',{g:.1}),ya=c.y(1.52),yb=c.y(1.1),n=11,P=[];wBone=c.T;for(let i=0;i<=n;i++){const u=i/n*2-1,a=u*.62,y=wL(yb,ya,Math.pow(Math.abs(u),2));P.push(S.P(a,y,.088-.012*u*u))}mfQ(1,()=>{const L=15;wkTube(P,.0135,br,{nu:WHI?4:3,nm:3,nv:WHI?L*2:20,mv:4,c0:0,c1:0,f:WHI?(u,t)=>Math.round(t*L*2)%2?1.5:.55:null});for(const [i,r] of WHI?[[1.6,.046],[5.5,.062],[9.4,.046]]:[[1.6,.06],[5.5,.074],[9.4,.06]]){const q=kcAt(P,i/n);kcBell([q[0],q[1]-r*1.1,q[2]+.024],r,br,dk)}})};
// ---------- hoof and paw ----------
WFO.kcFeet=(c,s,m)=>{const x=s*(c.B.hip[0]+(c.B.kx||0)),L=c.L,fm=M9(L.fur,'fur',{c2:L.tip,g:.4,s:-.35,z:.5,lit:.16}),F=w1Limb([[x,.44,-.01],[x,.1,-.01]],()=>[.09,.1]);wBone=c.Ft(s);
  if(s<0){const M=wkX([x,0,.03],[0,s*.1,0],1.26),hf=M9(L.hoof,'felt',{c2:wkMul(L.hoof,1.6),g:.12,s:.6});// the hoof: a cone cut in two
   mfQ(1,()=>wkBall([0,.088,.02],[.1,.098,.14],hf,{nu:WHI?15:5,nv:WHI?6:3,box:.86,m:M,f:()=>{const t=wkSm(.09,-.09,WV[1]);WV[0]*=.7+.36*t;WV[2]=WV[2]*(.7+.34*t)+.012*t;if(WV[1]<-.087)WV[1]=-.087;if(!WHI)return;const k=wGs(WV[0],.024)*wkSm(-.02,.07,WV[2]);WV[2]-=.1*k;WV[1]-=.0*k;WV[4]=1-.72*k;WV[3]=0;wkMix(5,hf.c2,.6*wkSm(-.06,.06,WV[1])*(1-k))}}))}
  else{const M=wkX([x,0,.03],[0,s*.12,0],1.1),pm=M9(L.paw,'fur',{c2:L.light,g:.35,s:-.3,z:.5}),cl=M9('#f6e9d2','felt',{g:0,s:.4,lit:.1});mfQ(1,()=>{wkBall([0,.075,.0],[.118,.085,.165],pm,{nu:WHI?12:5,nv:WHI?6:3,box:.92,m:M,f:()=>{if(WV[1]<-.074)WV[1]=-.074}});if(!WHI)return;for(const [a,r] of [[-.62,.047],[-.21,.054],[.21,.054],[.62,.047]]){const X=Math.sin(a)*.13,Z=.025+Math.cos(a)*.155;wkBall([X,.052,Z],[r,r*.98,r*1.1],pm,{nu:7,nv:4,m:M});wkTube([[X*1.06,.05,Z+r*.8],[X*1.14,.016,Z+r*1.42]],[.02,.007],cl,{nu:4,nm:4,nv:1,mv:1,m:M,up:[1,0,0],c1:0})}})}
  kcFringe((a,t,h)=>{F(a,t*(s>0?.95:.72),h+(s>0?.03:.014)*t);if(WV[2]>-.01)WV[2]+=.05*t*t},fm,{n:7,fn:4,lift:.045,sd:s+20,c:[x,.25,0],lean:.3,tip:.7,bs:.6})};
// ---------- on his back: a tall willow basket; coal for show, and what is really in it ----------
const kcBasket=c=>{const X=c.L.xj[2].at,M=wkX(X,[.06,0,0]),wi=M9('#c08e56','straw',{c2:'#8a5f36',z:.32,s:-.1,g:1}),rm=M9('#9a6b3c','straw',{c2:'#c99a60',z:.2,g:.9}),co=M9(c.L.coal,'felt',{c2:'#8d8396',g:.1,s:.75});wBone=c.J(28);
  mfQ(1,()=>{wkLathe(WHI?[[.0,-.36,.5],[.115,-.36,.75],[.14,-.18,.92],[.178,.04,1],[.2,.2,1],[.17,.2,.6]]:[[.115,-.36,.75],[.2,.2,1]],wi,{nu:WHI?14:5,m:M,e:[1.22,.84]});
  if(WHI)for(const [y,r] of [[.2,.198]])wkTube(Array.from({length:13},(_,i)=>{const a=i/12*W1TP;return[Math.sin(a)*r*1.22,y,Math.cos(a)*r*.84]}),y===.2?.022:.015,rm,{nu:4,nm:4,nv:13,m:M,up:[0,1,0],c0:0,c1:0,rot:1});
  // coal: broken lumps with a shine
  for(const [x,y,z,r,sd] of WHI?[[-.11,.215,.02,.09,1],[.03,.235,-.03,.1,2],[.135,.215,.01,.085,3],[-.02,.22,.07,.07,6]]:[])kcCoal(M,[x,y,z],r,co,sd);if(!WHI)kcOct([0,.19,0],[.25,.13,.17],co,{m:M});
  // a striped sock that somebody will find one morning
  if(WHI){const st=M9('#fff3dc','breton',{c2:'#d9483f',z:.16,g:.4});wkTube([[.17,.16,-.05],[.21,.3,-.06],[.225,.36,-.05],[.275,.4,-.03]],[.042,.042,.046,.034],st,{nu:7,nv:4,m:M,c1:1})}})};
// a lump of coal: flat broken faces, each in its own grey
const kcCoal=(M,p,r,m,sd)=>{const n=5,X=wkX(p,[sd,sd*2.1,sd*.7]),R=[[.5,-.82],[1,-.28],[.92,.4],[.42,.86]].map(([q,y],j)=>Array.from({length:n},(_,i)=>{const a=(i+(j%2)*.5+.5*kcRn(i+j*7,sd))/n*W1TP,k=q*(.84+.34*kcRn(i*3+j,sd+2));return[Math.sin(a)*r*k,(y+.2*(kcRn(i+j*5,sd+4)-.5))*r,Math.cos(a)*r*k]})),f=(A,B,C,D,k)=>wkGrid(1,1,(u,v,i,j)=>{const q=[[A,B],[D,C]][j][i];for(let e=0;e<3;e++)WV[e]=q[e];WV[4]=.8+.2*k;wkMix(5,m.c2,.42*k*k)},m,{m:M.clone().multiply(X),c:[0,0,0]});
 for(let j=0;j<3;j++)for(let i=0;i<n;i++)f(R[j][i],R[j][(i+1)%n],R[j+1][(i+1)%n],R[j+1][i],kcRn(i*3+j,sd+7));for(const j of [0,3]){f(R[j][0],R[j][1],R[j][2],R[j][3],kcRn(j,sd));f(R[j][0],R[j][3],R[j][4],R[j][4],kcRn(j,sd))}};
const kcStraps=c=>{if(!WHI)return;const le=M9('#8a5836','leather',{g:.6,s:.1}),yN=c.B.neck[0]-.012,of=c.x.out+.012;wBone=c.T;for(const s of WS)gStrip(c,[[s*1.9,yN-.07],[s*1.45,yN-.05],[s*1.08,yN-.12],[s*.98,c.y(1.9)],[s*1.08,c.y(1.4)],[s*1.45,c.y(1.16)]],.042,.013,of,le,{n:15,rot:1})};
// ---------- tail: long and thin with a tuft ----------
WTL.kcTail=(c,o)=>{const q=c.B.tail,m=M9(c.L.fur,'hair',{c2:c.L.tip,s:-.3,g:.4,z:.3}),R=WHI?[.036,.032,.028,.026,.024,.022,.05,.064,.04,.004]:[.034,.026,.024,.07,.01],P=WHI?[[0,.02,.07],[.03,-.12,-.09],[.1,-.36,-.2],[.2,-.51,-.24],[.31,-.52,-.24],[.38,-.43,-.235],[.41,-.33,-.23],[.415,-.24,-.23],[.39,-.15,-.225],[.34,-.08,-.22]]:[[0,.02,.07],[.1,-.36,-.2],[.31,-.52,-.24],[.415,-.27,-.23],[.34,-.08,-.22]];wBone=c.Tl;mfQ(1,()=>wkTube(P.map(p=>[p[0],q[0]+p[1],q[1]+p[2]]),R,m,{nu:WHI?6:3,nm:3,ts:Array.from({length:14},(_,i)=>i/13),nv:4,mv:4,c1:0,c0:0,up:[0,0,1],g:(u,t)=>{wkMix(5,m.c2,.8*wkSm(.75,1,t));WV[4]=.9}}))};
// ---------- in his hands ----------
// the birch bundle, held like a bunch of flowers, a red bow round it
const kcBirch=(c,s)=>{const M=T9(c,s,[0,.0,.0],[.06,0,-.38*s]),w=M9('#a9734f','hair',{c2:'#e0b48c',g:.6,s:-.1,z:.2}),r=M9('#d8453c','felt',{g:.15,s:-.05,lit:.12});
  const T=WHI?[[-.42,.42,.0],[-.28,.57,.04],[-.13,.65,-.03],[.02,.68,.03],[.17,.62,-.02],[.33,.5,.03]]:[[-.34,.52,0],[.0,.7,0],[.3,.55,0]];mfQ(1,()=>{wkTube([[0,-.2,0],[0,-.03,0],[0,.12,0],[0,.32,0]],[[.05,.045],[.038,.034],[.045,.04],[.085,.05]],w,{nu:WHI?9:3,nm:3,nv:WHI?5:13,mv:2,m:M,c0:0,c1:0,up:[0,0,1],f:WHI?(u,t)=>1+.14*Math.sin(u*50):null});T.forEach(([a,l,z],i)=>{const S=Math.sin(a),k=Math.cos(a),X=t=>[S*l*t*(1+.25*t),.1+k*l*t,z*t];wkTube([[S*.02,.08,0],X(.5),X(1)],WHI?[.0135,.011,.004]:[.03,.026,.012],w,{nu:3,nm:3,nv:WHI?2:6,mv:WHI?2:1,m:M,up:[0,0,1],c0:0,c1:0});if(WHI)for(const [t,e] of [[.5,1],[.72,-1]]){const p=X(t),b=a+e*.5,l2=.14;wkTube([p,[p[0]+Math.sin(b)*l2,p[1]+Math.cos(b)*l2,p[2]+.01]],[.0085,.003],w,{nu:3,nm:3,nv:1,mv:1,m:M,up:[0,0,1],c0:0,c1:0})}});
   if(WHI){wkCuff([[0,.09,0],[0,.15,0]],.5,[.05,.044],.055,.012,r,{nu:9,m:M});kcBow(M.clone().multiply(wkX([0,.12,.062])),1.25,r)}else kcOct([0,.12,.03],[.13,.07,.06],r,{m:M})})};
// a lump of coal with a ribbon round it, held out like a present
const kcGift=(c,s)=>{const M=T9(c,s,[0,.045,.02],[.05,.2,0]),co=M9(c.L.coal,'felt',{c2:'#9a90a4',g:.1,s:.8}),r=M9('#d8453c','felt',{g:.15,s:-.05,lit:.12});mfQ(1,()=>{if(!WHI){kcOct([0,0,0],[.1,.095,.095],co,{m:M});return}kcCoal(M,[0,0,0],.098,co,2);{wkGrid(10,1,(u,v)=>{const a=u*W1TP;WV[0]=Math.sin(a)*.096;WV[1]=Math.cos(a)*.09;WV[2]=(v-.5)*.03},r,{w:1,m:M,c:[0,0,0]});kcBow(M.clone().multiply(wkX([0,.1,.0],[-.3,0,0])),1.1,r)}})};
