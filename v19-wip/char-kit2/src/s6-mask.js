// ==== s6-mask: heads, tails and hats of team mask: Basil (fox), Rowan (red panda), Otis (badger), Tabitha (cat), Pearl (possum). Helpers begin with ma ====
// colours points that are already drawn: from point v0 on, f(x,y,z) in head units gives [colour,strength]
const maTint=(v0,f)=>{for(let k=v0;k<wn;k++){const q=f((wP[k*3]-WO[0])/WO[3],(wP[k*3+1]-WO[1])/WO[3],(wP[k*3+2]-WO[2])/WO[3]);if(!q||q[1]<=0)continue;const c=wkHex(q[0]);for(let e=0;e<3;e++)for(const A of [wC,wM])A[k*4+e]+=(c[e]*255-A[k*4+e])*Math.min(1,q[1])}};
// the far version has fewer folds and comes out a shade darker: lift everything drawn so far by k
const maFar=k=>{if(!WHI)maTint(0,()=>['#fff6ea',k])};
// whiskers: L = [[x,y,length,drop],...]
const maWhisk=(h,L,col,w)=>{if(!WHI)return;const m=wkMat(col,'felt',{g:0,lit:WLF});for(const s of WS)for(const [x,y,l,d] of L){const P=[0,.5,1].map(t=>h.front(s*(x+l*t),y+d*t+.006*Math.sin(t*3.14),.0035+.02*t*t));wkTube(P,[w||.0034,w||.0034,.0016],m,{nu:3,nv:3,up:[0,0,1]})}};
// the nose of the kit with a round outline whatever the rest of the person costs
const maNose=(h,c,o)=>{if(!WHI)return sNose(h,c,o);const m=wkMat(c.L.nose||'#3a2626','felt',{g:.1,s:.75}),p=h.front(0,o.y,-.004);mfQ(1,()=>wkBall(p,[o.w,o.h,o.d],m,{nu:16,nv:9,r:[-.18,0,0],f:()=>{const y=WV[1]/o.h;WV[0]*=1+.34*y*(o.tri==null?1:o.tri);WV[4]=.86+.14*wkSm(-1,.4,y)}}))};
// a puff on both sides: [[root],[middle],[tip],width,tip colour]
const maPuffs=(h,m,paint,L)=>{if(!WHI)L=L.slice(0,1);for(const s of WS)for(const [A,M,B,w,tp] of L)sPuff(h,m,paint,[A[0]*s,A[1],A[2]],[B[0]*s,B[1]-(WHI?0:5),B[2]],w*(WHI?1:1.35),.03,{mid:[M[0]*s,M[1],M[2]],tip:tp,pw:3,nu:14})};
// a strip of linen round the head. la latitude, w half width in degrees, ro pi tilt of the loop, of height
const maWrap=(h,m,la,w,ro,pi,of,o)=>{const cr=Math.cos(ro*WD),sr=Math.sin(ro*WD),cp=Math.cos(pi*WD),sp=Math.sin(pi*WD),J=WHI?[[-1,-.003,.5],[-.93,1,.86],[-.6,1.15,1],[.6,1.15,1],[.93,1,.9],[1,-.003,.5]]:[[-1,1,.95],[1,1,1]],n=WHI?(o&&o.n)||30:9;wkGrid(n,J.length-1,(u,v,i,j)=>{const a=u*sT,q=J[j],l=(la+w*q[0]*(1+.1*Math.sin(a*2+la)))*WD,x0=Math.sin(a)*Math.cos(l),y0=Math.sin(l),z0=Math.cos(a)*Math.cos(l),x=x0*cr-y0*sr,y1=x0*sr+y0*cr,y=y1*cp-z0*sp,z=y1*sp+z0*cp,r=h.hit(x,y,z)+(q[1]>0?of*q[1]:q[1]);WV[0]=h.O[0]+x*r;WV[1]=h.O[1]+y*r;WV[2]=h.O[2]+z*r;WV[4]=q[2];WV[11]=u*6;WV[12]=v*.5},m,{w:1,c:h.O})};
// a loose end of linen: soft waves along the path P, its width always along W (a tube with a turning frame looked like folded paper), a round tip
const maRib=(P,W,w,m,n)=>{const nv=WHI?Math.round(n*1.9):n,q=[0,0,0],a=[0,0,0],b=[0,0,0],L=Math.hypot(...W),e=W.map(v=>v/L);wkGrid(WHI?6:4,nv,(u,v,i,j)=>{wkCR(P,v,q);wkCR(P,Math.max(0,v-.02),a);wkCR(P,Math.min(1,v+.02),b);const N=h2Nm(h2X([b[0]-a[0],b[1]-a[1],b[2]-a[2]],e)),k=u*sT,t=Math.max(0,(v-.9)/.1),R=Math.sqrt(Math.max(0,1-t*t)),x=wPw(Math.cos(k),.7)*w*(.86+.14*Math.sin(v*7+1))*Math.max(.05,R),y=Math.sin(k)*.0078*Math.max(.3,R);for(let c=0;c<3;c++)WV[c]=q[c]+e[c]*x+N[c]*y;WV[4]=.86+.14*Math.cos(v*n*3.14);WV[11]=x/m.z;WV[12]=v*n*.09/m.z},m,{w:1})};
// linen round the upper half of an ear, the end sticks out
const maLin=(o)=>wkMat('#fbefd6','canvas',Object.assign({c2:'#e6d6b2',g:.55,s:-.3,z:.2,lit:WLF},o));
const maEarWrap=(h,c,s,o)=>{const p=h.pt(s*o.lon,o.lat,-.05),d=h2Nm([s*o.d[0],o.d[1],o.d[2]]),l=o.l+.05,P=[0,.34,.68,1].map(t=>[p[0]+d[0]*l*t,p[1]+d[1]*l*t,p[2]+d[2]*l*t]),m=maLin({g:.2,z:.6});wBone=c.J(WJ.ear[1]);const W=t=>wkCR(o.w.map(q=>[q]),t,[0])[0]*Math.sqrt(Math.max(0,1-Math.pow(wCl((t-.6)/.4,0,1),2))),R=WHI?[[.56,.0],[.565,.01],[.68,.012],[.7,.003],[.705,.013],[.83,.013],[.85,.004],[.855,.012],[.97,.012],[1,.0]]:[[.56,.01],[.8,.012],[1,.006]];
 wkSweep(P,R.map(([t,e])=>[t,W(Math.min(t,.985))+e,.032*(t>.9?.8:1)+e]),m,{nu:20,up:[s*-.2,.05,1]});wBone=c.J(2)};
// Rowan's cap: a round station cap, a little too small, sits askew between the ears
WHAT.macap=(c,h,o)=>{const m=M9(o.c,'felt',{g:.5,s:-.2}),bd=M9(o.bd,'felt',{g:.3,s:-.1}),pp=M9(o.pipe,'felt',{g:.1}),vz=M9('#4a4250','felt',{g:.1,s:.7}),r=o.r||.146,M=wkX(o.at||[.012,.186,.012],o.rot||[-.06,0,-.13]);wBone=c.J(2);const nu=WHI?30:8,lift=a=>.03*Math.max(0,Math.cos(a));
 const J=WHI?[[.96,-.03,.7],[1.0,-.028,.9],[1.02,.028,1]]:[[1.0,-.03,.9],[1.02,.03,1]];wkGrid(nu,J.length-1,(u,v,i,j)=>{const a=u*sT,q=J[j];WV[0]=Math.sin(a)*r*q[0];WV[2]=Math.cos(a)*r*q[0];WV[1]=q[1];WV[4]=q[2]},bd,{w:1,m:M,c:[0,0,0]});
 const K=WHI?[[1.0,.02,.7],[1.12,.032,.86],[1.22,.05,1],[1.23,.066,1],[1.15,.084,1],[.9,.098,1],[.5,.106,1],[0,.108,1]]:[[1.0,.02,.8],[1.23,.06,1],[.9,.098,1],[0,.108,1]];wkGrid(nu,K.length-1,(u,v,i,j)=>{const a=u*sT,q=K[j],L=(lift(a)-.012)*wkSm(.02,.08,q[1])*Math.min(1,q[0])+.012*wkSm(.02,.08,q[1]);WV[0]=Math.sin(a)*r*q[0];WV[2]=Math.cos(a)*r*q[0];WV[1]=q[1]+L;WV[4]=q[2]},m,{w:1,m:M,c:[0,.06,0]});
 // peak
 const V=WHI?[[0,0,.7],[1,-.0,.9],[1.02,.007,1],[0,.012,1]]:[[0,0,1],[1,0,1]];wkGrid(WHI?16:4,V.length-1,(u,v,i,j)=>{const a=(u-.5)*2.5,e=Math.pow(Math.max(0,1-Math.pow(Math.abs(u-.5)*2,2.4)),.6),q=V[j],R=r*1.0+q[0]*.092*e;WV[0]=Math.sin(a)*R;WV[2]=Math.cos(a)*R*1.02;WV[1]=-.022+q[1]-q[0]*(.026+.02*Math.cos(a*1.2))*e;WV[4]=q[2]},vz,{m:M,c:[0,-.02+.2,0]});
 if(!WHI)return;wkGrid(nu,5,(u,v)=>{const a=u*sT,b=v*sT,R=r*1.228+.0085*Math.cos(b);WV[0]=Math.sin(a)*R;WV[2]=Math.cos(a)*R;WV[1]=.058+lift(a)*wkSm(.02,.08,.058)+.0085*Math.sin(b);WV[4]=.8+.2*Math.sin(b)},pp,{m:M,c:null});
 wkTube(Array.from({length:7},(_,i)=>{const a=(i/6-.5)*2.1;return[Math.sin(a)*r*1.05,-.012,Math.cos(a)*r*1.05]}),.0085,c.m.brass,{nu:5,nv:6,m:M,up:[0,1,0]});
 // the badge: a brass disc with a red heart of enamel
 const B=M.clone().multiply(wkX([0,.034,r*1.12],[-.35,0,0]));mfQ(1,()=>{wkBall([0,0,0],[.036,.012,.036],c.m.brass,{nu:16,nv:6,m:B,r:[1.57,0,0]});wkBall([0,0,.008],[.022,.008,.022],M9(o.b2||'#c9503f','felt',{s:.6,g:.1}),{nu:12,nv:5,m:B,r:[1.57,0,0]})});};
// headphones on the head: a padded band over the crown behind the ears, two fat cups over the cheeks
WPR.maphones=(c,h,o)=>{const m=M9(o.c,'felt',{s:.35,g:.2}),d=M9(o.d,'felt',{s:.3,g:.2}),k=M9(o.k,'felt',{g:.2});wBone=c.J(2);const Q9=WQN;if(WHI)WQN=1;const P=[];for(let i=0;i<=8;i++){const a=(i/8-.5)*2,la=90-Math.abs(a)*88;P.push(h.pt(a<0?-(o.lon||92):(o.lon||92),la,.012+.02*(1-a*a)))}wkTube(P,WHI?[[.03,.014],[.034,.018],[.03,.014]]:[[.034,.016],[.034,.016]],m,{nu:WHI?8:4,nv:WHI?18:14,mv:5,up:[0,1,.01],c0:0,c1:0});
 for(const s of WS){const p=h.pt(s*(o.lon||92),o.la||-3,.0),n=h2Nm([p[0]-h.O[0],(p[1]-h.O[1])*.4,p[2]-h.O[2]]),M=new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(...n))).setPosition(...p);
  wkLathe(WHI?[[.05,-.012,.7],[.078,-.006,.8],[.088,.014,1],[.078,.03,.95]]:[[.08,-.01,.9],[.086,.02,1]],k,{nu:WHI?20:6,m:M});wkLathe(WHI?[[.07,.024,.7],[.078,.032,.9],[.076,.054,1],[.06,.068,1],[.03,.072,1],[0,.073,1]]:[[.078,.02,1],[.07,.06,1],[0,.072,1]],d,{nu:WHI?20:6,m:M});if(WHI)wkLathe([[.034,.071],[.034,.078],[0,.079]],k,{nu:14,m:M})}WQN=Q9};
Object.assign(WSP,{
 // ---- fox: raccoon clay with a slimmer jaw, a small pointed muzzle, tall ears with dark tips, white cheeks; the long colour edge is a hem
 dfox:dH('sraccoon',{clay:sCl({c:[.236,.196,.21],k:[.15,.106,.15],ky:-.066,m:[.062,.044,.086],my:-.096,mz:.196}),
  eye:sEye(.12,-.006,.08,{up:.0075}),mouth:{x:0,y:-.132,w:.049,h:.054,flat:.35,up:dUp},brow:{x:.122,y:.092,w:.04,h:.021,tilt:-4,flat:.3},blush:{x:.2,y:-.112,w:.042,h:.026,flat:0},
  edge(x,y,z){const a=Math.abs(x);return -.082+.062*wGs(a,.045)*wkSm(-.06,.04,z)+.13*Math.max(0,a-.13)-.07*wkSm(-.02,-.2,z)-y},
  paint(c,x,y,z){sWash(c,x,y,z,{low:0});WV[3]=mfEdge(WSP.dfox.edge(x,y,z),.12)},
  ears(h,c){const v0=wn;for(const s of WS)sEar(h,c,s,{lon:40,lat:47,d:[.42,1,-.05],l:.185,w:[.082,.096,.072,.024],th:.04,rd:.5,in:.92,nu:18,nv:10,cup:.36});maTint(v0,(x,y)=>['#6b3f35',(WHI?1:.6)*wkSm(.285,.325,y+.02*Math.sin(x*60))])},
  extra(h,c){maNose(h,c,{y:-.074,w:.029,h:.021,d:.026});dHem(h,WSP.dfox.edge,c.L.fur,c.L.seam||'#ffd9a8');
   maPuffs(h,wkMat(c.L.fur,'fur',{c2:c.L.light,g:.3,s:-.34,z:.5,lit:.42}),(x,y,z)=>WSP.dfox.paint(c,x,y,z),[[[70,-20,-.022],[80,-24,.01],[95,-29,.028],.05,'#fffaf0'],[[62,-38,-.022],[72,-42,.008],[86,-47,.02],.045,'#fffaf0']]);
   for(const [P2,w] of [[[[6,58,-.02],[2,68,.03],[-34,80,.06]],.046],[[[-12,56,-.02],[-22,66,.026],[-50,72,.05]],.038]])sLock(h,c.m.fur,P2,w,.034,{pw:2})}}),
 // ---- red panda: the widest cheeks, a cream muzzle, two cream brow spots, cream cheeks with a dark tear stripe between, broad low ears lined with cream
 dpanda:dH('sraccoon',{clay:sCl({c:[.246,.194,.212],k:[.162,.116,.15],kx:.122,ky:-.07,m:[.07,.048,.072],my:-.094,mz:.186}),
  eye:sEye(.12,-.012,.081,{up:.0075}),mouth:{x:0,y:-.131,w:.06,h:.06,flat:.35,up:.0085},blush:{x:.212,y:-.106,w:.042,h:.026,flat:0,up:.009},
  paint(c,x,y,z){const a=Math.abs(x),f=wkSm(-.1,.0,z);sWash(c,x,y,z,{low:0});wkMix(5,c.dk,.9*wGs(a-.128-.2*(y+.1),.026)*wkSm(-.05,-.085,y)*wkSm(-.02,.06,z));wkMix(5,c.dk,.6*wkSm(-.13,-.185,y));{const q=Math.atan2(a,z)/WD,l=Math.asin(y/Math.hypot(a,y,z))/WD;wkMix(5,c.lt,wkSm(1.05,.8,Math.hypot((q-66)/16,(l+23)/11)))}WV[3]=0},
  ears(h,c){for(const s of WS)sEar(h,c,s,{lon:61,lat:39,d:[1.02,1,-.05],l:.15,w:[.086,.108,.102,.07],th:.044,rd:.7,in:.94,nu:20,nv:10,cup:.36})},
  extra(h,c){const lt=mfM(c,c.L.light),th='#d9a98a';
   mfFelt(h,mfOv(0,-.1,.082,.056,0,.95),[0,-.1],lt,{n:28,big:1,far:9,st:'#d9b08e',sk:.86,th:.0085});
   dPair(h,.112,.092,.05,.03,.32,lt,{st:'#e0b795',n:18,big:0,sk:.72,far:8});
   maNose(h,c,{y:-.068,w:.031,h:.022,d:.026});
   for(const s of WS)mfFelt(h,t=>{const q=Math.sin(t),k=Math.cos(t);return[s*(66+(q>0?21:20)*q),-14+(k>0?19:18)*k-3*q]},[66*s,-14],lt,{ll:1,n:22,big:1,far:9,st:'#e0b795',sk:.88});
   maPuffs(h,wkMat(c.L.light,'fur',{c2:c.L.light,g:.3,s:-.34,z:.5,lit:.42}),()=>{},[[[76,-8,-.022],[86,-12,.012],[101,-17,.03],.05,'#fffaf0'],[[70,-26,-.022],[80,-31,.012],[94,-37,.028],.05,'#fffaf0']])}}),
 // ---- badger: a broad low head, two dark felt bands from the nose over the eyes to the ears, white between; bushy brows of an old carpenter
 dbadger:dH('sraccoon',{cells:h1Lt,clay:sCl({c:[.25,.196,.218],k:[.156,.116,.154],ky:-.072,m:[.078,.054,.086],my:-.096,mz:.19}),
  eye:sEye(.114,-.014,.078,{up:.002+dUp}),mouth:{x:0,y:-.134,w:.064,h:.064,flat:.35},blush:{x:.198,y:-.114,w:.042,h:.026,flat:0},
  edge(x,y,z){return -.02-z-.35*Math.max(0,y)},
  paint(c,x,y,z){const a=Math.abs(x);sWash(c,x,y,z,{low:0,top:0,back:0});wkMix(5,c.dk,.9*mfEdge(WSP.dbadger.edge(x,y,z),.12));WV[3]=mfIn(a,y,.108,-.012,.046,.07)*wkSm(-.02,.06,z)},
  ears(h,c){const q=c.m.ear,v0=wn;c.m.ear=wkMat(c.L.mk,'fur',{c2:wkMul(c.L.mk,.8),lit:WLF,s:-.3,z:.6,g:.4});sBtn(h,c,{lon:82,lat:33,r:.054,th:.036,out:.02,turn:.55});c.m.ear=q;maTint(v0,(x,y)=>[c.L.light,wkSm(.13,.165,y)])},
  extra(h,c){const mk=mfM(c,c.L.mk),lt=mfM(c,'#d9cfd8'),th='#a89db0';
   for(const s of WS)dBand(h,[[7,-14],[18,-8],[28,0],[35,14],[41,28],[50,43],[66,57],[104,62],[139,50],[153,28],[158,4],[160,-20],[161,-38]].map(q=>[q[0]*s,q[1]]),t=>{const q=t*1.5;return .055+.235*wkSm(0,.24,q)-.045*wkSm(.3,.5,q)-.06*wkSm(.8,1,q)-.05*wkSm(.7,1,t)},mk,{st:th,n:25,far:8});
   maNose(h,c,{y:-.064,w:.041,h:.029,d:.036});
   if(!WHI){for(const s of WS)dBand(h,[[20*s,24],[32*s,30],[46*s,25]],t=>.05,lt,{far:2,th:.009});return}
   dLobe(h,lt,[[21,23,.002],[29,28.5,.014],[38,28.5,.016],[45,24,.008]],.021,.018,{nu:9,nv:6})}}),
 // ---- cat: a round face with whisker cushions, wide pointed ears, cheek stripes, a small pink nose; the crown is wrapped in linen
 dcat:dH('sraccoon',{clay:sCl({c:[.24,.192,.21],k:[.156,.112,.15],kx:.12,ky:-.072,m:null,add:[[[.034,-.096,.176],[.052,.042,.052],{k:.045,m:1}]]}),
  eye:sEye(.122,-.012,.085,{up:.0075}),mouth:{x:0,y:-.124,w:.054,h:.054,flat:.35},blush:{x:.2,y:-.108,w:.042,h:.026,flat:0},
  paint(c,x,y,z){const a=Math.abs(x);sWash(c,x,y,z,{low:0,top:.16});WV[3]=0;wkMix(5,c.lt,wkSm(.36,.62,mfIn(a,y,0,-.112,.094,.056)*wkSm(.05,.12,z)))},
  ears(h,c){for(const s of WS)sEar(h,c,s,{lon:47,lat:44,d:[.5,1,-.05],l:.15,w:[.094,.092,.062,.02],th:.036,rd:.4,in:.9,nu:18,nv:9,cup:.34});if(c.L.linen)maEarWrap(h,c,1,{lon:47,lat:44,d:[.5,1,-.05],l:.15,w:[.094,.092,.062,.02]})},
  extra(h,c){maNose(h,c,{y:-.076,w:.022,h:.0155,d:.016});const mk=mfM(c,c.L.mk);
   for(const s of WS)for(const [a,b,w] of [[-3,-1,.05],[-17,-17,.05]])dBand(h,[[66*s,a],[80*s,(a+b)/2+1],[98*s,b]],t=>w*(.25+.75*wkSm(0,.4,t)),mk,{n:5,far:2});
   maWhisk(h,[[.1,-.098,.1,.006],[.1,-.112,.1,-.014]],'#fff7ea');
   if(WHI){const k=wkMat(sEyeC,'felt',{g:0,lit:.6});for(const s of WS){const P=[[.168,-.02],[.186,-.012],[.205,.006]].map(q=>h.front(s*q[0],q[1],.004));wkTube(P,[[.011,.004],[.0085,.004],[.002,.002]],k,{nu:6,nv:4,up:h.nr(P[1]),c0:0,c1:0})}}}}),
 // ---- possum: a cream heart of a face under a grey cap that comes to a point on the forehead, a long little muzzle with a pink button, thin round ears
 dpossum:dH('sraccoon',{clay:sCl({c:[.232,.196,.208],k:[.146,.108,.146],kx:.112,ky:-.068,m:[.061,.05,.076],my:-.097,mz:.177}),
  eye:sEye(.118,-.008,.081,{up:.0075}),mouth:{x:0,y:-.131,w:.049,h:.053,flat:.35,up:dUp},blush:{x:.192,y:-.106,w:.043,h:.027,flat:0},
  edge(x,y,z){const a=Math.abs(x);return .043+.056*(1-(1-wkSm(0,.1,a))*wkSm(-.06,.04,z))-1.9*Math.pow(Math.max(0,a-.135),1.5)-.55*Math.max(0,.06-z)-y},
  paint(c,x,y,z){sWash(c,x,y,z,{low:0});const e=mfEdge(WSP.dpossum.edge(x,y,z),.1);WV[3]=e;if(z>.04)wkMix(8,wkHex('#c4a2ea'),.95*wGs(Math.hypot((Math.abs(x)-.122)/1.2,y-.05),.034)*e)},
  ears(h,c){const v0=wn,m=wkMat(c.L.dk,'felt',{c2:wkBl(c.L.dk,'#f3c3cf',.34),lit:WLF,s:-.3,z:.6,g:.2});for(const s of WS)sEar(h,c,s,{lon:58,lat:41,d:[.72,1,-.05],l:.13,w:[.05,.086,.092,.07],th:.03,rd:.72,in:.9,nu:20,nv:10,cup:.4,m});maTint(v0,(x,y)=>[c.L.earIn,wkSm(.205,.232,y+.2*(Math.abs(x)-.24))])},
  extra(h,c){maNose(h,c,{y:-.071,w:.031,h:.0235,d:.028,tri:.4});dHem(h,WSP.dpossum.edge,c.L.fur,c.L.seam||'#e2dcec');
   maWhisk(h,[[.075,-.098,.1,.004],[.075,-.113,.095,-.016]],'#cfc6d4');
   for(const [P2,w] of [[[[4,60,-.02],[0,70,.03],[-30,80,.062]],.042],[[[-12,58,-.02],[-24,66,.026],[-52,70,.05]],.034]])sLock(h,c.m.fur,P2,w,.032,{pw:2})}})
});
// a fox's brush: thin at the root, fat in the middle, a cream tip with a soft edge. Takes L.light for the tip whatever L.mk is
WTL.s9brush=(c,o)=>{const q=c.B.tail,k=o.k||1,m=wkMat(c.L.fur,'fur',{c2:c.L.light,s:-.4,g:.5,z:.5,lit:.12});wBone=c.Tl;mfQ(1,()=>wkTube([[0,q[0]+.03,q[1]+.08],[-.12,q[0]-.1,q[1]-.08],[-.33,q[0]-.1,q[1]-.16],[-.5,q[0]+.08,q[1]-.15],[-.52,q[0]+.36,q[1]-.08]].map(p=>[p[0]*k,p[1],p[2]]),[.05,.1*k,.16*k,.165*k,.03*k],m,{nu:WHI?12:20,nv:18,mv:WHI?6:5,c1:1,g:(u,t)=>{WV[3]=wkSm(.68,.76,t+.03*Math.sin(u*18.85));WV[4]=.82+.18*t}}))};
// the red panda's tail: thick as a bolster, soft rings of apricot, a dark round end, stands up behind his right side
WTL.maring=(c,o)=>{const q=c.B.tail,k=o.k||1,m=wkMat(c.L.fur,'felt',{c2:c.L.mk,s:-.4,g:.3,z:.6,lit:.12}),d=wkHex(c.L.dk);wBone=c.Tl;mfQ(1,()=>wkTube([[0,q[0]+.02,q[1]+.08],[-.13,q[0]-.13,q[1]-.08],[-.35,q[0]-.14,q[1]-.15],[-.53,q[0]+.05,q[1]-.15],[-.56,q[0]+.36,q[1]-.09]].map(p=>[p[0]*k,p[1],p[2]]),[.06,.125*k,.155*k,.16*k,.1*k],m,{nu:WHI?12:20,nv:28,mv:6,c1:1,g:(u,t)=>{WV[3]=t<.1||t>.92?0:wCl(.5+1.2*Math.sin((t-.1)*30-1.3),0,1);wkMix(5,d,wkSm(.86,.93,t));WV[4]=.84+.16*t}}))};
// a fir tree cut from felt, the sign of Evergreen Furniture
WAP.mapine=[[0,1],[.2,.72],[.4,.44],[.22,.42],[.42,.12],[.6,-.16],[.36,-.18],[.56,-.46],[.76,-.72],[.3,-.72],[.16,-.74],[.16,-1],[-.16,-1],[-.16,-.74],[-.3,-.72],[-.76,-.72],[-.56,-.46],[-.36,-.18],[-.6,-.16],[-.42,.12],[-.22,.42],[-.4,.44],[-.2,.72]];
// a badger's tail: short and broad, grey with a pale end
WTL.mastub=(c,o)=>{const q=c.B.tail,m=wkMat(c.L.dk,'fur',{c2:c.L.light,s:-.4,g:.5,z:.5,lit:.1});wBone=c.Tl;mfQ(1,()=>wkTube([[0,q[0]+.05,q[1]+.06],[0,q[0]-.03,q[1]-.09],[.02,q[0]-.1,q[1]-.2],[.03,q[0]-.13,q[1]-.27]],[[.09,.07],[.13,.09],[.14,.09],[.06,.045]],m,{nu:WHI?14:8,nv:9,mv:3,c1:1,up:[0,1,0],g:(u,t)=>{WV[3]=wkSm(.45,1,t);WV[4]=.8+.2*t}}))};
// the cat's tail: a slow S that stands up, wrapped in linen below its tip
WTL.macat=(c,o)=>{const q=c.B.tail,m=wkMat(c.L.fur,'fur',{c2:'#fbefd6',s:-.4,g:.4,z:.5,lit:.12}),P=[[0,q[0]+.03,q[1]+.08],[-.1,q[0]-.09,q[1]-.08],[-.27,q[0]-.11,q[1]-.15],[-.42,q[0]+.04,q[1]-.16],[-.42,q[0]+.26,q[1]-.14],[-.36,q[0]+.42,q[1]-.12],[-.44,q[0]+.56,q[1]-.1]];wBone=c.Tl;mfQ(1,()=>{wkTube(P,[.055,.062,.06,.06,.06,.064,.05],m,{nu:WHI?11:13,nv:22,mv:6,c1:1,g:(u,t)=>{WV[3]=t>.56&&t<.84?1:0;WV[4]=.84+.16*t}});
 if(WHI){const l=maLin({lit:.12});wkSweep(P,[.55,.555,.64,.645,.655,.74,.745,.755,.84,.85].map((t,i)=>{const r=[.055,.073,.07,.066,.075,.073,.067,.076,.074,.058][i];return[t,r,r]}),l,{nu:13})}})};
// Pearl's collar: round puffs in a ring that lies on the shoulders and is open in front
const mafluff=c=>{const S=c.S,y=c.B.neck[0]-.055,m=M9('#fff3f3','sherpa',{c2:'#f9dbe0',g:.4,s:-.3,z:.3,lit:.1}),n=12;wBone=c.T;if(!WHI){wkGrid(8,4,(u,v)=>{const a=.35+u*(sT-.7),b=v*sT,f=Math.max(0,Math.cos(a)),p=S.P(a,y-.07*f,.055+.03*Math.abs(Math.sin(a)));WV[0]=p[0]+Math.sin(a)*.088*Math.cos(b);WV[2]=p[2]+Math.cos(a)*.088*Math.cos(b);WV[1]=p[1]+.075*Math.sin(b);WV[4]=.85+.15*Math.sin(b)},m,{c:null});return}for(let i=0;i<n;i++){const t=i/(n-1),a=.42+t*(sT-.84),f=Math.max(0,Math.cos(a)),p=S.P(a,y-.07*f-.012*(i%2),.055+.03*Math.abs(Math.sin(a))),k=.09*(1+.1*(i%2))*(1+.12*f);wkBall(p,[k*1.12,k*.82,k],m,{nu:15,nv:9,r:[0,a,0],f:(u,v)=>{WV[4]=.74+.26*v}})}};
// the possum's tail: bare and pink, a round question mark
WTL.macurl=(c,o)=>{const q=c.B.tail,m=wkMat('#f3aeb0','felt',{c2:'#e08f98',g:.2,s:-.2,lit:.1}),P=[[0,q[0]+.03,q[1]+.08],[-.12,q[0]-.13,q[1]-.08],[-.39,q[0]-.17,q[1]-.14],[-.67,q[0]-.05,q[1]-.13],[-.78,q[0]+.2,q[1]-.1],[-.69,q[0]+.36,q[1]-.07],[-.57,q[0]+.28,q[1]-.05],[-.61,q[0]+.18,q[1]-.03]];wBone=c.Tl;mfQ(1,()=>wkTube(P,[.07,.062,.054,.048,.043,.038,.033,.022],m,{nu:WHI?10:12,nv:WHI?30:24,mv:9,c1:1,g:(u,t)=>{WV[4]=.86+.14*t;WV[3]=.35*(1-t)}}))};
// the hanger on that curl (only Pearl has it, not the keepers who borrow her tail)
WPR.mahanger=c=>{const q=c.B.tail,M=wkX([-.625,q[0]+.085,q[1]-.02],[0,.1,.05],.98),w=M9('#e2ac68','wood',{g:.5,s:.15,z:.2}),st=M9('#c9ced8','felt',{s:.7,g:.1});wBone=c.J(WJ.tl2);
 if(WHI){wkTube([[0,-.03,0],[0,.012,0],[.03,.04,0],[.018,.078,0],[-.022,.076,0],[-.03,.05,0]],.006,st,{nu:5,nv:11,m:M,up:[0,0,1]});wkTube([[-.19,-.125,0],[-.1,-.062,0],[0,-.03,0],[.1,-.062,0],[.19,-.125,0]],[[.011,.011],[.016,.013],[.018,.014],[.016,.013],[.011,.011]],w,{nu:8,nv:9,m:M,c0:1,c1:1,up:[0,0,1]});wkTube([[-.17,-.12,0],[.17,-.12,0]],.0075,w,{nu:6,nv:1,mv:1,m:M,up:[0,0,1]});
  // the price is still on
  const T=M.clone().multiply(wkX([.06,-.13,.006],[0,0,-.16])),k=M9('#fff6dc','felt',{g:.1,lit:.12}),e=M9('#c4506a','felt',{g:.1});wkTube([[0,.02,0],[.006,-.03,.002]],.003,e,{nu:4,nv:1,mv:1,m:T});wkBox([.004,-.075,0],[.062,.092,.006],k,{m:T});wkBox([.004,-.07,.004],[.036,.011,.003],e,{m:T});wkBox([.004,-.092,.004],[.026,.009,.003],e,{m:T})}
 else for(const s of WS)wkGrid(1,1,(u,v)=>{WV[0]=s*u*.19;WV[1]=-.02-.1*u+(v-.5)*.034;WV[2]=0},w,{m:M,c:[0,0,-.4]})};
