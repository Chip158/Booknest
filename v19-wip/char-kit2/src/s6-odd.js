// ==== s6-odd: heads and hats of team odd: Morel (gnome), Hollis (pumpkin), Dot (octopus), Ambrose (ghost butler), the three little ghosts, and the quiet heads of the crowd. Own helpers start with od ====
// a fat round lobe through given points (head or body units): wool, beard, moustache, a tuft
const odFat=(Q,w,th,m,o)=>{o=o||{};if(!WHI&&!o.far)return;wkTube(Q,WHI?sRnd(w,th,o.pw||2.2):[[w*.9,th*.9],[w,th],[w*.34,th*.34]],m,{nu:WHI?o.nu||13:5,nv:3,ts:sTS,mv:o.mv||2,up:o.up||[0,.2,1],c0:0,c1:0,soft:o.soft,m:o.m,g:(u,t,s)=>{WV[4]=(s<-.35?.8:1)*(.9+.1*t);if(o.c2)wkMix(5,m.c2,o.c2*wkSm(.8,.0,t))}})};
// a ring round each eye, lying on the skin: r = [inner, .., outer] in parts of the eye
const odRing=(h,E,R,m,o)=>{o=o||{};const W=E.w*.8,H=E.h*.94;for(const s of WS)wkGrid(WHI?o.nu||24:12,WHI?R.length-1:1,(u,v,i,j)=>{const a=u*sT,q=WHI?R[j]:[R[0]+.03,R[R.length-1]][j],lw=wkSm(.35,-.8,Math.cos(a)),k=o.cr?1+(q-1)*(o.cr[0]+(o.cr[1]-o.cr[0])*lw):q,qi=o.cr?wL(.994,q,lw):q,p=sOn(h,s*E.x,E.y,E.flat)(Math.sin(a)*W*(q>1?k:qi),Math.cos(a)*H*(q>1?k:qi),WHI?(o.h||[.0084,.0092,.0086,.001])[j]:.013),n=h.nr(p);for(let e=0;e<3;e++){WV[e]=p[e];WV[14+e]=n[e]}WV[4]=o.sh?o.sh[Math.min(j,o.sh.length-1)]:1},m,{w:1,c:h.O,nrm:1})};
Object.assign(WSP,{
 // ---- gnome: a round old face between a cloud of a beard and a cap that is too big. Nose like a radish
 dgnome:dH('sman',{g1:sG1,clay:[[[0,.045,-.02],[.214,.2,.21]],[[0,-.06,.01],[.19,.13,.178],{k:.12}],[[.108,-.066,.056],[.1,.078,.1],{k:.08,m:1}],[[0,-.15,.07],[.1,.045,.08],{k:.08}]],
  eye:sEye(.103,-.006,.079),mouth:{x:0,y:-.146,w:.058,h:.058,flat:.35},brow:null,freck:null,blush:{x:.166,y:-.082,w:.04,h:.025,flat:0},
  paint(c,x,y,z){WV[3]=0;const a=Math.abs(x);wkMix(5,c.lt,.35*wGs(y+.02,.12)*wGs(a,.1)*wkSm(.05,.15,z));wkMix(5,c.pk,.2*wGs(Math.hypot(a-.15,y+.08),.07)*wkSm(.0,.1,z))},
  ears(h,c){if(WHI)for(const s of WS){const p=h.pt(s*88,-7,-.01);wkBall([p[0]+s*.03,p[1]+.012,p[2]-.012],[.05,.062,.034],c.m.skin,{r:[-.1,s*-.5,s*-.35],nu:16,nv:11,f:()=>{const y=WV[1]/.062,x=WV[0]/.05,d=Math.hypot(x,y);if(WHI&&WV[2]>0){WV[2]-=.016*wkSm(.85,.2,d);wkMix(5,c.pk,.45*wkSm(.85,.25,d))}}})}},
  extra(h,c){const L=c.L,wo=wkMat(L.beardC,'felt',{c2:L.beard2,g:.35,s:-.3,z:.4,lit:.45}),no=wkMat(L.noseC||'#f0907a','felt',{g:.15,s:.3,lit:.42}),y0=c.B.neck[0];
   {const p=h.front(0,-.06,-.006);mfQ(1,()=>wkBall(p,[.042,.037,.04],no,{nu:WHI?18:20,nv:WHI?11:12,f:()=>{WV[4]=.88+.12*wkSm(-1,.4,WV[1]/.037)}}))}
   // two felt brows, like small clouds
   for(const s of WS){const A=[[.05,.082],[.1,.1],[.152,.08]].map((q,i)=>h.front(s*q[0],q[1],[.004,.014,.004][i]));odFat(A,.021,.018,wo,{nu:12,pw:3,soft:h.O})}
   // the beard: one cloud of wool with a round scalloped edge; it hangs from the head and lies on the chest
   wBone=(x,y)=>{WB[0]=1;WB[1]=2;WB[2]=wkSm(y0-.3,y0+.02,y)};
   {const F=WHI?1:.0,q=wkHead(wkClay([[[0,-.2,.03],[.13,.1,.1]],...[[.212,-.0,.02,.046],[.218,-.082,.05,.058],[.184,-.168,.092,.068],[.1,-.232,.14,.072],[.128,-.3,.1,.07],[.0,-.25,.155,.066]].map(b=>[[b[0],b[1],b[2]],[b[3],b[3],b[3]*.92],{k:.018,m:1}]),[[.048,-.35,.13],[.074,.074,.066],{k:.018,m:1}]]),[0,-.2,.03]),nu=WHI?38:8,nv=WHI?14:4;
    wkGrid(nu,nv,(u,v)=>{const lo=(u*2-1)*114,la=wL(-66,57,v),d=wkDir(lo,la);let t=.46;for(let i=0;i<34;i++){const e=q.sd(d[0]*t,-.2+d[1]*t,.03+d[2]*t);if(e<.0008)break;t-=e*.92}const X=d[0]*t,Y=-.2+d[1]*t,Z=.03+d[2]*t;q.nv(X,Y,Z);WV[0]=X;WV[1]=Y;WV[2]=Z;const e=wCl((q.sd(X-WV[14]*.03,Y-WV[15]*.03,Z-WV[16]*.03)+.03)/.012,0,1);WV[4]=1-.13*e*(WHI?1:0);wkMix(5,wo.c2,.3*wkSm(-.26,-.42,Y)+.4*e);WV[11]=u*4;WV[12]=v*3},wo,{own:1,nrm:1,c:[0,-.2,.0]})}
   wBone=c.J(2);
   {const nu=WHI?22:4,nv=WHI?5:2;wkGrid(nu,nv,(u,v,i,j)=>{const lo=wL(98,262,u),b=Math.abs(Math.sin(u*Math.PI*5)),la=wL(14,-26-9*b,v),e=[-.01,.02,.034,.036,.026,-.004][WHI?j:[0,2,5][j]]*(.55+.45*b),p=h.pt(lo,la,e);for(let k=0;k<3;k++)WV[k]=p[k];WV[4]=(.82+.18*b)*(v>.9?.8:1);wkMix(5,wo.c2,.4*(1-b))},wo,{c:h.O})}
   // the moustache: two short fat commas that turn up
   for(const s of WS){const a=h.front(s*.006,-.094,.006),b=h.front(s*.045,-.104,.02),d=h.front(s*.088,-.092,.018),e=h.front(s*.108,-.07,.014);odFat([a,b,d,e],.023,.024,wo,{far:1,nu:12,pw:2.4,up:[0,.2,1]})}}}),
 // ---- pumpkin: twelve soft ribs, wide and low; two navy eyes in carved holes with the candle showing round the rim, a carved nose, the widest shy smile
 dpumpkin:sHead({plain:1,cloth:'felt',g:.3,s:-.12,z:.6,hd:[48,14],O:[0,-.01,0],jaw:[0,-.07,.0],
  sd(x,y,z){const r=Math.hypot(x,z),th=Math.atan2(x,z),gv=Math.pow(1-Math.abs(Math.cos(th*6)),1.7),rb=1-.075*gv*wkSm(.03,.16,r),X=x/(.292*rb),Z=z/(.262*rb),Y=(y+.004)/(.198*(1-.26*wGs(r,.07))*(1-.03*gv)),q=Math.pow(Math.pow(X*X+Z*Z,1.14)+Math.pow(Y*Y,1.14),1/2.28);return(q-1)*.2*(q>1?.96:1)},
  mesh(h,m,paint,o){const nu=WHI?o.nu||48:14,nv=WHI?o.nv||14:6;wkGrid(nu,nv,(u,v)=>{const a=-Math.PI/2+Math.PI*v,b=u*sT,c=Math.cos(a),x=c*Math.sin(b),y=Math.sin(a),z=c*Math.cos(b),t=h.hit(x,y,z);WV[0]=h.O[0]+x*t;WV[1]=h.O[1]+y*t;WV[2]=h.O[2]+z*t;wkCoat(h,m,paint,WV[0],WV[1],WV[2])},m,{w:1,own:1,nrm:1,c:h.O})},
  eye:sEye(.128,.008,.085,{up:.004,flat:.4}),mouth:{x:0,y:-.112,w:.132,h:.09,flat:.6},brow:{x:.126,y:.108,w:.036,h:.02,tilt:-12,flat:.3},blush:{x:.204,y:-.088,w:.046,h:.029,flat:0},
  cells:(k,n,s)=>k==='mouth'?[Math.max(0,WFM.indexOf(n))*128,384,128,104]:0,
  paint(c,x,y,z){const th=Math.atan2(x,z),q=Math.pow(1-Math.abs(Math.cos(th*6)),1.6)*wkSm(.03,.14,Math.hypot(x,z));WV[3]=0;wkMix(5,c.lt,.34*(1-q)*wkSm(-.06,.08,y)*wkSm(-.1,.12,z));wkMix(5,c.dk,.62*q);wkMix(5,c.dk,.34*wkSm(-.09,-.19,y));if(!WHI)wkMix(5,c.dk,.12);wkMix(5,c.lt,.4*wGs(Math.hypot(x/1.5,y+.07),.075)*wkSm(.1,.2,z))},ears(){},
  extra(h,c){const gl=wkMat('#ffc050','felt',{g:.05,s:0,lit:.95});odRing(h,this.eye,[.95,1.05,1.16,1.2],gl,{h:[.004,.0052,.0044,.0005],cr:[.0,.72]});
   // the nose: a small rounded triangle cut out of the rind, lit from below
   if(WHI){const T=(k,dy)=>t=>{const q=.029*k*(1+.2*Math.cos(3*t));return[Math.sin(t)*q*1.05,-.05+dy+Math.cos(t)*q*.86]};mfFelt(h,T(1.12,-.0035),[0,-.05],gl,{n:21,th:.003});mfFelt(h,T(.92,0),[0,-.05],wkMat('#33305a','felt',{g:.05,lit:.6}),{n:21,th:.0052,g:(x,y)=>wkMix(5,wkHex('#ffab3a'),.75*wkSm(-.052,-.074,y))})}},
  neck(c,m){}}),
 // ---- octopus: a high soft dome that leans back a little, eyes low, freckles like raindrops up on the crown
 docto:sHead({plain:1,hd:[64,40],cloth:'felt',g:.22,s:-.2,z:.6,O:[0,0,-.01],clay:[[[0,.065,-.03],[.264,.244,.246]],[[0,.18,-.1],[.19,.15,.17],{k:.14}],[[.1,-.08,.045],[.112,.084,.124],{k:.1,m:1}],[[0,-.12,.05],[.12,.066,.12],{k:.1}]],
  eye:sEye(.114,-.026,.088),mouth:{x:0,y:-.112,w:.066,h:.066,flat:.35},brow:{x:.116,y:.088,w:.034,h:.018,tilt:-7,flat:.3},blush:{x:.182,y:-.1,w:.044,h:.028,flat:0},
  paint(c,x,y,z){sWash(c,x,y,z,{top:.2,back:.2,low:.2});wkMix(5,c.lt,.5*wGs(Math.hypot(x/1.5,y+.07),.1)*wkSm(.0,.14,z));WV[3]=0},ears(){},xj:WSP.octo.xj.map((x,i)=>Object.assign({},x,{at:[x.at[0],.4,x.at[2]],sw:[.03,0,.04,.9+.13*i,i*1.9]},i===2||i===3?{sit:[0,0,0],sw:[.02,0,.02,1,i]}:null)),lap:0,
  extra(h,c){const m=mfM(c,c.L.mk);for(const [lo,la,r,q] of OD8){if(!WHI&&r<8.5)continue;wkGrid(WHI?14:5,WHI?2:1,(u,v,i,j)=>{const t=u*sT,k=WHI?[1,.93,0][j]:1-v,p=h.pt(lo+Math.sin(t)*r*k*q/Math.cos(la*WD),la+Math.cos(t)*r*k,WHI?[-.004,.0045,.0055][j]:.006);h.nv(p[0],p[1],p[2]);for(let e=0;e<3;e++)WV[e]=p[e]},m,{nrm:1,c:h.O})}
   // one arm too many: a small curl that falls over her forehead
   {const f=mfM(c,c.L.mk),lt=wkHex(c.L.light),Q=[[26,80,-.03],[8,66,.034],[-6,54,.05],[-14,42,.05],[-9,32,.05],[2,30,.054],[8,37,.056],[4,43,.058]].map(q=>h.pt(...q)),up=[.2,.45,1];wBone=c.J(2);mfQ(1,()=>{wkTube(Q,[[.054,.05],[.047,.044],[.04,.038],[.034,.032],[.028,.027],[.022,.021],[.016,.016],[.011,.011]],f,{nu:WHI?10:10,nv:WHI?15:12,mv:WHI?7:2,up,c0:0,c1:WHI?1:0,g:(u,t,s)=>{WV[4]=.8+.2*wkSm(-.7,.6,s);wkMix(5,lt,.25*wkSm(.2,1,s)*(1-t))}});
    if(WHI){const sm=M9(wkBl(lt,'#ffffff',.4),'felt',{g:.1,lit:WLF});for(let i=0;i<4;i++){const f=wkFr(Q,.36+i*.13,up),r=[.0375,.033,.027,.022][i],q=r*.46;wkBall([f[0]+f[6]*r*.93,f[1]+f[7]*r*.93,f[2]+f[8]*r*.93],[q,q,q*.35],sm,{nu:10,nv:5,r:[-.35,0,0]})}}})}}}),
 // ---- a gentleman of a ghost: a big round crown, the sheet falls from it in one line
 dghost:sHead({plain:1,cloth:'felt',g:.12,s:0,mesh(){},O:[0,-.01,0],clay:[[[0,.045,-.02],[.24,.21,.222]],[[.11,-.07,.02],[.118,.09,.13],{k:.1,m:1}],[[0,-.13,.0],[.16,.09,.15],{k:.1}]],
  eye:sEye(.114,-.012,.08),mouth:{x:0,y:-.145,w:.06,h:.06,flat:.35},brow:{x:.114,y:.092,w:.036,h:.019,tilt:-6,flat:.3},blush:{x:.196,y:-.092,w:.044,h:.028,flat:0},
  paint(c,x,y,z){WV[3]=0;WV[4]=1},ears(){},neck:(c,m,h,paint)=>{const i0=wi,o=c.L.sheet||{};h2Sheet(c,m,h,paint,o);if(o.hid)mfCull(i0,(x,y)=>y>c.y(o.hid[0])&&y<c.y(o.hid[1]))},
  extra(h,c){if(c.L.stache===0)return;const m=wkMat(c.L.stacheC||'#4a5689','felt',{g:.3,s:-.2,z:.4,lit:WLF});mfQ(1,()=>{for(const s of WS){const P=[[-.004,-.094,.008],[.03,-.103,.017],[.064,-.096,.019],[.085,-.074,.021],[.08,-.056,.026]].map(q=>h.front(s*q[0],q[1],q[2]));wkTube(P,WHI?[[.017,.016],[.0245,.022],[.023,.021],[.0155,.015],[.007,.007]]:[[.022,.02],[.024,.022],[.01,.01]],m,{nu:WHI?11:18,nv:WHI?11:14,mv:WHI?8:3,up:[0,.2,1],c0:1,c1:1})}})}}),
 // ---- the three little ghosts: small, round, everybody's eyes in a small face
 dwisp:sHead({plain:1,cloth:'felt',g:.12,s:0,mesh(){},O:[0,-.02,0],clay:[[[0,.03,0],[.222,.2,.208]],[[0,-.12,0],[.24,.17,.222],{k:.12}]],
  eye:sEye(.104,-.02,.083),mouth:{x:0,y:-.112,w:.062,h:.062,flat:.35},brow:null,blush:{x:.176,y:-.094,w:.042,h:.027,flat:0},
  neck:(c,m,h,paint)=>h2Sheet(c,m,h,paint,c.L.sheet||{}),paint(c,x,y,z){WV[3]=0;WV[4]=1},ears(){}})});
// the drops on Dot's crown
const OD8=[[-36,68,6.6,1.1],[48,64,5.4,1.15],[122,42,8,1.05],[-130,38,8,1.05],[178,26,8.6,1.1]];
// ---------- the crowd: six quiet heads, no marks anybody would remember. Plain muzzle, plain ears ----------
const odMz=(x,y)=>(c,X,Y,z)=>{sWash(c,X,Y,z,{low:.12});WV[3]=mfIn(Math.abs(X),Y,0,-.104,x,y)*wkSm(.03,.1,z)};
Object.assign(WSP,{
 odcat:dH('sraccoon',{clay:sCl({c:[.236,.196,.21],k:[.15,.112,.15],ky:-.07,m:[.066,.044,.07],my:-.098,mz:.182}),eye:sEye(.12,-.01,.077,{up:.004,upF:.012}),mouth:{x:0,y:-.133,w:.056,h:.056,flat:.35},blush:{x:.196,y:-.106,w:.04,h:.025,flat:0},
  paint:odMz(.086,.052),ears(h,c){for(const s of WS)sEar(h,c,s,{lon:40,lat:47,d:[.42,1,-.05],l:.135,w:[.09,.088,.056,.014],th:.036,rd:.3,in:.92,nu:16,nv:9,cup:.34})},extra(h,c){sNose(h,c,{y:-.08,w:.024,h:.017,d:.019})}}),
 odhare:dH('drabbit',{eye:sEye(.118,-.012,.077,{upF:.012}),paint:odMz(.08,.05),blush:{x:.19,y:-.104,w:.04,h:.025,flat:0},
  ears(h,c){for(const s of WS)sEar(h,c,s,{lon:28,lat:57,d:[.34,1,-.22],b:[.03,0,-.02],l:.29,w:[.05,.074,.078,.045],th:.034,rd:.55,in:.92,nv:10,cup:.4})},extra(h,c){sNose(h,c,{y:-.074,w:.021,h:.015,d:.015})}}),
 odbear:dH('sbear',{eye:sEye(.124,.002,.074,{up:.004}),blush:{x:.208,y:-.09,w:.042,h:.026,flat:0},mouth:{x:0,y:-.131,w:.066,h:.066,flat:.35},brow:null,paint:odMz(.098,.062),ears(h,c){sBtn(h,c,{lon:58,lat:43,r:.078,th:.044,out:.02,turn:.3})},extra(h,c){sNose(h,c,{y:-.062,w:.036,h:.025,d:.03})}}),
 odbeaver:dH('sotter',{clay:sCl({c:[.236,.194,.212],k:[.158,.122,.156],ky:-.076,m:null,add:[[[.046,-.094,.178],[.068,.052,.068],{k:.05,m:1}],[[0,-.146,.105],[.115,.05,.1],{k:.09}]]}),eye:sEye(.128,.002,.077,{up:.004}),mouth:{x:0,y:-.132,w:.06,h:.06,flat:.35},brow:null,blush:{x:.208,y:-.096,w:.04,h:.025,flat:0},
  paint:odMz(.104,.056),ears(h,c){sBtn(h,c,{lon:66,lat:36,r:.05,th:.03,out:.016,turn:.4})},
  extra(h,c){sNose(h,c,{y:-.056,w:.04,h:.027,d:.03});const m=wkMat('#fffdf4','felt',{g:.05,s:.1,lit:.5}),p=h.front(0,-.15,.003);if(WHI)for(const s of WS)wkBall([p[0]+s*.0145,p[1],p[2]-.004],[.0138,.021,.008],m,{nu:12,nv:7,box:.7})}}),
 odhog:dH('sotter',{clay:sCl({c:[.216,.182,.2],k:[.146,.116,.146],ky:-.072,m:[.052,.042,.08],my:-.09,mz:.19}),eye:sEye(.114,-.008,.077,{upF:.012}),mouth:{x:0,y:-.128,w:.056,h:.056,flat:.5,up:.006},brow:null,blush:{x:.186,y:-.1,w:.04,h:.025,flat:0},
  paint(c,x,y,z){sWash(c,x,y,z,{low:.1,top:0,back:0});WV[3]=0},ears(h,c){sBtn(h,c,{lon:62,lat:26,r:.044,th:.028,out:.03,turn:.3})},
  extra(h,c){sNose(h,c,{y:-.07,w:.026,h:.02,d:.026});const m=wkMat(c.L.spine,'felt',{c2:c.L.spine2||wkMul(c.L.spine,1.5),g:.5,s:-.3,z:.3,lit:.2}),ln=lo=>{const a=Math.abs(lo);return a<50?42-a*.12:36-(a-50)*1.1},nu=WHI?40:12,nv=WHI?12:4;wBone=c.J(2);
   // every second point of every second row stands up: short fat spines in brick order, light at the tip
   wkGrid(nu,nv,(u,v,i,j)=>{const lo=u*360-180,b=Math.max(-34,ln(lo)),la=wL(b,88,Math.pow(v,1.1)),tip=WHI?j%2&&(i+(j>>1))%2&&j<nv?1:0:(i+j)%2&&j&&j<nv?1:0,e=j===0?-.006:.02+(WHI?.058*(1-.35*v):.026)*tip,d=wkDir(lo,la-(tip?6:0)),t=h.hit(d[0],d[1],d[2])+e;for(let q=0;q<3;q++)WV[q]=h.O[q]+d[q]*t;WV[4]=tip?1.06:.8;WV[3]=0;wkMix(5,m.c2,tip*(WHI?.85:.2))},m,{w:1,c:h.O})}}),
 odhound:dH('sbear',{clay:sCl({c:[.234,.196,.21],k:[.146,.114,.15],ky:-.072,m:[.08,.056,.088],my:-.094,mz:.186}),eye:sEye(.12,.0,.077,{up:.004}),mouth:{x:0,y:-.131,w:.064,h:.064,flat:.35},brow:null,blush:{x:.2,y:-.1,w:.04,h:.025,flat:0},
  paint(c,x,y,z){const a=Math.abs(x);sWash(c,x,y,z,{low:.1,top:.12});WV[3]=mfEdge(.05*c.L.both-.004+a*.0+y+.08*wkSm(.05,-.1,z)-.02-.16*wGs(a,.05)*wkSm(-.05,.05,z)+.9*Math.max(0,a-.05)-.13,.1)*wkSm(-.2,-.1,y)},
  ears(h,c){const m=wkMat(c.L.mk,'felt',{g:.3,s:-.3,z:.5,lit:WLF,c2:c.L.earIn});for(const s of WS)sEar(h,c,s,{lon:62,lat:42,d:[.52,-.8,.02],b:[.06,.05,.0],l:.23,w:[.05,.078,.09,.066],th:.03,rd:.7,in:0,up:-.9,nu:15,nv:10,cup:.12,m})},extra(h,c){sNose(h,c,{y:-.062,w:.036,h:.025,d:.03})}})});
// a small round hand of the sheet itself, wherever its owner wants it. o.at = [x, y, z] in body units
WHD.odnub=(c,s,m,o)=>{const y=wL(c.B.hip[1],c.B.sh[1],.62),q=c.S.at(y),p=o.at||[q[0]+.03,y,.06];wBone=c.J(WJ.arm[s<0?0:1]);mfQ(.9,()=>wkBall([s*p[0],p[1],p[2]],[.062,.074,.062],m,{nu:WHI?17:10,nv:WHI?12:7,r:[o.rx||0,0,s*(o.rz||-.2)]}))};
Object.assign(WBD,{
 // the little ghosts: a gumdrop, no neck at all
 odwisp:{h:1.04,hd:.68,nl:-.26,hip:.2,kn:.11,wa:.3,hx:.06,sh:[.24,.05],ax:[.03,.036],ar:1,lr:.8,shoe:[.2,.05,.08],hk:.8,ro:[[0,.36,.34,.34,0],[1,.34,.322,.322,0],[2,.325,.306,.306,0],[3,.31,.292,.292,0],[3.4,.3,.284,.284,0]]},
 // a ghost with manners: small round shoulders under a big head, a waist one can guess, the hem wide
 odgent:{h:1.98,hd:.73,nl:-.1,hip:.56,kn:.32,wa:.82,hx:.08,sh:[.178,.06],ax:[.09,.13],ar:1.5,lr:.9,shoe:[.28,.06,.1],hk:1.1,ro:[[-2,.39,.36,.37,0],[-1,.35,.325,.335,0],[0,.31,.288,.29,0],[1,.27,.25,.24,0],[2,.232,.206,.196,0],[2.6,.2,.176,.166,0],[3,.186,.168,.162,0],[3.4,.2,.18,.176,0]]}});
// ---------- hats ----------
// the cap of a morel, much too big for him: a honeycomb of soft pits between light ridges, a fat cream edge, the tip leaning
WHAT.odmorel=(c,h,o)=>{const H=w1Hat(c,h,o,{y:.092,pitch:-.2,ease:.012}),m=w1Mt(o.c,'felt',{c2:o.c2,g:.5,s:-.3}),T=o.tall||.46,N=o.n||10,K=o.rows||4,nu=WHI?N*4:10,nv=WHI?K*4+1:6;H.top=T*.5;H.in=t=>1;w1Ears(c,h,H,0);
 w1Crown(H,[[.98,-.012,.6,-.002],[1.0,-.034,.78,.01],[1.02,-.034,.95,.03],[1.03,-.012,1,.042],[1.03,.01,1,.036],[1.02,.024,.8,.014]],w1Mt(o.rim||'#fff0d4','felt',{s:-.3}),{nu:34,far:[2,4]});
 wkGrid(nu,nv,(u,v,i,j)=>{const row=j/4|0,p=j%4,f=(i+(row&1?2:0))%4,rn=(n)=>{const x=Math.sin(n*12.98+7.7)*4375.5;return x-Math.floor(x)-.5},vv=WHI?wCl(v+(p?0:.012*rn((i%nu)*3+row)),0,1):v,a=u*sT+(WHI&&j<nv?.03*rn((i%nu)+row*17):0),q=wkCR([[1.04,0],[1.2,.09],[1.25,.26],[1.13,.5],[.84,.74],[.48,.93],[.18,1.0],[0,1.01]],vv,[0,0]);
  const d=WHI&&j<nv-1?[0,.82,1,.82][f]*[0,.82,1,.82][p]:0,r=wL(H.R(a),H.r,.35+.65*v)*q[0]-d*.032*(1-.4*v),ln=wkSm(.35,1,v);WV[0]=Math.sin(a)*r+.08*ln*ln;WV[2]=Math.cos(a)*r-.05*ln*ln;WV[1]=q[1]*T-.02*ln*ln;WV[3]=WHI?d*.9:i%2&&j%2&&j<nv?1.25:0;WV[4]=(1-.16*d)*(.86+.14*wkSm(0,.2,v));if(!WHI)wkMix(5,m.c2,.1)},m,{w:1,m:H.M,c:[0,T*.4,0]})};
// a top hat two sizes too small, a little to one side; a wine-red band and a brass key pinned on it
WHAT.odtop=(c,h,o)=>{const m=M9(o.c,'felt',{s:-.25,g:.4,lit:.2}),rb=M9(o.rb,'felt',{g:.4,lit:.2}),p=h.pt(o.lon||16,o.lat||66,-.006),M=wkX(p,[-.12,0,o.roll==null?-.24:o.roll]),r=.128,T=.19;wBone=c.J(2);
 wkGrid(WHI?30:10,WHI?5:1,(u,v,i,j)=>{const a=u*sT,q=(WHI?[[.9,-.012,.6],[1.5,-.004,.72],[1.62,.008,.95],[1.6,.02,1],[1.4,.02,1],[.98,.012,.8]]:[[1.62,.01,1],[.98,.014,1]])[j],k=wkSm(1,1.6,q[0]);WV[0]=Math.sin(a)*r*q[0]*1.02;WV[2]=Math.cos(a)*r*q[0];WV[1]=q[1]+k*(.03*Math.pow(Math.sin(a),2)-.012);WV[4]=q[2]},m,{w:1,m:M,c:[0,0,0]});
 const C=WHI?[[1,.0,.8],[.98,.06,1],[1.0,.12,1],[1.08,T*.93,1],[1.06,T,1.06],[.94,T+.012,1.08],[0,T+.014,1]]:[[1,0,.9],[1.08,T,1],[0,T+.012,1]];wkGrid(WHI?28:8,C.length-1,(u,v,i,j)=>{const a=u*sT,q=C[j];WV[0]=Math.sin(a)*r*q[0];WV[2]=Math.cos(a)*r*q[0];WV[1]=q[1];WV[4]=q[2]},m,{w:1,m:M,c:[0,.08,0]});
 wkGrid(WHI?28:8,WHI?3:1,(u,v,i,j)=>{const a=u*sT,q=(WHI?[[1.0,.01,.7],[1.045,.016,1],[1.035,.052,1],[1.0,.058,.7]]:[[1.05,.012,1],[1.04,.056,1]])[j];WV[0]=Math.sin(a)*r*q[0];WV[2]=Math.cos(a)*r*q[0];WV[1]=q[1];WV[4]=q[2]},rb,{w:1,m:M,c:[0,0,0]});
 if(!WHI)return;const b=c.m.brass,K=M.clone().multiply(new THREE.Matrix4().makeRotationY(-.5).setPosition(Math.sin(-.5)*r*1.06,.052,Math.cos(-.5)*r*1.06)).multiply(wkX([0,0,.004],[-.04,0,.5]));wkGrid(12,3,(u,v)=>{const a=u*sT,q=v*sT,R=.019+.0055*Math.cos(q);WV[0]=R*Math.sin(a);WV[1]=.03+R*Math.cos(a);WV[2]=.0055*Math.sin(q)},b,{w:1,m:K});wkTube([[0,.012,0],[0,-.05,0]],.0055,b,{nu:7,nv:2,m:K,c1:1});for(const y of [-.03,-.046])wkBox([.012,y,0],[.02,.008,.007],b,{m:K})};
// his straw hat from the field: the stem of the pumpkin looks out through the crown
WHAT.odstraw=(c,h,o)=>{const m=M9(o.c,'straw',{c2:o.c2,s:-.1,z:.34,g:.8}),rb=M9(o.rb,'felt',{g:.4}),M=wkX([0,.128,-.03],[-.24,0,o.roll==null?.05:o.roll]),r=.225;wBone=c.J(2);
 // brim, a little ragged
 const B=WHI?[[.96,-.012,.6],[1.35,-.016,.7],[1.86,-.03,.8],[1.93,-.018,1],[1.86,-.006,1],[1.35,.012,1],[.98,.02,.86]]:[[1.92,-.02,1],[.98,.02,1]],nu=WHI?30:12;wkGrid(nu,B.length-1,(u,v,i,j)=>{const a=u*sT,q=B[j],k=wkSm(1,1.9,q[0]),fr=WHI&&q[0]>1.8?.03*Math.sin(i*2.6)+.02*Math.sin(i*4.1+1):0;WV[0]=Math.sin(a)*r*(q[0]+fr)*1.06;WV[2]=Math.cos(a)*r*(q[0]+fr)*.98;WV[1]=q[1]+k*(.03*Math.sin(a*3+1)+.022*Math.cos(a*2+.4)-.02)+k*.036*Math.max(0,Math.cos(a));WV[4]=q[2];WV[11]=u*3;WV[12]=q[0]*.6},m,{w:1,m:M,c:[0,0,0]});
 const C=WHI?[[1,.0,.8],[1.0,.05,1],[.95,.105,1],[.78,.15,1],[.46,.172,1],[.2,.17,.8]]:[[1,0,1],[.95,.1,1],[.2,.17,1]];wkGrid(WHI?24:9,C.length-1,(u,v,i,j)=>{const a=u*sT,q=C[j],k=1+.02*Math.sin(a*3+.5)*(j>1?1:0);WV[0]=Math.sin(a)*r*q[0]*k*1.04;WV[2]=Math.cos(a)*r*q[0]*k*.98;WV[1]=q[1];WV[4]=q[2];WV[11]=u*3;WV[12]=v*1.2},m,{w:1,m:M,c:[0,.05,0]});
 wkGrid(WHI?26:10,WHI?3:1,(u,v,i,j)=>{const a=u*sT,q=(WHI?[[1.0,.014,.6],[1.04,.02,1],[1.02,.068,1],[.97,.074,.7]]:[[1.05,.016,1],[1.02,.072,1]])[j];WV[0]=Math.sin(a)*r*q[0]*1.04;WV[2]=Math.cos(a)*r*q[0]*.98;WV[1]=q[1];WV[4]=q[2]},rb,{w:1,m:M,c:[0,0,0]});
 // the stem and one leaf
 const st=M9('#9aa552','felt',{c2:'#c3c274',g:.5,s:-.2,z:.3});mfQ(.9,()=>wkTube([[0,.13,0],[0,.19,-.004],[.012,.24,-.01],[.044,.282,-.012],[.088,.296,-.012]],[[.054,.054],[.038,.038],[.032,.032],[.032,.032],[.037,.037]],st,{nu:WHI?12:18,nv:WHI?8:10,mv:2,m:M,c0:0,c1:1}));
 if(WHI){const lf=M9('#7fae52','felt',{g:.6,s:-.2});wkGrid(6,6,(u,v)=>{const a=u*2-1,w=.062*Math.sin(Math.min(1,v*1.06+.06)*3.0)*(1+.14*Math.cos(v*17)),X=.02+v*.14;WV[0]=-X;WV[1]=.176+.03*Math.sin(v*2.6)-.05*v*v+.016*Math.abs(a);WV[2]=.03+a*w+v*.03;WV[4]=.84+.16*Math.abs(a)},lf,{m:M,c:[0,0,0]})}};
// the nightcap of a very small ghost: wide stripes, it falls over to one side, a brass bell
WHAT.odcap=(c,h,o)=>{const H=w1Hat(c,h,o,{y:.075,pitch:-.2}),D=1,m=M9(o.c,'breton',{c2:o.c2,z:.5,s:-.3,g:.4,lit:.25}),r=H.r,rb=M9(o.c2,'sherpa',{s:-.3,g:.5,lit:.3});H.top=.14;const P=[[0,-.01,0],[0,.085,-.01],[D*.05,.175,-.03],[D*.16,.2,-.03],[D*.262,.13,.0],[D*.305,.02,.03]],W=[1.03,1.0,.72,.46,.3,.17],n=WHI?14:5;mfQ(.8,()=>wkSweep(P,Array.from({length:n+1},(_,i)=>{const t=i/n,q=wkCR(W.map(x=>[x*r]),t,[0])[0]+.006;return[t,q,q]}),m,{nu:WHI?24:20,m:H.M,up:[0,0,1],f:(u,t)=>{const k=H.R(W1PI/2-sT*u)/H.r;return wL(k,1,wkSm(0,.25,t))}}));
 w1Crown(H,WHI?[[1,-.036,.7,.0],[1,-.034,.95,.024],[1.01,-.004,1,.036],[1.01,.026,1,.026],[1,.032,.7,.004]]:[[1,-.032,1,.02],[1.01,.026,1,.024]],rb,{nu:30});
 mfQ(1,()=>wkBall(new THREE.Vector3(D*.308,-.022,.034).applyMatrix4(H.M).toArray(),[.036,.036,.036],M9(o.bell,'felt',{g:.1,s:.5,lit:.3}),{nu:14,nv:9}))};
