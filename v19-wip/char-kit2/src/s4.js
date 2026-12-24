// ==== s4: the ten heads of version D. The shapes, eyes and poses of B (s2) with the felt markings of C (s3): a marking is a piece of felt with a row of stitches, or a colour edge with a seam lying exactly on it ====
let wkGuyDoor=null;   // set in p-9.js: guyLook (19 numbers) hands every outfit through it
const dUp=.0065;   // dUp: what lies on a piece of felt (eye, mouth) stands this much higher
const dEye=(x,y,w,o)=>sEye(x,y,w,o),dH=(b,o)=>Object.assign({},WSP[b],o);
// a pair of felt ovals. cx cy a b r = middle, half sizes, turn; th colour of the thread
const dPair=(h,cx,cy,a,b,r,m,o)=>{const O=mfOv(cx,cy,a,b,r);for(const s of WS)mfFelt(h,t=>{const q=O(t);return[q[0]*s,q[1]]},[cx*s,cy],m,Object.assign({n:26,big:1,far:10,sk:.89},o))};
// a colour edge sewn over: a narrow hem of the upper felt lies along the edge, both of its sides on the skin (never a lip), the stitches run on it
const dHem=(h,E,on,th,o)=>{if(!WHI)return;o=Object.assign({n:56},o);const L=[],n=o.n;for(let i=0;i<=n;i++){const lo=-180+360*i/n;let p=-62,q=30,z;for(let k=0;k<11;k++){const m=(p+q)/2;z=h.pt(lo,m);if(E(z[0],z[1],z[2])>0)p=m;else q=m}L.push([lo,(p+q)/2])}
 const m=wkMat(on,'felt',{g:.14,s:-.2,lit:WLF}),K=[[-1.5,.0002],[-.2,.0012],[2.6,.0002]];wkGrid(2,n,(u,v,i,j)=>{const p=h.pt(L[j][0],L[j][1]+K[i][0],K[i][1]),d=h.pt(L[j][0],L[j][1]+K[i][0],0);h.nv(d[0],d[1],d[2]);for(let e=0;e<3;e++)WV[e]=p[e]-WV[14+e]*.0014*wkSm(50,80,Math.abs(L[j][0]))*wkSm(130,100,Math.abs(L[j][0]));if(o.g)o.g(p[0],p[1],p[2]);WV[11]=p[0]/m.z;WV[12]=p[1]/m.z},m,{own:1,nrm:1,c:h.O});
 w1Line(L.map(q=>h.pt(q[0],q[1]+.9,.0021-.0012*wkSm(50,80,Math.abs(q[0]))*wkSm(130,100,Math.abs(q[0])))),.0092,mfTh(on,th,.1),h.O)};
// a white fluffy brow, a cheek tuft: round lobes
const dLobe=(h,m,P,w,th,o)=>mfFluff(h,m,P,[w*.8,w,w*.86,w*.5],th,Object.assign({nu:9,nv:6},o));
// a band of felt along a path on the skull. P = [[lon,lat],...], W(t) = half width in radians; stitched along both edges
const dBand=(h,P,W,m,o)=>{o=o||{};const D=P.map(p=>wkDir(p[0],p[1])),n=WHI?o.n||16:o.far||4,th=o.th||.0055,K=WHI?[[-1,-.3],[-.94,.95],[-.45,1],[0,1],[.45,1],[.94,.95],[1,-.3]]:[[-1,1.9],[0,1.9],[1,1.9]],a=[0,0,0],b=[0,0,0],q=[0,0,0],nm=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]},at=(t,k,d)=>{wkCR(D,t,q);wkCR(D,Math.max(0,t-.02),a);wkCR(D,Math.min(1,t+.02),b);const e=nm(q),s=nm(h2X(e,[b[0]-a[0],b[1]-a[1],b[2]-a[2]])),w=W(t)*k,x=nm([e[0]+s[0]*w,e[1]+s[1]*w,e[2]+s[2]*w]),r=h.hit(x[0],x[1],x[2]),p=[h.O[0]+x[0]*r,h.O[1]+x[1]*r,h.O[2]+x[2]*r];h.nv(p[0],p[1],p[2]);return[p[0]+WV[14]*d,p[1]+WV[15]*d,p[2]+WV[16]*d]};
 wkGrid(K.length-1,n,(u,v,i,j)=>{const p=at(v,K[i][0],th*K[i][1]);WV[0]=p[0];WV[1]=p[1];WV[2]=p[2];WV[4]=WHI&&(i===0||i===K.length-1)?.8:1;WV[11]=p[0]/m.z;WV[12]=p[1]/m.z},m,{own:1,nrm:1,c:h.O});
 if(o.st&&WHI)for(const s of WS){const L=[];for(let i=0;i<=n;i++)L.push(at(.05+.9*i/n,s*.74,th+.0016));w1Line(L,.0085,mfTh(m.c,o.st,.1),h.O)}};
// the bill of a wading bird: slim, long, a fine tip that points a little down (so its length also shows from the front). Upper half o.up, lower half o.lo; the corner of the bill turns up like a smile
const dBill=(h,c,o)=>{const p=h.front(0,o.y,-.02),U=MZ(c.L.bill||'#6478a6','felt',{g:.1,s:.35,lit:WLF}),D=MZ(c.L.beak||'#dcb65c','felt',{g:.1,s:.2,lit:WLF}),L=o.len,w=o.w,t=o.t,q=o.dip,y=p[1],z=p[2];
 wkTube([[0,y+t*.2,z],[0,y-q*.22,z+L*.33],[0,y-q*.6,z+L*.7],[0,y-q,z+L]],[[w,t*.86],[w*.78,t*.72],[w*.46,t*.46],[w*.1,t*.12]],U,{nu:12,nv:7,mv:WHI?3:2,up:[0,1,0],c0:0,c1:1});
 wBone=c.J(WJ.jaw);wkTube([[0,y-t*.26,z],[0,y-t*.6-q*.24,z+L*.31],[0,y-t*.5-q*.6,z+L*.65],[0,y-t*.2-q*.96,z+L*.94]],[[w*1.24,t*.72],[w*.9,t*.62],[w*.5,t*.4],[w*.09,t*.1]],D,{nu:10,nv:6,mv:WHI?2:1,up:[0,1,0],c0:0,c1:1});wBone=c.J(2)};
// the neck of the heron, cut from the clay of the head and a hair thinner where it runs up into it
const dNeck=(h,c,m,paint,y0,y1,ax)=>{const b0=c.B.neck[0]-.02,b1=c.hd[1]+y0*c.L.hs;wBone=(x,y)=>{WB[0]=1;WB[1]=2;WB[2]=wkSm(b0,b1,y)};wkGrid(WHI?30:6,WHI?14:3,(u,v)=>{const a=u*sT,y=wL(y1,y0,1-Math.pow(1-v,1.5)),z0=ax(y),sn=Math.sin(a),cs=Math.cos(a);let t=.07;for(let i=0;i<16;i++){const e=h.sd(sn*t,y,z0+cs*t);t-=e*.9;if(Math.abs(e)<.0005)break}const X=sn*t,Z=z0+cs*t;wkCoat(h,m,paint,X,y,Z);WV[4]*=.86+.14*wkSm(y1,y1+.09,y);t-=.0065*wkSm(-.215,-.155,y);WV[0]=sn*t;WV[1]=y;WV[2]=z0+cs*t},m,{w:1,own:1,nrm:1,c:[0,(y0+y1)/2,ax((y0+y1)/2)]});wBone=c.J(2)};
Object.assign(WSP,{
 // ---- raccoon: a wide dark mask that hangs down outwards, a stripe up the forehead, dark round ears with a light rim, white brows and cheek tufts, a white muzzle
 draccoon:dH('sraccoon',{cells:h1Lt,clay:sCl({c:[.244,.2,.212],k:[.148,.112,.15],ky:-.07,m:[.074,.05,.074],my:-.094,mz:.184}),
  eye:sEye(.118,-.018,.08,{up:.002+dUp}),mouth:{x:0,y:-.131,w:.06,h:.06,flat:.35,up:.0085},blush:{x:.186,y:-.13,w:.042,h:.026,flat:0},
  paint(c,x,y,z){const a=Math.abs(x),f=wkSm(-.06,.02,z);sWash(c,x,y,z,{low:0});const mk=mfIn(a,y,.138,-.024,.112,.083,-.36)*f,l=mfEdge(-.082-.05*wGs(a-.24,.08)-y-.25*Math.max(0,.02-z),.1)*wkSm(-.22,-.1,z);
   wkMix(5,c.lt,wkSm(.4,.6,l));wkMix(5,c.lt,wkSm(.42,.58,mfIn(a,y,0,-.094,.082,.055)*f));WV[3]=mk},
  ears(h,c){for(const s of WS)sEar(h,c,s,{lon:49,lat:43,d:[.6,1,-.05],l:.108,w:[.074,.092,.092,.072],th:.04,rd:.86,in:1,nu:20,nv:11,cup:.36})},
  extra(h,c){const mk=mfM(c,c.L.mask||c.L.mk),lt=mfM(c,c.L.light),th=c.L.seam||'#b3a6c0';
   dPair(h,.138,-.024,.122,.091,-.36,mk,{st:th});
   mfFelt(h,mfOv(0,-.1,.08,.055,0,.95),[0,-.1],lt,{n:28,big:1,far:9,st:'#c9a98c',sk:.86,th:.0085});
   // the stripe runs from the forehead over the crown down to the nape
   dBand(h,[[0,17],[0,40],[0,66],[180,82],[180,52],[180,20],[180,-12],[180,-34]],t=>(.052+.055*wkSm(0,.16,t)+.06*wkSm(.3,.6,t))*Math.sqrt(Math.max(.03,1-Math.pow(Math.max(0,1-t*9),2)))*Math.sqrt(Math.max(.05,1-Math.pow(Math.max(0,t*8-7),2))),mk,{n:15,far:5,st:th});
   odRing(h,this.eye,[.97,1.07,1.19,1.235],wkMat(c.L.eyeRim||'#d9cfe8','felt',{g:.1,s:-.1,lit:WLF}),{nu:18,h:[.0098,.0112,.0104,.0045]});   // a pale rim, so the eyes do not sink into the mask
   sNose(h,c,{y:-.068,w:.031,h:.022,d:.026});
   dLobe(h,lt,[[11,26,-.004],[23,32,.014],[37,31.5,.016],[49,25,.008]],.023,.018,{nu:8,nv:5});
   const P9=(x,y,z)=>WSP.draccoon.paint(c,x,y,z),fm=wkMat(c.L.fur,'fur',{c2:c.L.mk,g:.3,s:-.34,z:.5,lit:.42});
   // cheek fluff: three round lobes that begin on the cheek in the colour of the coat there and get lighter towards the end, so they grow out of the face
   if(WHI)for(const s of WS)for(const [A,M,B,w,tp] of [[[69,-1,-.022],[79,-5,.008],[93,-10,.02],.048,'#cfc8d6'],[[67,-16,-.022],[77,-21,.01],[92,-27,.026],.05,'#fbf3ea'],[[60,-34,-.022],[70,-39,.008],[84,-45,.02],.045,'#fffaf0']])sPuff(h,fm,P9,[A[0]*s,A[1],A[2]],[B[0]*s,B[1],B[2]],w,.03,{mid:[M[0]*s,M[1],M[2]],tip:tp,pw:3.2,nu:16})}}),
 // ---- otter
 dotter:dH('sotter',{clay:sCl({c:[.238,.19,.212],k:[.154,.12,.152],ky:-.074,m:null,add:[[[.045,-.094,.178],[.066,.05,.068],{k:.05,m:1}],[[0,-.146,.105],[.115,.05,.1],{k:.09}]]}),ears(h,c){sBtn(h,c,{lon:77,lat:21,r:.04,th:.026,out:.013,turn:.5})},edge(x,y,z){const a=Math.abs(x);const k=wkSm(.05,-.13,z);/* behind the cheeks one straight low line */return(-.068+.066*wGs(a,.05)-.12*Math.max(0,a-.13)-.013*wGs(a-.125,.05))*(1-k)-.15*k-y},
  paint(c,x,y,z){sWash(c,x,y,z,{low:0});WV[3]=mfEdge(WSP.dotter.edge(x,y,z),.12)},freck:{x:.068,y:-.098,w:.03,h:.0165,flat:.25,tilt:12},whisk:null,
  mouth:{x:0,y:-.133,w:.064,h:.062,flat:.35},eye:sEye(.13,-.002,.081,{up:.0075}),blush:{x:.21,y:-.1,w:.042,h:.026,flat:0},
  extra(h,c){sNose(h,c,{y:-.054,w:.04,h:.027,d:.03});dHem(h,WSP.dotter.edge,c.L.fur,c.L.seam||'#f0cfa4');if(WHI){const m=wkMat('#7d5a44','felt',{g:0,lit:WLF});for(const s of WS)for(const [x,y,L,d] of [[.112,-.103,.078,.004],[.114,-.116,.08,-.01],[.108,-.129,.07,-.024]]){const P=[0,.5,1].map(t=>h.front(s*(x+L*t),y+d*t+.005*Math.sin(t*3.14),.0035+.006*t*t));wkTube(P,[.0034,.0034,.0018],m,{nu:3,nv:3,up:[0,0,1]})}}}}),
 // ---- bear
 dbear:dH('sbear',{eye:sEye(.127,.006,.076,{up:.0075}),mouth:{x:0,y:-.131,w:.078,h:.078,flat:.35,up:dUp},blush:{x:.212,y:-.084,w:.046,h:.029,flat:0},
  paint(c,x,y,z){sWash(c,x,y,z,{low:.12});WV[3]=mfIn(Math.abs(x),y,0,-.107,.097,.064)*wkSm(.03,.1,z)},
  extra(h,c){mfFelt(h,mfOv(0,-.107,.108,.073,0,.93),[0,-.107],mfM(c,c.L.light),{n:34,big:1,far:11,st:c.L.seam||'#b98a5e',sk:.885});sNose(h,c,{y:-.058,w:.042,h:.029,d:.036})}}),
 // ---- rabbit
 drabbit:dH('srabbit',{clay:sCl({c:[.218,.206,.206],k:[.136,.114,.14],kx:.106,ky:-.07,m:null,add:[[[.032,-.096,.172],[.05,.04,.048],{k:.045,m:1}],[[.168,-.074,.01],[.07,.066,.07],{k:.075,m:1}],[[0,-.148,.06],[.1,.052,.092],{k:.07}]]}),eye:sEye(.118,-.014,.082),blush:{x:.192,y:-.104,w:.044,h:.028,flat:0},
  extra(h,c){sNose(h,c,{y:-.073,w:.023,h:.0165,d:.016});const m=mfM(c,c.L.light);m.lit=.5;for(const [P2,w] of [[[[2,56,-.02],[4,64,.03],[12,73,.052]],.044],[[[-13,55,-.02],[-18,63,.026],[-32,68,.038]],.036],[[[17,55,-.02],[24,62,.022],[38,64,.03]],.032]])sLock(h,m,P2,w,.036,{pw:2.6});
   }}),
 // ---- owl
 dowl:dH('sowl',{ears(h,c){for(const s of WS){wBone=c.J(WJ.ear[s<0?0:1]);const m=wkMat(c.L.dk,'fur',{c2:c.L.fur,g:.3,s:-.3,z:.5,lit:WLF});for(const [Q,w,t] of [[[[29,42,-.05],[43,50,.034],[56,54,.078],[68,53.5,.114]],.05,.042],[[[46,34,-.05],[60,38.5,.02],[73,39.5,.046],[84,37.5,.068]],.039,.034]])if(WHI||w>.045)sLock(h,m,Q.map(q=>[s*q[0],q[1],q[2]]),w,t,{far:1,nu:18,pw:2.3})}wBone=c.J(2)},eye:sEye(.112,-.006,.096,{up:.002+dUp}),blush:{x:.222,y:-.118,w:.04,h:.026,flat:0},
  paint(c,x,y,z){const a=Math.abs(x);sWash(c,x,y,z,{low:0});WV[3]=mfIn(a,y,.112,-.012,.112,.112)*wkSm(-.05,.03,z)},
  extra(h,c){dPair(h,.112,-.012,.124,.124,0,mfM(c,c.L.light),{st:c.L.seam||'#c49a6c',n:34,far:11,sk:.925});WSP.sowl.extra(h,c)}}),
 // ---- frog
 dfrog:dH('sfrog',{mouth:{x:0,y:-.09,w:.2,h:.112,flat:.62},edge(x,y,z){const a=Math.abs(x);return -.137+.62*Math.pow(Math.max(0,a-.02),2)-.5*Math.max(0,-.12-z)-y},
  paint(c,x,y,z){const a=Math.abs(x);WV[3]=mfEdge(WSP.dfrog.edge(x,y,z),.12);wkMix(5,c.dk,.3*wkSm(.0,.2,y)*wkSm(.14,-.08,z));wkMix(5,c.lt,.18*wGs(y+.02,.05)*wkSm(.1,.24,z));wkMix(5,c.lt,.3*wGs(Math.hypot(a-.168,y-.12),.1)*wkSm(.08,.15,z));
   if(z<.03)for(const [X,Y,Z,r] of [[.2,.06,-.13,.045],[.27,.0,-.08,.03],[.08,.12,-.16,.05],[-.12,.1,-.17,.042],[-.24,.03,-.12,.036],[-.03,.02,-.24,.05],[.14,-.02,-.2,.032],[-.17,-.03,-.19,.034]])wkMix(5,c.dk,.5*wkSm(1.15,.75,Math.hypot(x-X,y-Y,z-Z)/r))},
  extra(h,c){WSP.sfrog.extra(h,c);dHem(h,WSP.dfrog.edge,c.L.fur,c.L.seam||'#e6f4b4')}}),
 // ---- a man in his twenties: a little longer than wide, cheeks flat, jaw and chin that one can see
 dman:dH('sman',{clay:[[[0,.045,-.02],[.204,.2,.208]],[[0,-.072,.006],[.156,.136,.166],{k:.12}],[[.09,-.134,.044],[.066,.056,.082],{k:.05,m:1}],[[0,-.206,.086],[.08,.04,.066],{k:.055}],[[0,-.056,.194],[.0215,.021,.0275],{k:.016}]],
  eye:sEye(.087,-.004,.066),mouth:{x:.004,y:-.124,w:.074,h:.066,flat:.35},brow:{x:.093,y:.079,w:.055,h:.0365,tilt:-3,flat:.3},blush:{x:.143,y:-.092,w:.034,h:.02,flat:0}}),
 dwoman:dH('swoman',{}),
 // ---- skull
 dskull:dH('sskull',{ring:.5,clay:[[[0,.034,-.02],[.244,.196,.226]],[[.112,-.07,.03],[.122,.09,.132],{k:.1,m:1}],[[0,-.128,.07],[.12,.064,.12],{k:.08}]],eye:sEye(.112,-.02,.08,{far:1.1}),mouth:{x:0,y:-.121,w:.08,h:.074,flat:.4},paint(c,x,y,z){sWash(c,x,y,z,{top:.1,back:.2,low:.3})}}),
 // ---- heron: head and neck are one piece of clay (C). A long fine beak, slate above and dull yellow below, that points a little down; a navy stripe from above each eye to the back of the crown, and there two long plumes rise together before they sweep back. The neck is slim, leaves the back of the head, comes forward (a light S) and carries one navy streak
 dheron:sHead({ud:[.19,-.162],hd:[60,34],clay:[[[0,.012,-.008],[.2,.18,.2]],[[.076,-.052,.03],[.122,.1,.126],{k:.09,m:1}],[[0,-.066,.13],[.04,.036,.066],{k:.05}],[[0,-.2,-.04],[.066,.086,.068],{k:.1}],[[0,-.285,-.022],[.056,.09,.057],{k:.06}],[[0,-.36,.004],[.06,.09,.06],{k:.06}],[[0,-.45,.0],[.074,.1,.07],{k:.07}]],
  mesh(h,m,paint,o){const i0=wi;wkHeadMesh(h,m,paint,o);mfCull(i0,(x,y)=>y<-.165,1,1)},neck(){},
  eye:sEye(.097,.006,.081,{flat:.42}),mouth:null,brow:{x:.099,y:.1,w:.03,h:.017,tilt:-10,flat:.3},blush:{x:.158,y:-.084,w:.042,h:.027,flat:0},jaw:[0,-.06,.13],jawA:.7,
  paint(c,x,y,z){WV[3]=0;WV[4]=1-.1*wkSm(-.12,-.18,y)*wkSm(-.3,-.2,y)},
  extra(h,c){const ax=y=>wL(-.046,.002,wkSm(-.24,-.39,y));dNeck(h,c,c.m.fur,(x,y,z)=>WSP.dheron.paint(c,x,y,z),-.12,-.45,ax);
   const m=mfM(c,c.L.mk);m.c2=wkMul(c.L.mk,1.35);
   {const b0=c.B.neck[0]-.02,b1=c.hd[1]-.12*c.L.hs;wBone=(x,y)=>{WB[0]=1;WB[1]=2;WB[2]=wkSm(b0,b1,y)};mfFelt(h,t=>{const v=-Math.cos(t);return[.017*Math.sin(t)*(.8-.35*v),-.3+.092*v]},[0,-.3],m,{n:22,far:6,st:'#8f9ac4',sk:.7});wBone=c.J(2)}   // the streak down the throat
   for(const s of WS)dBand(h,[[50,39],[72,47],[104,56],[146,61],[188,61]].map(q=>[q[0]*s,q[1]]),t=>.03+.165*wkSm(-.02,.62,t)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,1-t*9),2)))-.03*(t<.02?1:0),m,{st:'#8f9ac4'});
   mfQ(1,()=>{for(const s of WS)for(const [k,w,y,x,lo,la] of WHI?[[1,.031,0,1,172,61],[.76,.025,.95,.5,172,43]]:[[1,.036,0,1,172,61]]){const p=h.pt(s*lo,la,-.014),Q=[[0,0,0],[.018,.082,-.07],[.05,.138,-.175],[.092,.15,-.3],[.135,.11,-.42]];wkTube(Q.map(q=>[p[0]+s*q[0]*k*x*(s<0?1.1:.8),p[1]+(q[1]*(s<0?1:1.14)+y*q[2]*.3)*k,p[2]+q[2]*k]),[[w*.72,.02],[w,.02],[w,.017],[w*.66,.011],[w*.07,.003]],m,{nu:WHI?8:14,nv:WHI?9:16,mv:WHI?4:3,up:[-s*.35,1,.35],c0:1,c1:1,g:(u,t,q)=>{wkMix(5,m.c2,.6*wkSm(.2,1,q))}})}});
   mfQ(1.15,()=>dBill(h,c,{y:-.056,len:.2,w:.037,t:.034,dip:.066}))}})
});
