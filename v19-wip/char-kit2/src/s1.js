// ==== s1: "STORYBOOK". Drawn for a picture book, then turned round: pear bodies, big round heads, one dark calm eye with one light, soft painted surface, a watercolour edge ====
// Only fills the tables of the kit: WBD builds (names s...), WSP heads (names s...), WHD.mitt hands, the drawn sheets. Joints, clothes, poses and far versions stay those of the kit.
WCK=1.35;   // everybody's cheeks this much larger than the head table says (the guy keeps his own size)
const sT=6.28319,sInk='#2c3150',sDark='#20161b',sEyeC='#22304a';
// ---------- 1. cloth sheet: coats and hair become gouache: broad soft strokes, no single hairs ----------
{const A=WKT.image,g=A.getContext('2d'),n=240;let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},R=(a,b)=>a+(b-a)*rnd();
 const cell=(i,f)=>{const X=(i&3)*256,Y=(i>>2)*256,c=document.createElement('canvas');c.width=c.height=n;const t=c.getContext('2d');t.fillStyle='rgb(128,0,128)';t.fillRect(0,0,n,n);sd=11+i*977;f(t);g.save();g.beginPath();g.rect(X,Y,256,256);g.clip();for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)g.drawImage(c,X+8+a*n,Y+8+b*n);g.restore();
  // the third channel (nap) follows the first, the second (mask) stays empty
  const D=g.getImageData(X,Y,256,256),d=D.data;for(let k=0;k<d.length;k+=4){d[k+1]=0;d[k+2]=d[k];d[k+3]=255}g.putImageData(D,X,Y)};
 const w9=(t,x,y,r,f)=>{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const X=x+i*n,Y=y+j*n;if(X<-r||Y<-r||X>n+r||Y>n+r)continue;t.save();t.translate(X,Y);f(t);t.restore()}};
 const L=(v,a)=>v>0?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a})`;
 const blot=(t,N,r0,r1,a)=>{for(let i=0;i<N;i++){const r=R(r0,r1),s=rnd()<.5?1:-1;w9(t,R(0,n),R(0,n),r,c=>{const q=c.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,L(s,a));q.addColorStop(1,L(s,0));c.fillStyle=q;c.fillRect(-r,-r,2*r,2*r)})}};
 // a brush mark: a long leaf, its hairs seen as three thin lines inside
 const brush=(t,N,l0,l1,w0,w1,a0,a1,bend)=>{for(let i=0;i<N;i++){const l=R(l0,l1),w=R(w0,w1),a=R(-bend,bend),s=rnd()<.5?1:-1,al=R(a0,a1),b=R(-.12,.12)*l;w9(t,R(0,n),R(0,n),l,c=>{c.rotate(a);c.fillStyle=L(s,al);c.beginPath();c.moveTo(-w*.4,-l/2);c.quadraticCurveTo(b-w*.6,0,-w*.1,l/2);c.lineTo(w*.2,l/2);c.quadraticCurveTo(b+w*.6,0,w*.4,-l/2);c.fill();c.strokeStyle=L(-s,al*.55);c.lineWidth=1.2;for(const k of [-.22,.12]){c.beginPath();c.moveTo(k*w,-l*.44);c.quadraticCurveTo(b+k*w,0,k*w*.6,l*.44);c.stroke()}})}};
 cell(WT.fur,t=>{blot(t,26,34,90,.05);blot(t,420,2.2,5,.055)});
 cell(WT.hair,t=>{blot(t,10,40,90,.05);brush(t,26,130,240,20,38,.04,.085,.05)});
 cell(WT.felt,t=>{blot(t,24,26,70,.045);blot(t,380,2.2,5,.05)});
 WKT.needsUpdate=true}
// ---------- 2. face sheet: the storybook eye, small mouths, soft brows. Pure green = the person's own colour ----------
WFX.push(g=>{const P2=Math.PI*2;g.save();g.lineCap=g.lineJoin='round';const cell=(x,y,w,h,f)=>{g.clearRect(x,y,w,h);g.save();g.beginPath();g.rect(x+1,y+1,w-2,h-2);g.clip();g.translate(x,y);f();g.restore()};
 // o: lid 0..1 upper lid, sl slope (+ outer corner lower), gx gy look, sm surprised. At rest: ONE flat dark oval, a small moon of the person's colour at its foot; the white light is a disc of its own (g1), up right on both eyes, the side of Mocha's
 const eye=o=>{o=o||{};const rx=o.sm?38:36.5,ry=o.sm?52.5:51.5,cx=64+(o.gx||0)*6,cy=66+(o.gy||0)*2,lid=o.lid||0,sl=(o.sl||0)*11,yT=cy-ry+2*ry*lid,cut=lid>0||sl;
  const wx=y=>rx*Math.sqrt(Math.max(0,1-Math.pow((y-cy)/ry,2)));
  const top=e=>{const xl=cx-rx-e,xr=cx+rx+e,ar=lid<.4?22:9;g.moveTo(xl,yT-sl+ar*.8);g.quadraticCurveTo(cx,yT-ar,xr,yT+sl+ar*.8)};
  g.save();if(cut){g.beginPath();top(8);g.lineTo(128,128);g.lineTo(0,128);g.closePath();g.clip()}
  g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,P2);g.clip();g.fillStyle=sEyeC;g.fillRect(0,0,128,128);
  // the moon of colour: a soft light low in the oval, its upper side eaten by the dark
  const ix=cx+(o.gx||0)*5,iy=cy+ry*.66+(o.gy||0)*9,rr=o.sm?22:27;g.save();g.beginPath();g.ellipse(cx,cy,rx-6,ry-6.5,0,0,P2);g.clip();g.translate(ix,iy);g.scale(1,.72);const q=g.createRadialGradient(0,4,2,0,4,rr*1.15);q.addColorStop(0,'rgba(0,190,0,1)');q.addColorStop(.5,'rgba(0,160,0,.8)');q.addColorStop(1,'rgba(0,120,0,0)');g.fillStyle=q;g.fillRect(-60,-60,120,120);g.restore();
  g.restore();
  if(cut){const w=wx(yT)+5;g.save();g.beginPath();g.ellipse(cx,cy,rx+2.5,ry+2.5,0,0,P2);g.clip();g.strokeStyle=sEyeC;g.lineWidth=5;g.beginPath();top(3);g.stroke();g.restore()}};
 const arc=(up,col)=>{g.fillStyle=g.strokeStyle=col||sEyeC;g.lineWidth=5;g.beginPath();if(up){g.moveTo(26,82);g.quadraticCurveTo(64,20,102,82);g.quadraticCurveTo(64,40,26,82)}else{g.moveTo(26,62);g.quadraticCurveTo(64,108,102,62);g.quadraticCurveTo(64,90,26,62)}g.closePath();g.fill();g.stroke()};
 const star=(x,y,r)=>{g.fillStyle='#ffd873';g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.5:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fill()},heart=(x,y,r)=>{g.fillStyle='#e2566c';g.beginPath();g.moveTo(x,y+r);g.bezierCurveTo(x-r*1.7,y-r*.2,x-r*.7,y-r*1.5,x,y-r*.45);g.bezierCurveTo(x+r*.7,y-r*1.5,x+r*1.7,y-r*.2,x,y+r);g.fill()};
 const E={open:()=>eye(),half:()=>eye({lid:.5}),closed:()=>arc(0),happy:()=>arc(1),surprised:()=>eye({sm:1}),sleepy:()=>eye({lid:.47,sl:.35}),star:()=>{eye();star(64,64,24)},heart:()=>heart(64,68,28),
  teary:()=>{eye({lid:.07,sl:.8,gy:-.2});g.fillStyle='#bfe3f5';g.strokeStyle='rgba(90,140,170,.7)';g.lineWidth=2;g.beginPath();g.moveTo(98,92);g.quadraticCurveTo(112,112,98,120);g.quadraticCurveTo(84,112,98,92);g.fill();g.stroke()},
  in:()=>eye({gx:-1}),out:()=>eye({gx:1}),worried:()=>eye({lid:.1,sl:.9,gy:-.2}),kind:()=>eye({lid:.07,sl:.3}),cross:()=>eye({lid:.09,sl:-.75}),up:()=>eye({gy:-1}),calm:()=>eye({lid:.15,sl:.28})};
 WFE.forEach((k,i)=>cell((i%8)*128,(i>>3)*128,128,128,E[k]));
 // laughing and shut eyes once more in cream, for faces with a dark mask (heads with cells:h1Lt): navy on plum is not seen
 for(const u of [1,0])cell(u?768:832,896,64,64,()=>{g.translate(-4.5,-4);g.scale(.57,.57);arc(u,'#fff0d6')});
 // mouths: 0 under a muzzle, 1 on a plain face
 const line=(w,f)=>{g.strokeStyle=sInk;g.lineWidth=w;g.beginPath();f();g.stroke()},open=(f,ty)=>{g.fillStyle='#6d2c34';g.beginPath();f();g.fill();g.save();g.clip();g.fillStyle='#ec8b86';g.beginPath();g.ellipse(64,ty,24,16,0,0,P2);g.fill();g.restore();line(6.3,f)};
 const M=z=>{const ph=y=>{if(!z)line(6.8,()=>{g.moveTo(64,3);g.lineTo(64,y)})},y=z?44:36;return{
  smile:()=>{ph(y);if(z)line(8.8,()=>{g.moveTo(34,y-3);g.quadraticCurveTo(64,y+30,94,y-3)});else line(8.2,()=>{g.moveTo(30,y-3);g.bezierCurveTo(33,y+17,57,y+19,64,y);g.bezierCurveTo(71,y+19,95,y+17,98,y-3)})},
  laugh:()=>{ph(y);open(()=>{g.moveTo(32,y);g.quadraticCurveTo(64,y+(z?9:4),96,y);g.bezierCurveTo(97,y+34,80,y+50,64,y+50);g.bezierCurveTo(48,y+50,31,y+34,32,y);g.closePath()},y+48)},
  o:()=>{ph(y-2);g.fillStyle='#6d2c34';g.beginPath();g.ellipse(64,y+16,10,13,0,0,P2);g.fill();line(5.8,()=>g.ellipse(64,y+16,10,13,0,0,P2))},
  wobbly:()=>{ph(y+6);line(7,()=>{g.moveTo(38,y+17);g.quadraticCurveTo(50,y+4,64,y+11);g.quadraticCurveTo(78,y+18,90,y+9)})},
  cat:()=>{ph(y);line(7.2,()=>{g.moveTo(32,y);g.quadraticCurveTo(47,y+19,64,y);g.quadraticCurveTo(81,y+19,96,y)})},flat:()=>{ph(y+6);line(7,()=>{g.moveTo(42,y+8);g.quadraticCurveTo(64,y+12,86,y+7)})},
  tongue:()=>{ph(y);g.fillStyle='#ec8b86';g.beginPath();g.ellipse(76,y+15,10,13,-.15,0,P2);g.fill();line(5,()=>g.ellipse(76,y+15,10,13,-.15,0,P2));line(7.2,()=>{g.moveTo(34,y-3);g.quadraticCurveTo(64,y+22,94,y-3)})},
  grin:()=>{ph(y);open(()=>{g.moveTo(30,y-3);g.quadraticCurveTo(64,y+9,98,y-3);g.bezierCurveTo(95,y+25,80,y+34,64,y+34);g.bezierCurveTo(48,y+34,33,y+25,30,y-3);g.closePath()},y+38)}}};
 for(const z of [0,1]){const S=M(z);WFM.forEach((k,i)=>cell(i*128,512+z*128,128,128,S[k]))}
 // brows: one soft mark of the brush, thick in the middle. outer end right
 const brow=(k,full)=>{const Y={soft:[40,24,36],up:[36,12,32],worry:[22,24,44],stern:[46,32,26]}[k],w=full?10.5:6;g.fillStyle='rgb(0,170,0)';g.beginPath();const pt=(t,h)=>{const x=16+t*96,y=(1-t)*(1-t)*Y[0]+2*t*(1-t)*Y[1]+t*t*Y[2];return[x,y+h*w*Math.pow(Math.sin(Math.min(1,t*.86+.12)*3.14),.6)]};for(let i=0;i<=20;i++)g.lineTo(...pt(i/20,-1));for(let i=20;i>=0;i--)g.lineTo(...pt(i/20,1));g.closePath();g.fill();g.strokeStyle='rgb(0,170,0)';g.lineWidth=4;g.stroke()};
 for(const f of [0,1])WFB.forEach((k,i)=>cell((f*4+i)*128,768,128,64,()=>brow(k,f)));
 // blush: a dab of wet colour, a little darker on its rim. freckles: five dots
 cell(512,832,128,64,()=>{g.translate(64,32);g.scale(1.75,1);const q=g.createRadialGradient(0,0,0,0,0,29);q.addColorStop(0,'rgba(255,143,158,.97)');q.addColorStop(.55,'rgba(255,143,158,.9)');q.addColorStop(.82,'rgba(255,143,158,.36)');q.addColorStop(1,'rgba(252,134,148,0)');g.fillStyle=q;g.fillRect(-36,-32,72,64)});
 cell(0,832,128,64,()=>{g.translate(64,32);g.scale(1.75,1);const q=g.createRadialGradient(0,0,0,0,0,29);q.addColorStop(0,'rgba(240,112,96,.52)');q.addColorStop(.5,'rgba(240,112,96,.42)');q.addColorStop(1,'rgba(238,116,96,0)');g.fillStyle=q;g.fillRect(-36,-32,72,64)});   // a hint of colour only: the guy
 cell(128,832,128,64,()=>{g.fillStyle='rgba(170,92,60,.62)';for(const [x,y,r] of [[34,30,4],[54,20,3.4],[62,40,4],[84,26,3.6],[98,40,3.2]]){g.beginPath();g.arc(x,y,r,0,P2);g.fill()}});
 g.restore()});
// ---------- 3. bodies: small round shoulders, the weight low ----------
Object.assign(WBD,{
 sguy:{h:2.12,hd:.67,nl:.0,al:.63,hip:.6,kn:.345,wa:.85,hx:.112,sh:[.241,.1],ax:[.07,.105],ar:1.66,lr:1.4,shoe:[.33,.098,.15],hk:1.2,hz:.05,ro:WRO([.172,.202,.218,.216,.222,.225,.196,.135,.098,.088],[.138,.162,.18,.184,.177,.162,.134,.098,.08,.072],[.138,.162,.177,.164,.156,.152,.138,.112,.092,.082])},
 spear:{h:1.86,hd:.68,nl:-.06,al:.56,hip:.42,kn:.25,wa:.66,hx:.112,sh:[.19,.1],ax:[.1,.16],ar:1.75,lr:1.5,shoe:[.325,.108,.15],hk:1.15,hz:.05,ro:WRO([.235,.275,.302,.3,.274,.23,.182,.128,.1,.09],[.19,.24,.278,.285,.255,.2,.146,.105,.085,.078],[.185,.212,.226,.216,.2,.184,.158,.124,.1,.09])},
 ssm:{h:1.8,hd:.68,nl:-.06,al:.54,hip:.42,kn:.25,wa:.65,hx:.1,sh:[.165,.095],ax:[.085,.14],ar:1.5,lr:1.32,shoe:[.3,.096,.145],hk:1.08,hz:.045,ro:WRO([.195,.23,.25,.236,.214,.19,.156,.112,.088,.078],[.16,.196,.22,.215,.19,.16,.124,.092,.076,.068],[.16,.185,.2,.18,.16,.15,.132,.106,.086,.076])},
 sbig:{h:2.3,hd:.8,nl:-.08,al:.74,hip:.5,kn:.29,wa:.84,hx:.17,sh:[.32,.13],ax:[.13,.2],ar:2.6,lr:2.2,shoe:[.41,.142,.2],hk:1.75,hz:.07,ro:WRO([.32,.385,.43,.436,.415,.366,.285,.2,.15,.135],[.27,.345,.405,.425,.385,.3,.21,.15,.12,.11],[.26,.295,.32,.31,.3,.28,.235,.18,.14,.13])},
 segg:{h:1.66,hd:.72,nl:-.12,al:.48,hip:.32,kn:.2,wa:.54,hx:.115,sh:[.225,.11],ax:[.13,.18],ar:1.9,lr:1.4,shoe:[.29,.1,.13],hk:1.1,hz:.05,ro:WRO([.28,.33,.365,.37,.35,.3,.24,.185,.155,.145],[.235,.29,.335,.345,.315,.25,.19,.15,.13,.12],[.215,.25,.27,.262,.24,.22,.19,.155,.13,.12])},
 sfrog:{h:1.74,hd:.6,nl:-.05,al:.56,hip:.44,kn:.26,wa:.68,hx:.11,sh:[.165,.09],ax:[.12,.19],ar:1.3,lr:1.3,shoe:[.3,.09,.1],hk:1.2,hz:.06,ro:WRO([.21,.255,.282,.276,.24,.195,.148,.106,.084,.074],[.18,.228,.264,.266,.226,.172,.122,.09,.072,.064],[.17,.195,.206,.195,.168,.148,.122,.096,.076,.068])},
 dwade:{h:2.34,hd:.6,nl:.37,al:.5,hip:.67,kn:.353,wa:.96,hx:.1,sh:[.172,.15],ax:[.1,.12],ar:1.4,lr:.62,shoe:[.29,.096,.145],hk:1.1,hz:.0,ro:WRO([.22,.29,.318,.305,.266,.21,.166,.134,.113,.1],[.2,.268,.3,.29,.254,.196,.15,.124,.106,.095],[.2,.268,.296,.28,.238,.186,.146,.122,.106,.095],[0,0,0,0,0,0,0,0,0,0])},
 swade:{h:2.36,hd:.6,nl:.19,al:.58,hip:.82,kn:.46,wa:1.04,hx:.1,sh:[.165,.1],ax:[.1,.15],ar:1.4,lr:.62,shoe:[.3,.085,.09],hk:1.1,hz:.05,ro:WRO([.22,.28,.315,.31,.275,.215,.152,.105,.08,.07],[.19,.25,.295,.3,.262,.195,.135,.095,.076,.066],[.2,.255,.28,.255,.21,.17,.135,.1,.078,.068])}});
// ---------- 4. hands: a mitten with three soft finger ends and a thumb ----------
WHD.mitt=(c,s,m,o)=>{if(o.glove)m=w1Mt(o.glove,'knit',{g:.8,z:.2});const k=(o.k||1)*(o.mk||1),W=c.B.wr,x=s*W[0],y=W[1]+.012,z=W[2]+.002,I=-s,n=o.n==null?3:o.n;wBone=c.J(WJ.hand[s<0?0:1]);
 wkBall([x+I*.006*k,y-.062*k,z+.004*k],[.044*k,.082*k,.06*k],m,{nu:WHI?19:8,nv:WHI?11:4,box:.92,r:[.08,0,0],f:(u,v)=>{if(!WHI)return;const e=1-v,t=wkSm(.62,1,1-e*1),q=wkSm(.4,.02,v),zz=WV[2]/(.06*k);WV[1]-=q*.012*k*(n?Math.pow(Math.abs(Math.cos(zz*n*1.5708)),.7)-.4:0);WV[0]+=I*.022*k*q*q;WV[4]=1-(n?.2*q*Math.pow(Math.abs(Math.sin(zz*n*1.5708)),6)*(Math.abs(zz)<.9?1:0):0);if(o.curl){const d=.03*k-WV[1];if(d>0){const R=.11*k/o.curl,p=R-I*WV[0],a=d/R;WV[0]=I*(R-p*Math.cos(a));WV[1]=.03*k-p*Math.sin(a)}}}});
 if(WHI)wkTube([[x+I*.004*k,y-.03*k,z+.036*k],[x+I*.016*k,y-.056*k,z+.066*k],[x+I*.028*k,y-.09*k,z+.07*k]],[.024*k,.026*k,.02*k],m,{nu:9,nv:5,c1:1,c0:0})};
// ---------- 5. parts of a head ----------
// an ear: a soft thick leaf. o: lon,lat root; d direction, l length, w widths, th, in = how much the inside shows, rd roundness, up
const sEar=(h,c,s,o)=>{const p=h.pt(s*o.lon,o.lat,-(o.sink||.05)),d=h2Nm([s*o.d[0],o.d[1],o.d[2]||0]),b=o.b||[0,0,0],l=o.l+(o.sink||.05),P=[0,.34,.68,1].map(t=>[p[0]+d[0]*l*t+s*b[0]*Math.sin(t*3.14),p[1]+d[1]*l*t+b[1]*Math.sin(t*3.14),p[2]+d[2]*l*t+b[2]*Math.sin(t*3.14)]);wBone=c.J(WJ.ear[s<0?0:1]);wkEar(P,o.w,o.th||.04,o.cup==null?.3:o.cup,o.m||c.m.ear,{up:[s*(o.up||-.2),.05,1],in:o.in,rd:o.rd||.6,nu:o.nu||16,nv:o.nv||9});wBone=c.J(2)};
// a nose: a soft rounded triangle with one light
const sNose=(h,c,o)=>{const m=o.m||wkMat(c.L.nose||'#3a2626','felt',{g:.1,s:.75}),p=h.front(0,o.y,-(o.sink||.004));wkBall(p,[o.w,o.h,o.d||o.w*.7],m,{nu:WHI?27:7,nv:WHI?14:4,r:[-.18,0,0],f:()=>{const y=WV[1]/o.h;WV[0]*=1+.34*y*(o.tri==null?1:o.tri);WV[4]=.86+.14*wkSm(-1,.4,y)}})};
// a knitted cap that follows the skull. line(lon) lower edge in degrees, up how high it stands, tw where it leans
WHAT.s1cap=(c,h,o)=>{const m=o.m||w1Mt(o.c,o.t||'rib',{c2:o.c2,s:-.4,z:o.z||.24}),r2=w1Mt(o.rc||wkMul(m.c,.9),'rib',{s:-.4,z:.24}),L=o.line,up=o.up||.09,ln=o.lean||[0,0],nv=WHI?9:4;wBone=c.J(2);
 wkGrid(WHI?o.nu||30:12,nv,(u,v)=>{const lo=u*360-180,la=wL(L(lo),90,v),d=wkDir(lo,la),t=h.hit(d[0],d[1],d[2])+.022+up*Math.pow(v,1.6)*(1-.12*v)+.012*Math.sin(v*3.14),q=wkSm(.3,1,v);WV[0]=h.O[0]+d[0]*t+ln[0]*q;WV[1]=h.O[1]+d[1]*t;WV[2]=h.O[2]+d[2]*t+ln[1]*q;WV[4]=.88+.12*Math.sin(v*2.4);WV[11]=u;WV[12]=v},m,{w:1,c:h.O});
 const J=WHI?[[0,.004,.66],[-1.5,.03,.86],[2,.046,1],[9,.046,1],[13,.03,.95],[12,.012,.7]]:[[0,.01,1],[5,.046,1],[12,.01,1]];wkGrid(WHI?o.nu||30:12,J.length-1,(u,v,i,j)=>{const lo=u*360-180,q=J[j],d=wkDir(lo,L(lo)+q[0]*(o.cw||1)),t=h.hit(d[0],d[1],d[2])+q[1];WV[0]=h.O[0]+d[0]*t;WV[1]=h.O[1]+d[1]*t;WV[2]=h.O[2]+d[2]*t;WV[4]=q[2];WV[11]=u;WV[12]=v},r2,{w:1,c:h.O});
 if(o.patch&&WHI){const lo=o.pl||26,p=h.pt(lo,L(lo)+6*(o.cw||1),.048),n=h.nr(h.pt(lo,L(lo)+6,0)),e=h2Nm([n[2],0,-n[0]]),f=h2X(n,e),M=new THREE.Matrix4().set(e[0],f[0],n[0],p[0],e[1],f[1],n[1],p[1],e[2],f[2],n[2],p[2],0,0,0,1);wkBox([0,0,0],[.05,.036,.01],w1Mt(o.patch,'leather',{g:.6}),{m:M})}
 if(o.pom)wkBall([h.O[0]+ln[0],h.pt(0,90,.02+up*.9)[1]+.03,h.O[2]+ln[1]],[.05,.048,.05],w1Mt(o.pom,'fur',{s:-.4}),{nu:16,nv:10})};
// soft colours of a painted head: darker crown, light from above, warm low cheeks
const sWash=(c,x,y,z,o)=>{o=o||{};wkMix(5,c.dk,(o.top==null?.34:o.top)*wkSm(.0,.24,y+.12*wkSm(.1,-.2,z)));wkMix(5,c.dk,(o.back==null?.2:o.back)*wkSm(.05,-.2,z));wkMix(5,c.lt,(o.low==null?.22:o.low)*wGs(y+.1,.09)*wkSm(-.05,.15,z))};
// cheek fur: a flat ruff along the side of the head that ends in round scallops, like cut felt. T = [[lat of the tip, lat width, length, drop], ...], lon where it grows
const sRuff=(h,m,paint,o)=>{const n=o.T.length,k=WHI?7:3,J=WHI?[[-.5,.9],[.3,1],[.78,.6],[1,0],[.78,-.62],[.2,-1]]:[[-.3,1],[1,0],[0,-1]];for(const s of WS)wkGrid(n*k,J.length-1,(u,v,i,j)=>{const t=Math.min(n-1,i/k|0),f=i===n*k?1:(i%k)/k,[la0,lw,len,dr]=o.T[t],x=-Math.cos(f*Math.PI),p=Math.pow(Math.max(0,1-x*x),.5),q=J[j],la=la0-x*lw*.5,lo=o.lon,d=wkDir(lo*s,la),t0=h.hit(d[0],d[1],d[2]),r=q[0]<0?q[0]*.1:q[0]*len*p-.004*(1-p),z=q[1]*o.th*(.5+.5*p);
  WV[4]=1;WV[3]=0;const b=wkDir((lo-8)*s,la),tb=h.hit(b[0],b[1],b[2]);paint(h.O[0]+b[0]*tb,h.O[1]+b[1]*tb,h.O[2]+b[2]*tb);const M=wkSm(.4,.6,WV[3]);if(M>0)for(let e=0;e<3;e++)WV[5+e]=wL(WV[5+e],WV[8+e],M);WV[3]=0;wkMix(5,o.lt,(o.lk||.5)*Math.max(0,q[0]));
  WV[0]=h.O[0]+d[0]*(t0+r);WV[1]=h.O[1]+d[1]*(t0+r)-(dr||0)*Math.max(0,q[0])*p;WV[2]=h.O[2]+d[2]*(t0+r)+z-(q[0]>0?q[0]*.02:0);WV[4]=.88+.12*p;const g=[d[0]*.7,d[1]*.5+.1,q[1]>=0?.62:-.55],l=Math.hypot(...g);WV[14]=g[0]/l;WV[15]=g[1]/l;WV[16]=g[2]/l;WV[11]=u*2;WV[12]=v},m,{c:h.O,nrm:1})};
// a round ear: a soft button with a dish. o: lon,lat, r, th, out how far its middle stands off, tilt outwards
const sBtn=(h,c,o)=>{for(const s of WS){const p=h.pt(s*o.lon,o.lat,o.out),y=h2Nm([p[0]-h.O[0],p[1]-h.O[1],(p[2]-h.O[2])*.3]),z=h2Nm([s*(o.turn==null?.3:o.turn),.1,1]),x=h2Nm(h2X(y,z)),zz=h2X(x,y),M=new THREE.Matrix4().set(x[0],y[0],zz[0],p[0],x[1],y[1],zz[1],p[1],x[2],y[2],zz[2],p[2],0,0,0,1);wBone=c.J(WJ.ear[s<0?0:1]);{const nu=WHI?22:8,J=WHI?[[0,-1],[.62,-.86],[.93,-.42],[1,0],[.95,.4],[.84,.56],[.7,.3],[.4,-.02],[0,-.1]]:[[0,-1],[1,0],[0,.4]];wkGrid(nu,J.length-1,(u,v,i,j)=>{const a=u*sT,q=J[j];WV[0]=Math.sin(a)*o.r*q[0];WV[1]=Math.cos(a)*o.r*(o.hy||1)*q[0];WV[2]=q[1]*o.th;WV[3]=WHI&&j>4?(j===5?.36:j===6?.8:1):0;WV[4]=j>5?.9:1},c.m.ear,{w:1,m:M,c:[0,0,-o.th*.3]})}wBone=c.J(2)}};
// a round end for everything that grows: full root, fat middle, a tip like a finger. pw high = blunter
const sTS=[0,.24,.48,.67,.81,.91,.97,1],sRnd=(w,th,pw)=>Array.from({length:13},(_,k)=>{const t=k/12,p=t<.3?.76+.24*Math.sin(t/.3*1.5708):Math.pow(Math.max(0,1-Math.pow((t-.3)/.7,pw||2)),.62);return[w*Math.max(.02,p),th*Math.max(.04,p)]});
// a lock of hair: full root, round tip. P = [[lon,lat,height],...]
const sLock=(h,m,P,w,th,o)=>{o=o||{};if(!WHI&&!o.far)return;const Q=P.map(p=>h.pt(...p)),a=Q[0],b=Q[Q.length-1],up=h2Nm([(a[0]+b[0])/2-h.O[0],(a[1]+b[1])/2-h.O[1],(a[2]+b[2])/2-h.O[2]]);wkTube(Q,WHI?sRnd(w,th,o.pw||1.7):[[w*.9,th*.9],[w,th],[w*.3,th*.3]],m,{nu:WHI?o.nu||14:5,nv:3,ts:sTS,mv:WHI||o.far!==2?3:2,up,c0:0,c1:0,soft:h.O,g:(u,t,s)=>{WV[4]=(s<-.3?.76:1)*(.93+.07*t);wkMix(5,m.c2,(.1+.3*wkSm(.1,.8,t))*(s>0?wkSm(0,.9,s):0))}})};
// a puff of the coat: a round lobe that takes the colour of its root and gets lighter towards the tip. a,b = [lon,lat,height]; ps = more points between
const sPuff=(h,m,paint,a,b,w,th,o)=>{o=o||{};const A=h.pt(...a),B=h.pt(...b),M=o.mid?h.pt(...o.mid):[0,1,2].map(e=>(A[e]+B[e])/2),K=[1,1,1];{const p=h.pt(a[0],a[1],0);WV[3]=0;WV[4]=1;for(let e=0;e<3;e++){WV[5+e]=m.c[e];WV[8+e]=m.c2[e]}paint(p[0],p[1],p[2]);const q=wkSm(.4,.6,WV[3]);for(let e=0;e<3;e++)K[e]=wL(WV[5+e],WV[8+e],q)}const T=wkHex(o.tip||K);
 wkTube([A,M,B],WHI?sRnd(w,th,o.pw||2.4):[[w*.9,th*.9],[w,th],[w*.4,th*.4]],m,{nu:WHI?o.nu||14:5,nv:3,ts:sTS,mv:2,up:o.up||h.nr(h.pt(a[0],a[1])),c1:0,c0:0,soft:h.O,g:(u,t)=>{for(let e=0;e<3;e++)WV[5+e]=wL(K[e],T[e],wkSm(.15,.75,t));WV[3]=0;WV[4]=.93+.07*t}})};
// the eye of everybody. x,y seen from the front, w half size of its patch
const sEye=(x,y,w,o)=>Object.assign({x,y,w:w*.6875,h:w*.844,flat:.45,far:1.14,lit:.8,up:.002},o),sG1=[.25,.37,.235,.265];
{const f=WFC.eye;WFC.eye=(n,s,F)=>{const q=f(n,s,F.human&&F.g1?Object.assign({},F,{human:0}):F);return Math.abs(q[2])===128&&q[3]===128?(q[2]>0?[q[0]+20,q[1]+12,88,108]:[q[0]-20,q[1]+12,-88,108]):q}}
const sHead=(o)=>Object.assign({g:.55,s:-.34,z:.5,hd:[72,32],g1:sG1,ears(){},ruffs:[]},o);
