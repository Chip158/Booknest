// ==== V23 YEAR 1: the fireworks ==== every spark is a sum of the time since its burst, so a slow phone sees the same picture, only fewer of them. One draw, the program of the lamp halos; the water knows four of them as lights
{const N=9000,g=new THREE.BufferGeometry(),mk=(k,n)=>{const a=new THREE.BufferAttribute(new Float32Array(N*n),n);a.setUsage(THREE.DynamicDrawUsage);g.setAttribute(k,a);return a},aP=mk('position',3),aC=mk('gcol',3),aZ=mk('gsize',1),aA=mk('galpha',1);mk('gnight',1);g.setDrawRange(0,0);
 const G3=GLOWPTS,u={};for(const k in G3.u)u[k]=G3.u[k];u.bendP={value:new THREE.Vector4(0,1e6,0,1)};u.uFog={value:new THREE.Vector2(9e3,1e4)};u.uRoomH={value:new THREE.Vector3(0,0,0)};u.uPo={value:1};
 const m=new THREE.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,vertexShader:G3.m.vertexShader,fragmentShader:G3.m.fragmentShader});for(const k of ['blending','blendEquation','blendSrc','blendDst','blendSrcAlpha','blendDstAlpha'])m[k]=G3.m[k];
 const pts=new THREE.Points(g,m);pts.frustumCulled=false;pts.visible=false;pts.renderOrder=3;pts.name='yrfire';scene.add(pts);scene.remove(FW.pts);FW.pts.geometry.dispose();FW.pts=pts;FW.flash.visible=false;scene.remove(FW.flash);
 const P=aP.array,C=aC.array,Z=aZ.array,A=aA.array,L=[],H=new Float32Array(1024),V=new THREE.Vector3(),cl=(v,a,b)=>v<a?a:v>b?b:v,TAU=6.2832,rnd=(a,b)=>a+Math.random()*(b-a);for(let i=0;i<1024;i++)H[i]=Math.random();
 const col=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b]},K={gold:col('#FFB84A'),honey:col('#FFE09A'),rose:col('#FF5F8A'),coral:col('#FF6B4A'),mint:col('#5FF0B4'),teal:col('#35CFEA'),sky:col('#6AA8FF'),violet:col('#A97BFF'),cream:col('#FFF0D2'),green:col('#93F06A'),white:col('#EAF0FF')};
 // the pairs: [first colour, what it turns into, heart of a double one]
 const PAL={gold:['gold','honey','coral'],rose:['rose','gold','cream'],teal:['teal','white','rose'],violet:['violet','rose','honey'],mint:['mint','teal','gold'],coral:['coral','gold','teal'],sky:['sky','violet','honey'],white:['white','sky','violet'],ghost:['cream','gold','rose'],green:['green','honey','violet']},PK=Object.keys(PAL);
 const FB=(i,n)=>{const y=1-(i+.5)*2/n,r=Math.sqrt(1-y*y),a=i*2.39996;return[Math.cos(a)*r,y,Math.sin(a)*r]};
 // kinds: n stars, v speed, k drag, f how fast it sinks, l life, tl how long (seconds) its tail stays in the air, z size of a head, tw glitter at the end
 const T3={
  ball:{n:92,v:33,k:2.6,f:1.6,l:2.2,tl:.20,z:1.45,tw:.5},
  double:{n:84,v:34,k:2.55,f:1.6,l:2.4,tl:.18,z:1.4,tw:.5,in:36},
  chrys:{n:84,v:32,k:2.0,f:2.2,l:3.2,tl:.85,z:1.45,tw:.8},
  ring:{n:48,v:28,k:2.35,f:1.4,l:2.3,tl:.12,z:1.6,tw:.35,in:22},
  willow:{n:58,v:22,k:1.3,f:4.7,l:5.8,tl:2.5,z:1.15,tw:.85,w:1},
  palm:{n:13,v:29,k:1.6,f:4.0,l:3.8,tl:1.6,z:2.1,tw:.4,w:1},
  crackle:{n:70,v:26,k:2.4,f:1.2,l:2.4,tl:.12,z:1.15,tw:.2,cr:1},
  heart:{n:56,v:24,k:2.4,f:.9,l:3.2,tl:.08,z:1.7,tw:.35,sh:1},
  umbrella:{n:70,v:24,k:2.4,f:.9,l:3.4,tl:.08,z:1.5,tw:.35,sh:1},
  ghost:{n:92,v:26,k:2.3,f:.35,l:8.5,tl:.03,z:1.25,tw:.10,sh:1},
  small:{n:46,v:19,k:2.8,f:1.4,l:1.7,tl:.16,z:1.15,tw:.5}};
 // pictures drawn with stars: [right, up, colour 0..2, hand]
 const shape=(id,n)=>{const o=[];if(id==='heart')for(let i=0;i<n;i++){const t=i/n*TAU,s=Math.sin(t);o.push([.98*s*s*s,.8*Math.cos(t)-.31*Math.cos(2*t)-.12*Math.cos(3*t)-.06*Math.cos(4*t)+.1,0])}
  else if(id==='umbrella'){for(let i=0;i<26;i++){const t=i/25*Math.PI;o.push([Math.cos(t),Math.sin(t)*.82+.05,0])}for(let j=0;j<4;j++)for(let i=1;i<5;i++){const t=i/5*Math.PI;o.push([-1+.5*j+.25-.25*Math.cos(t),.05+.13*Math.sin(t),1])}for(let i=0;i<12;i++)o.push([0,.05-i*.085,2]);for(let i=1;i<7;i++){const t=i/6*Math.PI;o.push([.13-.13*Math.cos(t),-.9-.13*Math.sin(t),2])}o.push([0,.98,2],[0,1.06,2])}
  else{// a sheet with two eyes and a smile. One sleeve is up
   for(let i=0;i<37;i++){const t=i/36*Math.PI;o.push([-Math.cos(t)*.66,.28+Math.sin(t)*.74,0])}for(const s of [-1,1])for(let i=1;i<15;i++){if(s>0&&i>4&&i<8)continue;o.push([s*(.66+.05*i/14),.28-i*.08,0])}for(let i=0;i<29;i++){const x=-1+i/14;o.push([x*.71,-.86+.09*Math.cos(x*Math.PI*3.0),0])}
   for(let i=0;i<9;i++)o.push([.70+i*.045,-.06+i*.072,0,1]);for(let i=0;i<9;i++){const t=2.6-i*.47;o.push([1.17+Math.cos(t)*.13,.60+Math.sin(t)*.13,0,1])}for(let i=0;i<7;i++)o.push([1.22-i*.085,.46-i*.105,0,1]);
   for(const s of [-1,1]){for(let i=0;i<8;i++){const t=i/8*TAU;o.push([s*.25+Math.cos(t)*.06,.36+Math.sin(t)*.10,1])}o.push([s*.25,.39,1],[s*.25,.33,1])}for(let i=0;i<7;i++){const t=(i/6-.5)*1.9;o.push([Math.sin(t)*.17,.17-Math.cos(t)*.09,2])}}return o};
 const YF=YR.fw={T:0,L,n:0,q:1,used:0,on:0,N,pts,Q:[],lit:null,log:[],m,quiet:0};
 // where he looks. a: -1..1 across the picture, e: 0..1 from the horizon to the top edge, d: how far. The bay is always meant when he looks at the water
 const fly=()=>{try{return OTR.F.on?OTR.F:null}catch(e){return null}},CD=new THREE.Vector3();
 const place=(a,e,d)=>{const c=camera,F=fly(),I=YF.aim,cp=I||c.position;/* aim: where the lens will be when it bursts, if somebody else holds it */c.getWorldDirection(CD);const pit=I?I.pit:Math.asin(cl(CD.y,-1,1)),az=I?I.az:Math.atan2(CD.x,CD.z),vh=c.fov*Math.PI/360,hh=Math.atan(Math.tan(vh)*c.aspect),top=Math.max(.16,pit+vh*.86),lo=F?-.12:Math.max(.07,Math.min(top*.45,pit-vh*.5)),el=lo+(top-lo)*cl(e,0,1);if(F)d=cl(d*.95,66,98);/* he flies towards it */const az2=az-a*Math.max(hh,.2)*.86,x=cp.x+Math.sin(az2)*d,z=cp.z+Math.cos(az2)*d;let y=cp.y+Math.tan(el)*d;if(!F)y=Math.max(y,x<-70?15:cp.y>9?22:27);return[x,Math.max(8,y),z]};
 // one shell. o: {k kind, a,e,d place in the picture or x,y,z, p colours, s size, up: seconds of the way up (0 = at once), u: quieter}
 const shot=YF.shot=o=>{const k=T3[o.k]||T3.ball,p=o.x!=null?[o.x,o.y,o.z]:place(o.a||0,o.e==null?.6:o.e,o.d||88),sz=o.s||1,pal=PAL[o.p]||PAL[PK[Math.random()*PK.length|0]];
  const cp=YF.aim||camera.position,cx=cp.x-p[0],cz=cp.z-p[2],cd=Math.hypot(cx,cz)||1,rx=cz/cd,rz=-cx/cd;/* (rx,rz): to the right as he sees it */
  let S=[];const v0=k.v*sz*(cd<60?.82:1);
  if(k.sh){const Q=shape(o.k,k.n);for(const q of Q)S.push([rx*q[0]*v0,q[1]*v0,rz*q[0]*v0,q[2],1,q[3]||0])}
  else if(o.k==='ring'){const t=rnd(-.7,.7),w=rnd(.25,.75),b=rnd(0,TAU);for(let i=0;i<k.n;i++){const a=i/k.n*TAU+b,c=Math.cos(a),s=Math.sin(a),X=c*Math.cos(t)-s*w*Math.sin(t),Y=c*Math.sin(t)+s*w*Math.cos(t),D=s*Math.sqrt(1-w*w);S.push([(rx*X+cx/cd*D)*v0,Y*v0,(rz*X+cz/cd*D)*v0,0,1])}for(let i=0;i<k.in;i++){const f=FB(i,k.in),q=v0*.34;S.push([f[0]*q,f[1]*q,f[2]*q,2,.8])}}
  else if(o.k==='palm'){for(let i=0;i<k.n;i++){const a=i/k.n*TAU+rnd(-.2,.2),h=i%4===0?.95:rnd(.25,.6),r=Math.sqrt(1-h*h),q=v0*rnd(.86,1.05);S.push([Math.cos(a)*r*q,h*q,Math.sin(a)*r*q,0,rnd(.86,1)])}}
  else{const n=Math.round(k.n*(sz<.7?.7:1)),r0=rnd(0,TAU),c0=Math.cos(r0),s0=Math.sin(r0);for(let i=0;i<n;i++){const f=FB(i,n),q=v0*rnd(.90,1.03);let X=f[0]*c0-f[2]*s0,Y=f[1],W=f[0]*s0+f[2]*c0;if(k.w){Y=Y*.72+.32}S.push([X*q,Y*q,W*q,0,rnd(.82,1)])}if(k.in&&o.k==='double')for(let i=0;i<k.in;i++){const f=FB(i,k.in),q=v0*.46*rnd(.94,1.04);S.push([f[0]*q,f[1]*q,f[2]*q,2,.92])}}
  const up=o.up==null?1.75:o.up,wat=p[0]<-66||fly()&&p[0]<-60,q={k,id:o.k,p,S,pal:pal.map(c=>K[c]),t0:YF.T,up,b:0,sz,rx,rz,v0,y0:wat?0:12,s:Math.random()*1e3|0,u:o.u||0,fi:o.first?1:0,w:[rnd(-.5,.5),rnd(-.35,.35)],bx:rnd(-3,3),bz:rnd(-3,3)};L.push(q);if(up>.3&&!deaf())try{sfx(up>1.2?'yrup':'yrups',{x:p[0],z:p[2],ref:150,max:900,pid:null})}catch(e){}return q};
 // in a room one hears them only round midnight itself, not for half an hour through the wall
 const deaf=()=>YF.mute||document.hidden||IN.on&&!(YR.ny&&YR.ny.s!=null&&YR.ny.s>-15&&YR.ny.s<130);
 // the light a burst throws: on people, streets and snow (sky hook below), on Mocha's sheet, on the water
 const W=YRU.yfP.value,WC=YRU.yfC.value,wl=[0,0,0,0].map(()=>({s:null}));
 const lit=(q)=>{const c=q.pal[q.id==='ghost'?0:0],d=Math.hypot(q.p[0]-camera.position.x,q.p[2]-camera.position.z),k=cl(q.sz,.45,1.25)*(q.id==='small'?.7:1),R=YR.c,o=R[3]*.6;for(let i=0;i<3;i++)R[i]=(R[i]*o+(c[i]*.82+.18*Math.max(...c))*k)/(o+k);R[3]=Math.min(1,R[3]*.55+k);let b=wl[0];for(const e of wl)if(!e.s){b=e;break}else if(e.s.t0+e.s.up<b.s.t0+b.s.up)b=e;b.s=q;YF.log.push([+YF.T.toFixed(2),q.id]);if(YF.log.length>60)YF.log.shift();if(!q.u)try{const near=cl(1.1-d/240,.35,1)*(q.id==='small'?.5:1)*k;setTimeout(()=>{if(!deaf()){sfx('yrboom',{x:q.p[0],z:q.p[2],ref:150,max:900,pid:null,yr:near*(q.fi?2.1:1.5)});if(q.k.cr||q.k.w&&Math.random()<.7)setTimeout(()=>sfx('yrcrk',{x:q.p[0],z:q.p[2],ref:150,max:900,pid:null,yr:near*2}),q.k.cr?900:500)}},q.fi?140:Math.min(3200,d/34*1000))/* (the very first one is heard at once) */}catch(e){}};
 // ---- a picture of it
 const age0=a=>a*a*.6+a*.4,X4=new Float32Array(48),Y4=new Float32Array(48),F4=new Float32Array(48)/* (a willow has 41 of them: the last one fell out of the list and was no number, that was 'Computed radius is NaN') */;
 const draw=YF.draw=()=>{let n=0;const T1=YF.T,q0=YF.q*(L.length>9?.5:L.length>5?.7:1),put=(x,y,z,r,g,b,s,a)=>{if(n>=N||a<.012)return;const j=n*3;P[j]=x;P[j+1]=y;P[j+2]=z;C[j]=r;C[j+1]=g;C[j+2]=b;Z[n]=s;A[n]=a>1?1:a;n++};
  for(let li=L.length-1;li>=0;li--){const q=L[li],k=q.k,t=T1-q.t0;if(t<q.up){// on its way: a small gold seed with a tail that falls behind
    const s=t/q.up,at=e=>{const f=1-(1-e)*(1-e);return[q.p[0]+q.bx*(1-f)+Math.sin(e*19+q.s)*.12,q.y0+(q.p[1]-q.y0)*f,q.p[2]+q.bz*(1-f)+Math.cos(e*17+q.s)*.12]};for(let j=0;j<16;j++){const e=s-j*.021;if(e<0)break;const p=at(e),h=H[(q.s+j*7+(T1*20|0))&1023];put(p[0]+(h-.5)*j*.03,p[1]-j*.02*j,p[2],1,.78-.02*j,.42-.018*j,j?.62-.02*j:.95,(j?.62*Math.pow(1-j/16,1.4)*(.45+h*.8):.95)*(s>.93?(1-s)/.07:1))}continue}
   const e=t-q.up;if(!q.b){q.b=1;lit(q);if(YF.onb)try{YF.onb(q)}catch(_){}}const life=k.l*(k.sh?1:.96+.04*(q.s%7)/7);if(e>life){L.splice(li,1);for(const w of wl)if(w.s===q)w.s=null;continue}
   // the flash: a wide breath of colour in the sky behind it, never a white ball
   if(e<.5&&n<N){const f=1-e/.5,c=q.pal[0];put(q.p[0],q.p[1],q.p[2],c[0]*.8+.2,c[1]*.8+.2,c[2]*.8+.2,30*q.sz,.22*f*f);put(q.p[0],q.p[1],q.p[2],1,.95,.86,5*q.sz*(1-f*.4),.5*f*f*f*f)}
   // the tail: sparks at even steps between where a star is and where it was a moment ago, so it is a line and never a row of dots
   const K1=k.k,v=q.v0,A0=(1-Math.exp(-K1*e))/K1,e1=Math.max(0,e-k.tl),A1=(1-Math.exp(-K1*e1))/K1,tr=Math.max(1,Math.min(Math.round((k.w?40:34)*q0),Math.ceil((v*(A0-A1)+(k.w?age0(e-e1):0))/(k.z*.21)))),br0=k.w?.8:.55,gap=Math.min(1.5,(v*(A0-A1)+(k.w?age0(e-e1):0))/tr*.9);/* a tail is a line: when its sparks are far apart they are wider */for(let j=0;j<=tr;j++){const a=A0-(A0-A1)*j/tr,tj=j?-Math.log(Math.max(1e-6,1-K1*a))/K1:e,age=e-tj;X4[j]=a;Y4[j]=k.f*(tj-a)+(j?age*age*(k.w?1.1:.7)+age*.5:0);F4[j]=j?br0*Math.pow(1-j/(tr+1),k.w?.9:1.1)*cl((v*(A0-A1)+(k.w?age0(e-e1):0))/tr/(k.z*.24)+.12,0,1):1}
   const r=e/life,on=e<.12?.35+.65*e/.12:1,c1=q.pal[0],c2=q.pal[1],c3=q.pal[2],mix=k.sh?0:cl((r-.36)/.3,0,1),hot=Math.exp(-e*7)*.7,em=cl((r-.62)/.38,0,1),fr=T1*17|0,wx=q.w[0]*e,wz=q.w[1]*e,S=q.S;
   for(let i=0;i<S.length;i++){const s=S[i],rl=r/s[4];if(rl>=1)continue;let br=on*(rl<.55?1:Math.pow(1-(rl-.55)/.45,k.sh?.8:1.25));const h=H[(q.s+i*13+fr*5)&1023];if(rl>.42)br*=1-k.tw*cl((rl-.42)*3,0,1)*(h>.45?-.35:.92);
    let R=c1[0]+(c2[0]-c1[0])*mix,G=c1[1]+(c2[1]-c1[1])*mix,B=c1[2]+(c2[2]-c1[2])*mix;if(s[3]===2){R=c3[0];G=c3[1];B=c3[2]}else if(s[3]===1){R=c2[0];G=c2[1];B=c2[2]}
    if(k.cr&&rl>.5){// it comes apart into tiny white-gold sparks, each a little later than its neighbour
     const tp=.5+.34*H[(q.s+i*29)&1023],w=(rl-tp)*life;if(w>0){if(w<.42)for(let j=0;j<4;j++){const a=H[(i*7+j*91+q.s)&1023]*TAU,b=H[(i*17+j*53+q.s)&1023]*2-1,rr=w*7;put(q.p[0]+s[0]*X4[0]+Math.cos(a)*rr+wx,q.p[1]+s[1]*X4[0]-Y4[0]+b*rr-w*w*5,q.p[2]+s[2]*X4[0]+Math.sin(a)*rr+wz,1,.93,.74,.62,(1-w/.42)*(H[(i+j*11+fr*3)&1023]>.4?1:.2))}continue}}
    R+=(1-R)*hot;G+=(.95-G)*hot;B+=(.86-B)*hot;/* embers redden as they cool */G*=1-.38*em*(k.sh?0:1);B*=1-.55*em*(k.sh?0:1);
    let sx=s[0],sy=s[1],sz=s[2];if(s[5]&&e>.8){const w=Math.sin((e-.8)*5.2)*.34*cl((e-.8)*2,0,1),c=Math.cos(w),z=Math.sin(w),bx=.7*q.v0,ru=sx*q.rx+sz*q.rz-bx,u2=ru*c-sy*z+bx;sy=ru*z+sy*c;sx=q.rx*u2;sz=q.rz*u2}
    for(let j=0;j<=tr;j++){let al=br*F4[j];if(j&&k.w)al*=H[(q.s+i*7+j*31+fr)&1023]>.35?1.05:.45;if(al<.012)continue;const a=X4[j];if(!j)put(q.p[0]+sx*a+wx,q.p[1]+sy*a-Y4[0],q.p[2]+sz*a+wz,R+(1-R)*.72,G+(.98-G)*.72,B+(.94-B)*.72,k.z*(k.sh?.62:.55),al*(k.sh?.8:1)*(1-em));put(q.p[0]+sx*a+wx,q.p[1]+sy*a-Y4[j],q.p[2]+sz*a+wz,R,j&&k.w?G*(1-.018*j):G,j&&k.w?B*(1-.03*j):B,j?Math.max(k.z*(.62-.22*j/tr),gap):k.z*(1-.25*r),al)}}}
  // the water: how bright each burst still is
  let wk=0;for(let i=0;i<4;i++){const q=wl[i].s;if(!q||!L.includes(q)){W[i].w=0;wl[i].s=null;continue}const e=T1-q.t0-q.up,r=e/q.k.l,k=(e<.1?e/.1:1)*(r<.5?1:Math.max(0,1-(r-.5)/.5))*(1+1.1*Math.exp(-e*5))*cl(q.sz,.5,1.3)*(q.id==='small'?.6:1),c=q.pal[r>.45&&!q.k.sh?1:0];W[i].set(q.p[0],q.p[1],q.p[2],k*.5);WC[i].set(c[0],c[1],c[2]);wk=Math.max(wk,k)}YRU.yfK.value=wk;
  YF.used=n;g.setDrawRange(0,n);for(const a of [aP,aC,aZ,aA]){a.updateRange.offset=0;a.updateRange.count=n*a.itemSize;a.needsUpdate=true}pts.visible=n>0&&!IN.on;return n};
 // ---- phrases: fireworks breathe. [after seconds, kind, across, height, far, colours, size]
 const PH=YF.PH=[
  [[0,'chrys',0,.72,92,'gold',1.25]],[[0,'willow',-.35,.8,88,'gold',1.1],[1.4,'willow',.4,.7,96,'gold',1]],
  [[0,'ring',-.55,.55,90,'teal',.9],[.4,'ring',.05,.8,92,'rose',.95],[.8,'ring',.6,.58,90,'violet',.9]],
  [[0,'double',-.4,.7,94,'violet',1.05],[.9,'double',.42,.62,92,'mint',1]],
  [[0,'small',-.7,.35,86,'honey',.8],[.18,'small',-.35,.42,86,'rose',.8],[.36,'small',0,.48,86,'coral',.8],[.54,'small',.35,.42,86,'gold',.8],[.72,'small',.7,.35,86,'green',.8]],
  [[0,'crackle',.25,.72,90,'white',1]],[[0,'palm',-.1,.66,92,'gold',1.1],[1.1,'ball',.5,.5,90,'coral',.8]],
  [[0,'heart',.1,.66,88,'rose',1]],[[0,'ball',-.45,.76,96,'sky',1.05],[.7,'ball',.5,.72,92,'rose',.95],[1.3,'chrys',0,.55,88,'mint',.9]],[[0,'umbrella',-.1,.66,88,'sky',1]]];
 let nx=0,lp=-1;const auto=(dt,lv)=>{if((nx-=dt)>0)return;let i;do{i=Math.random()*PH.length|0}while(i===lp||T3[PH[i][0][1]].sh&&L.length>0);lp=i;let e=0;for(const q of PH[i]){cue(q,q[0]);e=Math.max(e,q[0])}nx=e+(lv>1?rnd(.7,1.9):rnd(3.2,6.5))+(T3[PH[i][0][1]].sh?3:0)/* a picture has the sky to itself */};
 const cue=YF.cue=(q,at)=>YF.Q.push([YF.T+at,q]);
 YF.clear=()=>{L.length=0;YF.Q.length=0;for(const w of wl)w.s=null;YRU.yfK.value=0;draw()};
 YF.step=(dt,lv)=>{YF.T+=dt;if(lv>0)auto(dt,lv);for(let i=YF.Q.length-1;i>=0;i--)if(YF.Q[i][0]<=YF.T){const [t,q]=YF.Q[i];YF.Q.splice(i,1);if(YF.T-t<2.5)shot({k:q[1],a:q[2]+rnd(-.06,.06),e:q[3],d:q[4],p:q[5],s:q[6],up:q[7]})}
  YR.c[3]*=Math.exp(-dt/.36);if(YR.c[3]<.004)YR.c[3]=0;if(L.length||pts.visible||YRU.yfK.value>0)draw();FW.live=YF.used;YF.on=L.length?1:0};
 let last=0;fwFrame=(dt,lv)=>{const n=performance.now(),d=Math.min(.5,Math.max(0,(n-(last||n))/1000));last=n;try{YF.step(YF.hold?0:d,YF.score?0:lv>1&&new Date().getMonth()===0?1:lv)/* after the ghost: single ones, now and then */}catch(e){if(!YF.err)console.error('YEAR fire',e);YF.err=e.message}};
 fwLaunch=now=>shot({k:PH[Math.random()*PH.length|0][0][1],a:rnd(-.7,.7),e:rnd(.4,.85),d:rnd(80,100),up:now?0:1.7});fwBurst=(x,y,z)=>shot({k:'ball',x,y,z,up:0});fwSpawn=()=>{};
 // town, snow and faces take the colour for a third of a second; the sky a little
 const HC=new THREE.Color(),CALM=(()=>{try{return matchMedia('(prefers-reduced-motion: reduce)')}catch(e){return{}}})();STYLE.skyHooks.push(()=>{const c=YR.c,k=IN.on?0:c[3]*(CALM.matches?.35:1);/* who asked his phone for calm gets a glow, no flashes */if(!(k>.01))return;HC.setRGB(c[0],c[1],c[2]);hemi.color.lerp(HC,.5*k);hemi.intensity*=1+.5*k;hemi.groundColor.lerp(HC,.25*k);const U=skyMat.uniforms;U.bot.value.lerp(HC,.055*k);U.top.value.lerp(HC,.03*k);if(U.cL)U.cL.value.lerp(HC,.16*k)});
 // his sheet is the best screen in town. At most a third, then he is white again
 {const e0=new THREE.Color();let o=0;V21.tick.push(()=>{const k=mocha.visible?YR.c[3]*.30:0;if(k>.004){if(!o)e0.copy(ghostMat.emissive);o=1;ghostMat.emissive.copy(e0).lerp(HC.setRGB(YR.c[0],YR.c[1],YR.c[2]),k)}else if(o){o=0;ghostMat.emissive.copy(e0)}})}
 // on a phone that cannot follow: fewer sparks, the same shapes (third on the list of card look)
 try{const f=v=>{YF.q=v?.55:1};f.at=3;window.LKX.down.push(f)}catch(e){}
 // sound: far, low and soft, and later than the light
 try{SFXR.yrup=d=>[ANZ(900,1.3,.05,{f2:2100,q:2.5,a:.5})];SFXR.yrups=d=>[ANZ(1100,.6,.045,{f2:2000,q:2.5,a:.2})];SFXR.yrboom=d=>{const k=(d&&d.yr||.6);return[AO(92,.7,.17*k,{f2:44,a:.014}),ANZ(240,.9,.10*k,{ft:'lowpass',f2:80,a:.012,q:.5}),ANZ(560,.34,.05*k,{ft:'lowpass',f2:180,at:.02})]};SFXR.yrcrk=d=>{const o=[],k=(d&&d.yr||.5);for(let i=0;i<13;i++)o.push(ANZ(2300+AR()*2100,.022,.10*k*(1-i/20),{at:AR()*.95,q:3}));return o}}catch(e){}
}
