// ==== s2: the ten storybook heads ====
// clay: a wide low cheek line under a smaller crown, a tiny muzzle, eyes low and far apart
const sCl=(o)=>[[[0,o.cy==null?.03:o.cy,-.02],o.c],[[o.kx||.118,o.ky||-.078,.018],o.k,{k:.11,m:1}],...(o.m?[[[0,o.my||-.085,o.mz||.185],o.m,{k:o.mk||.05}]]:[]),...(o.add||[])];
// a point on the face near (x,y), a and b to the side and up in the plane of the eye, the way the eye itself is laid (never up the muzzle)
const sOn=(h,x,y,yk)=>{const p=h.front(x,y),n=h.nr(p),N=h2Nm([n[0]*(1-yk),n[1]*(1-yk),n[2]+yk]),e1=h2Nm([N[2],0,-N[0]]),e2=h2X(N,e1);return(a,b,off)=>{const q=[0,1,2].map(i=>p[i]+e1[i]*a+e2[i]*b+N[i]*.06);for(let i=0;i<12;i++){const e=h.sd(q[0],q[1],q[2])-off;for(let k=0;k<3;k++)q[k]-=N[k]*e*.9}const d=(q[0]-p[0])*N[0]+(q[1]-p[1])*N[1]+(q[2]-p[2])*N[2]-off;if(d>0)for(let k=0;k<3;k++)q[k]-=N[k]*d;return q}};
Object.assign(WSP,{
 // ---- raccoon: two round smoke spots, soft cream brows, three round puffs a side
 sraccoon:sHead({clay:sCl({c:[.24,.205,.212],k:[.142,.12,.15],ky:-.07,m:[.07,.048,.072],my:-.094,mz:.186}),nose:null,
  eye:sEye(.12,-.018,.08),mouth:{x:0,y:-.13,w:.06,h:.06,flat:.35},brow:null,blush:{x:.202,y:-.104,w:.046,h:.028,flat:0},
  paint(c,x,y,z){const a=Math.abs(x),f=wkSm(-.04,.06,z);sWash(c,x,y,z);wkMix(5,c.lt,.96*wkSm(-.045,-.09,y-.3*Math.max(0,a-.15))*wkSm(-.13,-.02,z));wkMix(5,c.lt,wkSm(.0,.03,.102-Math.hypot(a/1.05,(y+.1)/.72))*wkSm(.1,.14,z));
   wkMix(5,c.lt,.85*wGs(Math.hypot((a-.055)/1.1,y-.012),.04)*wkSm(.1,.16,z));// light beside the bridge of the nose
   wkMix(5,c.mk_||(c.mk_=wkHex(c.L.mk)),.34*wkSm(.026,.008,a)*wkSm(-.03,.03,y)*wkSm(.21,.12,y)*wkSm(.02,.1,z));
   const X=(a-.127)*.94-(y+.024)*.34,Y=(y+.026)+(a-.127)*.36,d=Math.hypot(X/.084,Y/.076);WV[3]=wCl(.5+(1-d)*1.2,0,1)*wkSm(-.06,.02,z)},
  ears(h,c){for(const s of WS)sEar(h,c,s,{lon:44,lat:44,d:[.46,1,-.05],l:.115,w:[.074,.092,.084,.05],th:.036,rd:.75,in:.95})},
  extra(h,c){const m=c.m.fur,P=(x,y,z)=>WSP.sraccoon.paint(c,x,y,z);sNose(h,c,{y:-.07,w:.029,h:.021});sRuff(h,m,P,{lon:80,th:.05,lt:c.lt,lk:.55,T:[[8,23,.034,-.006],[-14,23,.05,.004],[-35,22,.044,.014]]});
   for(const s of WS){
    if(WHI)sPuff(h,wkMat(c.L.light,'fur',{lit:WLF,g:.3,s:-.4}),()=>{},[s*17,21.5,-.006],[s*46,19.5,.003],.021,.017,{mid:[s*31,27,.007],pw:3,nu:12})}
   for(const [P2,w] of [[[[8,56,-.02],[6,68,.035],[-30,80,.07]],.05],[[[-10,54,-.02],[-18,64,.028],[-44,70,.05]],.042]])sLock(h,m,P2,w,.036,{pw:1.6})}}),
 // ---- otter: smooth as a pebble, two whisker cushions, ears like buttons
 sotter:sHead({clay:sCl({c:[.236,.196,.212],k:[.152,.122,.152],ky:-.074,m:null,add:[[[.043,-.094,.178],[.064,.05,.068],{k:.045,m:1}]]}),
  eye:sEye(.128,-.014,.08),mouth:{x:0,y:-.135,w:.064,h:.062,flat:.35},brow:{x:.128,y:.09,w:.034,h:.018,tilt:-5,flat:.3},blush:{x:.208,y:-.1,w:.046,h:.028,flat:0},
  paint(c,x,y,z){const a=Math.abs(x);sWash(c,x,y,z,{low:0});const u=y+.034-.05*wGs(a,.07)+.24*Math.max(0,a-.13);WV[3]=wCl(.5-(u+.012)*7,0,1)*wkSm(-.24,-.12,z)},
  ears(h,c){sBtn(h,c,{lon:74,lat:33,r:.06,th:.032,out:.02,turn:.5})},
  extra(h,c){sNose(h,c,{y:-.054,w:.036,h:.024,d:.028});if(WHI)for(const s of WS)for(const [x,y,L,d] of [[.078,-.09,.11,.0],[.078,-.112,.1,-.03]]){const p=h.front(s*x,y,-.002);wkTube([p,[p[0]+s*L*.5,p[1]+d*.4+.006,p[2]-.004],[p[0]+s*L,p[1]+d,p[2]-.045]],[.0038,.0034,.0016],wkMat('#fff3dc','felt',{g:0}),{nu:3,nv:5})}}}),
 // ---- bear: the biggest and roundest, round ears, a broad pale muzzle
 sbear:sHead({clay:sCl({c:[.246,.212,.218],k:[.152,.126,.155],m:[.1,.066,.078],my:-.092,mz:.18}),
  eye:sEye(.12,-.012,.076),mouth:{x:0,y:-.13,w:.08,h:.08,flat:.35},brow:{x:.122,y:.09,w:.042,h:.022,tilt:-6,flat:.3},blush:{x:.204,y:-.1,w:.048,h:.03,flat:0},
  paint(c,x,y,z){const a=Math.abs(x);sWash(c,x,y,z,{low:.12});const d=Math.hypot(a/.114,(y+.094)/.074);WV[3]=wCl(.5+(1-d)*.6,0,1)*wkSm(.03,.09,z)},
  ears(h,c){sBtn(h,c,{lon:62,lat:40,r:.094,th:.05,out:.03,turn:.3})},
  extra(h,c){sNose(h,c,{y:-.056,w:.04,h:.027,d:.032})}}),
 // ---- rabbit: an egg, very long ears (one bows), a nose like a stitch, one soft puff a side
 srabbit:sHead({clay:sCl({c:[.222,.204,.206],k:[.138,.116,.14],kx:.108,ky:-.07,m:null,add:[[[.032,-.096,.172],[.05,.04,.048],{k:.045,m:1}]]}),
  eye:sEye(.118,-.014,.082),mouth:{x:0,y:-.124,w:.05,h:.05,flat:.35},brow:{x:.112,y:.1,w:.028,h:.015,tilt:-8,flat:.3},blush:{x:.19,y:-.104,w:.048,h:.03,flat:0},
  paint(c,x,y,z){const a=Math.abs(x);sWash(c,x,y,z,{top:.22,low:0});WV[3]=0;wkMix(5,c.lt,wkSm(.0,.04,.088-Math.hypot(a/1.15,(y+.102)/.75))*wkSm(.1,.14,z)*.95);wkMix(5,c.lt,.8*wkSm(-.09,-.16,y));wkMix(5,c.lt,.6*wGs(Math.hypot(a-.116,y+.01),.1)*wkSm(.05,.12,z))},
  ears(h,c){for(const s of WS){const fl=c.L.flop&&s>0;if(!fl)sEar(h,c,s,{lon:24,lat:60,d:[.2,1,-.1],b:[.02,0,-.01],l:.42,w:[.052,.08,.086,.05],th:.036,rd:.5,in:.92,nv:12,cup:.4});
   else{const p=h.pt(s*26,58,-.05);wBone=c.J(WJ.ear[1]);wkEar([p,[p[0]+.03,p[1]+.13,p[2]-.03],[p[0]+.062,p[1]+.25,p[2]-.028],[p[0]+.128,p[1]+.335,p[2]-.006],[p[0]+.222,p[1]+.335,p[2]+.026],[p[0]+.298,p[1]+.256,p[2]+.05],[p[0]+.325,p[1]+.14,p[2]+.066]],[.05,.07,.076,.074,.076,.078,.05],.034,.3,c.m.ear,{up:[-.12,-.05,1],in:.92,nu:16,nv:18,rd:.4,fl:3});wBone=c.J(2)}}},
  extra(h,c){sNose(h,c,{y:-.074,w:.021,h:.015,d:.014});const m=c.m.fur,P=(x,y,z)=>WSP.srabbit.paint(c,x,y,z);sRuff(h,m,P,{lon:80,th:.055,lt:c.lt,lk:.6,T:[[-27,36,.036,.008]]});
   {const q=wkMat(c.L.light,'fur',{lit:WLF,g:.3,s:-.3,z:.5});for(const [P2,w] of [[[[2,50,-.02],[6,61,.024],[20,70,.04]],.042],[[[-12,50,-.02],[-16,59,.02],[-28,64,.028]],.034]])sLock(h,q,P2,w,.034,{pw:2.4})}}}),
 // ---- people: a round face, a button of a nose. guy: cheeks not lower than the eyes, a small firm chin
 sman:sHead({human:1,plain:1,g:.2,clay:[[[0,.045,-.02],[.218,.2,.21]],[[0,-.066,.01],[.176,.132,.174],{k:.12}],[[.102,-.066,.058],[.084,.066,.088],{k:.08,m:1}],[[0,-.158,.086],[.062,.036,.062],{k:.075}],[[0,-.058,.196],[.0185,.0165,.024],{k:.014}]],
  eye:sEye(.1,-.018,.074),mouth:{x:0,y:-.124,w:.062,h:.062,flat:.35},brow:{x:.102,y:.072,w:.045,h:.025,tilt:-3,flat:.3},blush:{x:.162,y:-.092,w:.034,h:.02,flat:0},freck:{x:.13,y:-.112,w:.034,h:.017,flat:.2},
  paint(c,x,y,z){const a=Math.abs(x);WV[3]=0;wkMix(5,c.lt,.35*wGs(y+.02,.12)*wGs(a,.1)*wkSm(.05,.15,z));wkMix(5,c.pk,.12*wGs(Math.hypot(a-.155,y+.085),.06)*wkSm(.0,.1,z));wkMix(5,c.pk,.34*wGs(Math.hypot(a,y+.062),.022)*wkSm(.17,.2,z));wkMix(5,c.stub,(c.L.stub||0)*wkSm(-.1,-.165,y)*wkSm(-.06,.04,z));WV[4]*=1-.1*wkSm(-.13,-.19,y)},
  ears(h,c){if(c.L.noEar)return;for(const s of WS){const p=h.pt(s*88,-9,-.004);wkBall([p[0]+s*.014,p[1],p[2]-.004],[.024,.044,.036],c.m.skin,{r:[-.1,s*-.35,0],nu:15,nv:10,f:()=>{const y=WV[1]/.044,z=WV[2]/.036,d=Math.hypot(y,z);if(WHI&&WV[0]*s>0){WV[0]-=s*.01*wkSm(.8,.2,d);WV[4]=1-.14*wkSm(.8,.3,d);wkMix(5,c.pk,.3*wkSm(.8,.3,d))}}})}}}),
 // ---- skull: a mochi. Two plum hollows with a kind dark eye in each, a stitched smile that goes up
 sskull:sHead({cloth:'felt',g:.25,clay:[[[0,.045,-.025],[.242,.21,.226]],[[.112,-.07,.03],[.12,.09,.13],{k:.1,m:1}],[[0,-.128,.07],[.12,.064,.12],{k:.08}]],
  eye:sEye(.114,-.02,.074,{far:1.1}),mouth:{x:0,y:-.13,w:.1,h:.08,flat:.4},brow:null,blush:{x:.202,y:-.098,w:.046,h:.029,flat:0},
  paint(c,x,y,z){const a=Math.abs(x);sWash(c,x,y,z,{top:.18,back:.24,low:.3});WV[4]*=1-.05*wGs(Math.hypot((a-.114)/.07,(y+.021)/.082)-1.1,.2)*wkSm(.05,.12,z)},
  extra(h,c){const b=c.m.fur,P=(x,y,z)=>WSP.sskull.paint(c,x,y,z),mk=wkHex(c.L.mk),m2=wkMat(c.L.ring||c.L.mk,'felt',{g:.2,s:-.2,lit:WLF}),E=this.eye,W=E.w*.8,H=E.h*.94,R=this.ring?[.965,1.03,1.115,1.165]:[.86,.98,1.16,1.24];for(const s of WS)wkGrid(WHI?40:14,WHI?3:1,(u,v,i,j)=>{const a=u*sT,q=WHI?R[j]:[R[0]+.03,R[3]+.02][j],p=sOn(h,s*E.x,E.y,E.flat)(Math.sin(a)*W*q,Math.cos(a)*H*q*(q>1?.97:1),WHI?[.0088,.0094,.0088,.001][j]:.013),n=h.nr(p);for(let e=0;e<3;e++){WV[e]=p[e];WV[14+e]=n[e]}WV[4]=.86+.14*v},m2,{w:1,c:h.O,nrm:1});if(WHI)for(const s of WS)h2Spot(h,b,P,s*.0142,-.07,a=>.0112*(1-.22*Math.cos(a))*(1+.12*s*Math.sin(a)),.0075,()=>{for(let e=0;e<3;e++)WV[5+e]=mk[e];WV[4]=1})},
  cells:(k,n,s)=>k==='mouth'?[Math.max(0,WFM.indexOf(n))*128,256,128,104]:0}),
 // ---- frog: the widest smile in town, eyes on two buns
 sfrog:sHead({cloth:'felt',plain:1,g:.25,s:-.1,z:.6,hd:[72,32],clay:[[[0,-.02,-.02],[.306,.168,.228]],[[.116,-.085,.03],[.222,.108,.172],{k:.1,m:1}],[[0,-.05,.14],[.17,.088,.09],{k:.09}],[[.165,.115,.07],[.106,.104,.1],{k:.04,m:1}]],mesh:(h,m,paint,o)=>h2DomeMesh(h,m,paint,o,[0,1,2,3],[[.165,.115,.07],.104]),
  eye:sEye(.168,.119,.094,{flat:.5,far:1,upF:.022}),mouth:{x:0,y:-.078,w:.2,h:.112,flat:.62},brow:null,blush:{x:.226,y:-.044,w:.058,h:.036,flat:0},
  cells:(k,n,s)=>k==='mouth'?[Math.max(0,WFM.indexOf(n))*128,384,128,104]:0,
  paint(c,x,y,z){const a=Math.abs(x),lip=-.09+.8*Math.pow(Math.max(0,a-.02),2);WV[3]=wCl(.5+(lip-.02-y-Math.max(0,.1-z)*.5)*6,0,1);wkMix(5,c.dk,.3*wkSm(.0,.2,y)*wkSm(.14,-.08,z));wkMix(5,c.lt,.18*wGs(y+.02,.05)*wkSm(.1,.24,z));wkMix(5,c.lt,.35*wGs(Math.hypot(a-.168,y-.12),.1)*wkSm(.08,.15,z));wkMix(5,wkHex('#f7c0a0'),.8*wGs(Math.hypot((a-.226)*.62,y+.044),.032)*wkSm(.0,.07,z));
   if(z<.03)for(const [X,Y,Z,r] of [[.2,.06,-.13,.045],[.27,.0,-.08,.03],[.08,.12,-.16,.05],[-.12,.1,-.17,.042],[-.24,.03,-.12,.036],[-.03,.02,-.24,.05],[.14,-.02,-.2,.032],[-.17,-.03,-.19,.034]])wkMix(5,c.dk,.5*wkSm(1.15,.75,Math.hypot(x-X,y-Y,z-Z)/r))},
  extra(h,c){if(WHI)for(const s of WS)wkBall(h.front(s*.026,-.012,0),[.0065,.0045,.004],c.m.nose,{nu:7,nv:4})}}),
 // ---- owl: head and body are one egg; two pale dishes, tufts like raised brows
 sowl:sHead({clay:[[[0,.03,-.02],[.264,.214,.216]],[[.116,-.06,.02],[.172,.142,.172],{k:.11,m:1}],[[.112,-.012,.12],[.115,.11,.075],{k:.05,m:1}]],
  eye:sEye(.112,-.006,.096),mouth:null,brow:null,blush:{x:.186,y:-.108,w:.05,h:.03,flat:0},jawA:1.2,jaw:[0,-.06,.19],
  paint(c,x,y,z){const a=Math.abs(x);sWash(c,x,y,z,{low:0});const d=Math.hypot((a-.108)/1.04,(y+.012)/1.06),f=wkSm(-.0,.08,z);const D=wCl(.5+(.126-d)*10,0,1)*wkSm(-.05,.03,z);WV[3]=D;WV[4]*=1-.12*wGs(d-.126,.014)*f;wkMix(8,wkHex(c.L.mk2||'#d9b48c'),.4*wGs(d-.106,.03));
   const e=Math.hypot(a/.05,(y-.125)/.075);wkMix(5,c.lt,.5*wkSm(1.1,.3,e)*wkSm(.04,.12,z))},   // a pale drop between the brows
  ears(h,c){for(const s of WS){wBone=c.J(WJ.ear[s<0?0:1]);const m=wkMat(c.L.dk,'fur',{c2:c.L.fur,g:.3,s:-.3,z:.5,lit:WLF});for(const [Q,w,t] of [[[[30,40,-.05],[46,48,.035],[62,51,.085],[77,48,.14]],.062,.046],[[[46,33,-.05],[62,37,.02],[78,37,.052],[91,34,.08]],.047,.036]])if(WHI||w>.06)sLock(h,m,Q.map(q=>[s*q[0],q[1],q[2]]),w,t,{far:1,nu:18,pw:1.2})}wBone=c.J(2)},
  extra(h,c){wkBeak(h,c,{y:-.05,sink:.022,pitch:48,len:.078,w:[.028,.037,.031,.019,.006],t:[.02,.03,.028,.019,.004],b:[.01,.012,.01,.006,0],bend:.01,hook:.008,smile:.004,lo:.8,col:c.L.beak||'#e2a344',tip:'#cf8d34',nos:0,nv:7})}}),
 // ---- heron: the same round head as everybody on a soft neck, a short blunt beak, two slim ink plumes that lie back
 sheron:sHead({clay:[[[0,.025,-.02],[.21,.19,.204]],[[.09,-.058,.02],[.12,.106,.136],{k:.1,m:1}],[[0,-.02,.13],[.075,.06,.075],{k:.07}]],
  eye:sEye(.118,-.012,.091,{flat:.4}),mouth:null,brow:{x:.112,y:.1,w:.03,h:.016,tilt:-10,flat:.3},blush:{x:.176,y:-.1,w:.044,h:.028,flat:0},jaw:[0,-.05,.13],
  paint(c,x,y,z){WV[3]=0;wkMix(5,c.lt,1);wkMix(5,wkHex(c.L.fur),.26*wkSm(-.02,-.2,z));wkMix(5,wkHex(c.L.fur),.2*wkSm(-.09,-.17,y))},
  extra(h,c){const m=wkMat(c.L.mk,'hair',{g:.3,s:-.3,z:.3,lit:WLF,c2:wkMul(c.L.mk,1.4)});wBone=c.J(2);
   // the ink mark: it begins behind the eye, round, and runs back into the plume
   for(const s of WS)wkGrid(WHI?8:2,WHI?16:4,(u,v)=>{const lo=wL(68,152,Math.pow(v,1.3)),mid=wL(34,24,v),w=15*Math.pow(Math.max(0,1-Math.pow(1-Math.min(1,Math.pow(v,1.3)/.32),2)),.5)*Math.pow(1-Math.pow(Math.max(0,(v-.5)/.5),2),.5),p=h.pt(lo*s,mid+(u*2-1)*w,.0035),n=h.nr(p);for(let e=0;e<3;e++){WV[e]=p[e];WV[14+e]=n[e]}},m,{c:h.O,nrm:1});
   for(const s of WS)for(const [lo,la,l,up,w] of WHI?[[134,31,.42,.0,.024],[140,20,.3,-.012,.019]]:[[134,31,.42,.0,.032]]){const p=h.pt(s*lo,la,-.015);wkTube([p,[p[0]*1.02,p[1]+.022+up,p[2]-l*.3],[p[0]*1.0,p[1]+.012+up,p[2]-l*.66],[p[0]*1.0+s*.012,p[1]-.04+up,p[2]-l*.98]],WHI?sRnd(w,w*.7,1.6):[[w,w*.7],[w,w*.7],[w*.4,w*.3]],m,{nu:14,nv:3,ts:[0,.16,.32,.48,.62,.74,.84,.92,.97,1],mv:3,up:[0,1,0],c0:0,c1:0})}
   if(WHI)for(const [P2,w] of [[[[4,72,-.02],[0,84,.022],[-60,86,.05]],.026],[[[-24,72,-.02],[-50,80,.02],[-100,78,.04]],.021]])sLock(h,wkMat(c.L.light,'fur',{lit:WLF,g:.3,s:-.3}),P2,w,.022,{pw:2.2});
   wkBeak(h,c,{y:-.034,sink:.045,pitch:15,len:.16,nv:11,w:[.054,.053,.05,.045,.036,0],t:[.045,.043,.04,.036,.029,0],b:[.034,.032,.03,.026,.02,0],bend:.006,smile:.02,lo:.94,col:c.L.beak||'#e6a640',lc:'#f0c777',tip:'#d08a38',t0:.72,nos:0,gl:.3})},
  neck(c,m,h){const B=c.B,y=B.neck[0],z=B.neck[1]||0,H=c.hd,lt=c.lt,D=H[1]-y;h2Neck(c,m,[[0,y-.14,z-.01],[0,y-.02,z+.02],[0,y+D*.3,z+.035],[0,y+D*.6,z+.02],[0,H[1]-.08,H[2]-.04]],[[.19,.17],[.158,.148],[.126,.12],[.116,.114],[.17,.165]],(u,t,s,k)=>{wkMix(5,lt,.35+.65*wkSm(-.2,.6,s));WV[3]=0;const q=wGs(Math.abs(k)-.34,.13)*wkSm(.2,.5,s)*wkSm(.05,.2,t)*(1-wkSm(.6,.8,t));wkMix(5,wkHex(c.L.mk),.6*q*wkSm(.3,.7,Math.sin(t*30+(k>0?1.5:0))))})}})});
WSP.swoman=Object.assign({},WSP.sman,{clay:[[[0,.045,-.02],[.222,.202,.21]],[[0,-.066,.012],[.182,.13,.178],{k:.12}],[[.104,-.07,.054],[.1,.078,.098],{k:.08,m:1}],[[0,-.156,.082],[.058,.036,.062],{k:.08}],[[0,-.066,.194],[.0175,.015,.022],{k:.016}]],eye:sEye(.108,-.022,.082),brow:{x:.108,y:.083,w:.038,h:.02,tilt:-6,flat:.3},mouth:{x:0,y:-.127,w:.07,h:.07,flat:.35},blush:{x:.172,y:-.102,w:.046,h:.028,flat:0}});
// drawn mouths of the skull (a smile sewn shut with five stitches) and of the frog (as wide as the face)
WFX.push(g=>{const P2=Math.PI*2,cell=(x,y,w,h,f)=>{g.clearRect(x,y,w,h);g.save();g.beginPath();g.rect(x+1,y+1,w-2,h-2);g.clip();g.translate(x,y);g.lineCap=g.lineJoin='round';f();g.restore()},ln=(w,f)=>{g.strokeStyle=sInk;g.lineWidth=w;g.beginPath();f();g.stroke()},op=(f,ty,r)=>{g.fillStyle='#6d2c34';g.beginPath();f();g.fill();g.save();g.clip();g.fillStyle='#ec8b86';g.beginPath();g.ellipse(64,ty,r||26,15,0,0,P2);g.fill();g.restore();ln(6.3,f)};g.save();
 const st=(y0,d,n)=>{ln(8.6,()=>{g.moveTo(24,y0);g.quadraticCurveTo(64,y0+d*2,104,y0)});n=3;for(let i=0;i<n;i++){const t=.5+(i-1)*.27,x=24+80*t,y=y0+4*d*t*(1-t),k=11.5,s=(i-1)*2.6;ln(7,()=>{g.moveTo(x+s*.6,y-k);g.lineTo(x-s*.6,y+k)})}},sk={smile:()=>st(38,15,5),laugh:()=>op(()=>{g.moveTo(28,34);g.quadraticCurveTo(64,44,100,34);g.bezierCurveTo(98,66,80,80,64,80);g.bezierCurveTo(48,80,30,66,28,34);g.closePath()},80),o:()=>{op(()=>g.ellipse(64,54,13,16,0,0,P2),76,12)},wobbly:()=>st(56,-6,5),cat:()=>st(40,12,5),flat:()=>st(48,1,5),tongue:()=>{st(38,15,5)},grin:()=>op(()=>{g.moveTo(26,34);g.quadraticCurveTo(64,46,102,34);g.bezierCurveTo(98,58,80,66,64,66);g.bezierCurveTo(48,66,30,58,26,34);g.closePath()},70)};
 const wide=(y0,d)=>{ln(6.3,()=>{g.moveTo(12,y0);g.bezierCurveTo(34,y0+d,94,y0+d,116,y0)});ln(5.3,()=>{g.moveTo(9,y0+5);g.quadraticCurveTo(10,y0-2,16,y0-4);g.moveTo(119,y0+5);g.quadraticCurveTo(118,y0-2,112,y0-4)})},fr={smile:()=>wide(38,28),laugh:()=>op(()=>{g.moveTo(14,36);g.bezierCurveTo(36,52,92,52,114,36);g.bezierCurveTo(106,78,84,90,64,90);g.bezierCurveTo(44,90,22,78,14,36);g.closePath()},90,32),o:()=>op(()=>g.ellipse(64,58,13,15,0,0,P2),76,11),wobbly:()=>ln(6.3,()=>{g.moveTo(28,58);g.quadraticCurveTo(46,44,64,54);g.quadraticCurveTo(82,64,100,52)}),cat:()=>wide(40,22),flat:()=>ln(6.3,()=>{g.moveTo(24,52);g.quadraticCurveTo(64,57,104,50)}),tongue:()=>{g.fillStyle='#ec8b86';g.beginPath();g.ellipse(82,68,11,14,-.1,0,P2);g.fill();ln(4,()=>g.ellipse(82,68,11,14,-.1,0,P2));wide(38,28)},grin:()=>op(()=>{g.moveTo(14,36);g.bezierCurveTo(36,54,92,54,114,36);g.bezierCurveTo(104,66,84,74,64,74);g.bezierCurveTo(44,74,24,66,14,36);g.closePath()},78,30)};
 WFM.forEach((k,i)=>{cell(i*128,256,128,128,sk[k]);cell(i*128,384,128,128,fr[k])});g.restore()});
