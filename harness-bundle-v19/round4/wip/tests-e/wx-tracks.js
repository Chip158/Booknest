// ---- (1) the snow tells on everyone. After a snowfall (snowing now, or snow in the almanac within 30 h) every walker leaves marks in it: Mocha a soft drag line from his hem,
//  boots, paws, split hooves, a crow's three toes, a raccoon's little hands, the ghost friends a ring where they hovered, a thin line where a bike went. Live marks come from
//  the real walkers near the view; the hours before the page opened are rebuilt from the same sources the town runs on (his diary, everybody's day plan, Jot's mail round,
//  the peanut dish). They fill in while it snows (about 18 min), melt in rain and fade over the day. They lie on the real surface (navFloor + 1 cm, polygon offset), only
//  where the ground shader really shows snow (the same cover noise and switches as PATCH 'g'). ONE draw (one mesh, multiply blend), one program (prewarmed), no light, off on
//  Battery saver and in rooms. Buffers are made once; the frame hook only samples numbers.
const wxT={on:0,ok:1,err:null,mesh:null,mat:null,geo:null,MAXQ:2400,nq:0,base:0,boot:Date.now(),R:58,RR:[20,38,58],
  sp:new Float32Array(7000*10),sn:0,sr:new Float32Array(5000*10),srn:0,              // rebuilt hours: prints [x,y,z,yaw,t,C,R,kind,side,ga], ribbon points [x,y,z,t,C,R,kind,brk,ga,0]
  lp:new Float32Array(2600*10),lpn:0,lpi:0,lr:new Float32Array(1800*10),lrn:0,lri:0,  // live rings, same layouts
  A:null,aH:0,aN:0,aC0:0,aR0:0,cl:0,rl:0,                                             // almanac table (cumulative snow / rain minutes per hour from aH), live minutes since boot
  fx:0,fz:0,bx:1e9,bz:1e9,bt:0,dirty:0,t4:0,t8:0,tc:9,s0:0,job:null,ji:0,W:null,n8:0,stat:{built:0,ms:0,jobs:0}};
// print kinds: [half width, half length, strength, atlas cell, stride (0 = one stamp)]; ribbon kinds 8 hem, 9 bike: [half width, strength, cell, tile length]
const wxKP=[[.1,.19,.8,0,.66],[.09,.1,.78,1,.44],[.085,.1,.8,2,.5],[.1,.1,.72,3,.24],[.66,.66,.55,4,0],[.1,.12,.78,5,.4]],wxKR={8:[.34,.56,8,1.7],9:[.05,.75,9,.9]};
const wxV=new THREE.Vector3(),WXT_AT=[['position',3],['uv',2],['aW',3],['aS',3]];
// feet follow the body that walks: figure height (the kit's u.top, else the bounding box) sets print size and stride, the kit's hip width sets the spacing
//  (nothing hard-coded to today's bodies; bird, paw and bike marks keep their own sizes). sc = height / 2.15 m, clamped
const wxBB=new THREE.Box3();
function wxFig(g){let h=0,ox=0;try{const u=g&&g.userData;h=(+(u&&u.top)||0)*(g&&g.scale?g.scale.y:1);const B=u&&u.wk&&u.wk.B;if(B&&B.hip)ox=Math.abs(B.hip[0])*(g.scale?g.scale.x:1);if(!h&&g){wxBB.setFromObject(g);h=wxBB.max.y-wxBB.min.y}}catch(e){}const sc=Math.max(.35,Math.min(1.5,(h||2.15)/2.15));return[sc,ox>.02?Math.min(.3,ox*.8):.1*sc]}
function wxSpecies(c){const s=String(c&&c.species||'');if(c&&(c.kind==='ghost'||/ghost/.test(s)))return 4;if(/crow|heron|goose|owl|duck|gull/.test(s))return 3;if(/goat|sheep|moose|deer|elk/.test(s))return 2;if(/cat|beagle|dog|fox/.test(s)&&c.kind==='pet')return 1;if(/moth|bat/.test(s))return -1;return 0}
// ---- the atlas: 4 x 4 cells of 128 px, alpha = how deep the mark is (drawn once, at the first snow)
function wxAtlas(){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d'),E=(cx,cy,rx,ry,a,r)=>{g.save();g.translate(cx,cy);g.rotate(r||0);g.scale(rx,ry);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,`rgba(255,255,255,${a})`);q.addColorStop(.62,`rgba(255,255,255,${a*.82})`);q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore()},C=(i,f)=>{g.save();g.translate((i%4)*128,Math.floor(i/4)*128);f();g.restore()};
  C(0,()=>{E(64,44,30,40,.95);E(64,100,24,24,.9);g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,.16)';for(let y=26;y<76;y+=17)g.fillRect(38,y,52,5)});// boot: forefoot and heel, a little tread
  C(1,()=>{E(64,86,30,24,.95);for(const [x,y] of [[30,48],[52,32],[76,32],[98,48]])E(x,y,13,16,.9)});// paw: pad and four toes
  C(2,()=>{E(44,64,18,46,.95,-.08);E(84,64,18,46,.95,.08)});// split hoof
  C(3,()=>{g.strokeStyle='rgba(255,255,255,.9)';g.lineCap='round';g.lineWidth=9;g.beginPath();for(const a of [-.5,0,.5]){g.moveTo(64,80);g.lineTo(64+Math.sin(a)*46,80-Math.cos(a)*50)}g.moveTo(64,80);g.lineTo(64,116);g.stroke()});// three toes and a spur
  C(4,()=>{for(const [w,a] of [[22,.35],[12,.6]]){g.strokeStyle=`rgba(255,255,255,${a})`;g.lineWidth=w;g.beginPath();g.arc(64,64,46,0,7);g.stroke()}});// a ghost's ring
  C(5,()=>{E(64,84,26,26,.92);for(let i=0;i<5;i++){const a=-1+i*.5;E(64+Math.sin(a)*36,80-Math.cos(a)*40,7,15,.88,a)}});// a raccoon's hand
  C(8,()=>{const d=g.createImageData(128,128);for(let y=0;y<128;y++){const v=(y-64)/64,b=Math.exp(-Math.pow(Math.abs(v)/.62,3.2));for(let x=0;x<128;x++){const r=.85+.15*Math.sin(x/128*6.2832*3+v*2.2),e=Math.max(0,b*r*(1-.25*Math.exp(-Math.pow((Math.abs(v)-.55)/.12,2))));d.data.set([255,255,255,Math.round(255*Math.min(1,e*.95))],(y*128+x)*4)}}g.putImageData(d,0,256)});// his hem: a soft band, a slow ripple, no ends
  C(9,()=>{const d=g.createImageData(128,128);for(let y=0;y<128;y++){const v=(y-64)/64,b=Math.exp(-Math.pow(Math.abs(v)/.55,4));for(let x=0;x<128;x++){const t=(x%16)<9?1:.72;d.data.set([255,255,255,Math.round(255*b*t*.95)],(y*128+x)*4)}}g.putImageData(d,128,256)});// a tyre
  const t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;return t}
// ---- the one material: multiply (dst x src), fog and bend like the ground, the snow cover of PATCH 'g' recomputed per fragment so a mark never sits on bare paving
function wxMat(){if(wxT.mat)return wxT.mat;const U=THREE.UniformsUtils.merge([THREE.UniformsLib.fog,{map:{value:null},wxU:{value:new THREE.Vector4()},wxC:{value:new THREE.Vector4(0,0,0,0)}}]);U.map.value=wxAtlas();U.bendP=BEND;
  const m=new THREE.ShaderMaterial({uniforms:U,fog:true,transparent:true,depthWrite:false,depthTest:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.ZeroFactor,blendDst:THREE.SrcColorFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,
   vertexShader:'uniform vec4 bendP;uniform vec4 wxU;attribute vec3 aW;attribute vec3 aS;varying vec2 vUv;varying vec3 vS;varying vec2 vXZ;\n#include <fog_pars_vertex>\nvoid main(){vUv=uv;vXZ=position.xz;float age=max(0.,wxU.x-aW.x);float k=aS.y*exp(-max(0.,wxU.y-aW.y)/18.)*exp(-max(0.,wxU.z-aW.z)/40.)*(1.-smoothstep(32400.,64800.,age))*(.5+.5*exp(-age/10800.));vS=vec3(aS.x,k,aS.z);vec4 mvPosition=modelViewMatrix*vec4(position,1.);'+BEND_GLSL+'gl_Position=projectionMatrix*mvPosition;if(k<.004)gl_Position=vec4(2.,2.,2.,1.);\n#include <fog_vertex>\n}',
   fragmentShader:'uniform sampler2D map;uniform vec4 wxC;varying vec2 vUv;varying vec3 vS;varying vec2 vXZ;\n#include <fog_pars_fragment>\nfloat wxH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float wxN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wxH(i),wxH(i+vec2(1.,0.)),f.x),mix(wxH(i+vec2(0.,1.)),wxH(i+vec2(1.,1.)),f.x),f.y);}\nvoid main(){float cl=mod(vS.z,4.),rw=floor(vS.z/4.);vec2 q=(vec2(cl,3.-rw)+.03+.94*vec2(fract(vUv.x),clamp(vUv.y,0.,1.)))*.25;float a=texture2D(map,q).a;float n=wxN(vXZ*.42)*.55+wxN(vXZ*1.6)*.3+wxN(vXZ*5.3)*.15;float cov=vS.x<-.5?0.:vS.x>.95?max(wxC.x,wxC.y):wxC.x*smoothstep(.26,.45,n);a*=vS.y*cov;if(a<.004)discard;vec3 c=mix(vec3(1.),vec3(.52,.6,.75)-wxC.z*vec3(.08,.07,.03),a);\n#ifdef USE_FOG\n#ifdef FOG_EXP2\nfloat ff=1.-exp(-fogDensity*fogDensity*fogDepth*fogDepth);\n#else\nfloat ff=smoothstep(fogNear,fogFar,fogDepth);\n#endif\nc=mix(c,vec3(1.),ff);\n#endif\ngl_FragColor=vec4(c,1.);}'});
  m.side=THREE.DoubleSide;m.name="wxTracks";m.userData.noBend=1;return wxT.mat=m}
function wxGeo(nq){const g=new THREE.BufferGeometry(),nv=nq*4,I=new Uint16Array(nq*6);for(let q=0;q<nq;q++){const v=q*4,i=q*6;I[i]=v;I[i+1]=v+1;I[i+2]=v+2;I[i+3]=v;I[i+4]=v+2;I[i+5]=v+3}
  const A=(n,k)=>{const a=new THREE.BufferAttribute(new Float32Array(nv*k),k);a.setUsage(THREE.DynamicDrawUsage);g.setAttribute(n,a);return a};A('position',3);A('uv',2);A('aW',3);A('aS',3);g.setIndex(new THREE.BufferAttribute(I,1));g.setDrawRange(0,0);return g}
function wxMesh(){if(wxT.mesh)return wxT.mesh;wxT.geo=wxGeo(wxT.MAXQ);const m=new THREE.Mesh(wxT.geo,wxMat());m.name='wxTracks';m.frustumCulled=false;m.castShadow=m.receiveShadow=false;m.renderOrder=-2;m.visible=false;m.raycast=()=>{};m.matrixAutoUpdate=false;scene.add(m);return wxT.mesh=m}
// a real quad (the same attributes) for the PREWARM pass, so the program is ready before the first snow
PREWARM.add('wx:tracks',()=>{const g=wxGeo(1),m=new THREE.Mesh(g,wxMat());const P=g.attributes.position.array;P.set([0,0,0,1,0,0,1,0,1,0,0,1]);g.attributes.aS.array.fill(1);g.setDrawRange(0,6);m.frustumCulled=false;return m});
// ---- weather sums: minutes of snow and of rain since the table's first hour (the almanac up to the page opening, then what really falls on screen)
function wxAlmK(k){return k==='snow'?[1,0]:k==='rain'?[0,1]:k==='drizzle'?[0,.5]:[0,0]}
function wxTable(){const now=wxT.boot,h1=Math.floor(now/36e5),h0=h1-56;if(wxT.A&&wxT.aH===h0)return;const n=h1-h0+1,A=new Float32Array((n+1)*2);for(let i=0;i<n;i++){let k='';try{k=WX.at(h0*36e5+i*36e5+18e5)}catch(e){}const w=wxAlmK(k);A[(i+1)*2]=A[i*2]+w[0]*60;A[(i+1)*2+1]=A[i*2+1]+w[1]*60}
  wxT.A=A;wxT.aH=h0;wxT.aN=n;const c=wxAlm(now);wxT.aC0=c[0];wxT.aR0=c[1]}
const wxAO=[0,0];
function wxAlm(t){const A=wxT.A,f=t/36e5-wxT.aH;if(!A||f<=0){wxAO[0]=wxAO[1]=0;return wxAO}const i=Math.min(wxT.aN-1,Math.floor(f)),r=Math.min(1,f-i);wxAO[0]=A[i*2]+(A[(i+1)*2]-A[i*2])*r;wxAO[1]=A[i*2+1]+(A[(i+1)*2+1]-A[i*2+1])*r;return wxAO}
// the snow spell the marks belong to: start of the latest snow within 30 h (0 = no fresh snow)
function wxSpell(now){let last=-1;for(let k=0;k<=30;k++){let w='';try{w=WX.at(now-k*36e5)}catch(e){}if(w==='snow'){last=k;break}}if(last<0)return WEATHER.kind==='snow'?now-6e5:0;let s=last;for(let k=last+1;k<=48;k++){let w='';try{w=WX.at(now-k*36e5)}catch(e){}if(w!=='snow')break;s=k}return Math.floor((now-s*36e5)/36e5)*36e5}
// ---- stamping. y = the walking floor + 1 cm; ga = how the ground shader covers that surface (lawn 1, pavement .3, road and square 0, like PATCH 'g')
function wxOut(x,z){if(Math.abs(x)>230||Math.abs(z)>230)return false;try{if(inHome(x,z))return false;const L=wxT.IP||(wxT.IP=PLACES.filter(q=>q.interior&&q.kind!=='home'&&q.w));for(let i=0;i<L.length;i++)if(inBuilding(L[i],x,z))return false;
   // only on the ground (and Lookout Hill, which holds snow): nothing on fountains, steps, ramps or statues, and no print hanging over a kerb (a kerb is .14 high: a short gap there, as when you step up)
   const f=navFloor(x,z),hl=byId.hill;if(f>.62&&!(hl&&Math.hypot(x-hl.x,z-hl.z)<34)||Math.abs(navFloor(x+.25,z)-f)>.1||Math.abs(navFloor(x-.25,z)-f)>.1||Math.abs(navFloor(x,z+.25)-f)>.1||Math.abs(navFloor(x,z-.25)-f)>.1)return false}catch(e){return false}return true}
function wxGa(y){return y<.03?1:Math.abs(y-.14)<.012?.3:Math.abs(y-.12)<.01?.1:y>.45&&y<.55?.3:Math.abs(y-.058)<.01||Math.abs(y-ROADTOP)<.012||Math.abs(y-.155)<.01?0:1}
// the snow surface: lawns in the town's batched ground sit a few cm above 0 here and there, so the flat low faces of every snow-covered ground mesh are rasterized once
//  into a half-metre grid of heights (max, in cm; built in slices before the rebuilt hours); paving and hills come from navFloor
const WXG={N:960,O:240,C:.5,a:null,k:null,L:null,i:0,j:0,done:0,ms:0,tri:0};
function wxGridJob(){const G=WXG;if(G.done)return true;const t0=performance.now();if(!G.a){G.a=new Uint8Array(G.N*G.N);G.k=new Uint8Array(G.N*G.N);G.L=[];scene.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||o===wxT.mesh)return;const m=o.material;if(m&&!Array.isArray(m)&&m.userData&&m.userData.gsnow!=null)G.L.push(o)});G.i=0;G.j=0}
  const V=[0,0,0,0,0,0,0,0,0],A=G.a,K=G.k,N=G.N;while(G.i<G.L.length&&performance.now()-t0<3){const o=G.L[G.i],g=o.geometry,P=g.attributes.position,I=g.index,n=I?I.count:P.count,e=o.matrixWorld.elements,gs=+o.material.userData.gsnow,CA=g.attributes.color;
    for(let c=0;c<60000&&G.j<n;c++,G.j+=3){for(let k=0;k<3;k++){const v=I?I.getX(G.j+k):G.j+k,x=P.getX(v),y=P.getY(v),z=P.getZ(v);V[k*3]=e[0]*x+e[4]*y+e[8]*z+e[12];V[k*3+1]=e[1]*x+e[5]*y+e[9]*z+e[13];V[k*3+2]=e[2]*x+e[6]*y+e[10]*z+e[14]}
      const ym=Math.max(V[1],V[4],V[7]);if(ym>.1||Math.min(V[1],V[4],V[7])<-.03)continue;const ux=V[3]-V[0],uy=V[4]-V[1],uz=V[5]-V[2],vx=V[6]-V[0],vy=V[7]-V[1],vz=V[8]-V[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,nl=Math.hypot(nx,ny,nz);if(nl<1e-9||Math.abs(ny)/nl<.9)continue;G.tri++;
      let cd=gs>.95?1:2;if(gs<-.5){cd=3;if(CA){let r=0,gg=0,b=0;for(let k=0;k<3;k++){const v=I?I.getX(G.j+k):G.j+k;r+=CA.getX(v);gg+=CA.getY(v);b+=CA.getZ(v)}if(gg>=r*1.15&&gg>=b*1.2)cd=1}}
      const q=Math.round((ym+.02)*100)+1,x0=Math.max(0,Math.floor((Math.min(V[0],V[3],V[6])+G.O)/G.C)),x1=Math.min(N-1,Math.floor((Math.max(V[0],V[3],V[6])+G.O)/G.C)),z0=Math.max(0,Math.floor((Math.min(V[2],V[5],V[8])+G.O)/G.C)),z1=Math.min(N-1,Math.floor((Math.max(V[2],V[5],V[8])+G.O)/G.C)),d=ux*vz-uz*vx;
      for(let zi=z0;zi<=z1;zi++)for(let xi=x0;xi<=x1;xi++){const px=(xi+.5)*G.C-G.O-V[0],pz=(zi+.5)*G.C-G.O-V[2],a=(px*vz-pz*vx)/d,b=(ux*pz-uz*px)/d,h=.36/Math.max(.5,Math.hypot(ux,uz,vx,vz));if(a<-h||b<-h||a+b>1+h)continue;const k=zi*N+xi;if(A[k]<q){A[k]=q;K[k]=cd}}}
    if(G.j>=n){G.i++;G.j=0}}G.ms+=performance.now()-t0;if(G.i>=G.L.length){G.done=1;G.L=null}return!!G.done}
function wxGY(x,z){const G=WXG;if(!G.a)return -1;const xi=Math.floor((x+G.O)/G.C),zi=Math.floor((z+G.O)/G.C);if(xi<0||zi<0||xi>=G.N||zi>=G.N)return -1;const v=G.a[zi*G.N+xi];return v?(v-1)/100-.02:-1}
function wxGK(x,z){const G=WXG;if(!G.k)return 0;const xi=Math.floor((x+G.O)/G.C),zi=Math.floor((z+G.O)/G.C);return xi<0||zi<0||xi>=G.N||zi>=G.N?0:G.k[zi*G.N+xi]}
function wxPut(A,i,x,z,yaw,t,C,R,kind,side){const f=navFloor(x,z),gy=wxGY(x,z),y=Math.max(f,gy),o=i*10,gc=gy>f+.005?wxGK(x,z):0;A[o]=x;A[o+1]=y+(WXG.done?.012:.05);A[o+2]=z;A[o+3]=yaw;A[o+4]=(t-wxT.base)/1e3;A[o+5]=C;A[o+6]=R;A[o+7]=kind;A[o+8]=side;A[o+9]=gc===1?1:gc===2?.3:gc===3?-1:wxGa(f)}
function wxSyn(x,z,yaw,t,kind,side){if(wxT.sn>=7000||!wxOut(x,z))return;const c=wxAlm(t);wxPut(wxT.sp,wxT.sn++,x,z,yaw,t,c[0],c[1],kind,side)}
function wxSynR(x,z,t,kind,brk){if(wxT.srn>=5000)return;if(!wxOut(x,z)){wxT.rb=1;return}const c=wxAlm(t),A=wxT.sr,o=wxT.srn*10;wxPut(A,wxT.srn,x,z,0,t,c[0],c[1],kind,0);const y=A[o+1],ga=A[o+9];A[o+3]=(t-wxT.base)/1e3;A[o+4]=c[0];A[o+5]=c[1];A[o+6]=kind;A[o+7]=brk||wxT.rb?1:0;A[o+8]=ga;A[o+9]=0;A[o+1]=y;wxT.rb=0;wxT.srn++}
// a walk along a polyline (x,z pairs) from t0 to t1: prints every stride, left and right, or ribbon points every .45 m
function wxWalk(P,n,t0,t1,kind,sc,fo){sc=sc||1;fo=fo||.1;const sz=kind===0||kind===2||kind===5;let L=0;for(let i=1;i<n;i++)L+=Math.hypot(P[i*2]-P[i*2-2],P[i*2+1]-P[i*2-1]);if(L<.5)return;const rib=kind>=8,st=rib?.45:(wxKP[kind][4]||.5)*(sz?sc:1);let s=0,side=1,nx=0;wxT.rb=1;
  for(let i=1;i<n;i++){const ax=P[i*2-2],az=P[i*2-1],bx=P[i*2],bz=P[i*2+1],d=Math.hypot(bx-ax,bz-az);if(d<1e-3)continue;const yaw=Math.atan2(bx-ax,bz-az),ux=(bx-ax)/d,uz=(bz-az)/d;
    while(nx<=s+d){const f=(nx-s)/d,lo=rib?0:wxT.lo||0,x=ax+(bx-ax)*f+uz*lo,z=az+(bz-az)*f-ux*lo,t=t0+(t1-t0)*(nx/L);if(kind===3&&L>7&&nx>2.6&&nx<L-2.6){nx+=st;continue}if(rib)wxSynR(x,z,t,kind,0);else if(kind===3){wxSyn(x-uz*.07,z+ux*.07,yaw,t,kind,1);wxSyn(x+uz*.07,z-ux*.07,yaw,t+1,kind,-1)}else{const o=(sz?fo:.08)*side;wxSyn(x+uz*o,z-ux*o,yaw,t,kind,side*(sz?sc:1));side=-side}nx+=st}s+=d}}
function wxRoute(ax,az,bx,bz,ag,t0,t1,kind,sc,fo){if(Math.hypot(bx-ax,bz-az)<1)return;let r=null;try{r=navRoute(ax,az,bx,bz,ag||null)}catch(e){}const P=r&&r.ok&&r.n>1?r.P:new Float32Array([ax,az,bx,bz]),n=r&&r.ok&&r.n>1?r.n:2;
  let L=0;for(let i=1;i<n;i++)L+=Math.hypot(P[i*2]-P[i*2-2],P[i*2+1]-P[i*2-1]);if(t1==null)t1=t0+L/2.4*1e3;else if(t0==null)t0=t1-L/2.4*1e3;wxWalk(P,n,t0,t1,kind,sc,fo)}
// ---- the hours before the page opened, rebuilt in small slices (about 3 ms a frame)
function wxPlanPt(T,b,t){const c=T.c;if(b&&b[3]==='mail'){const m=MAILR[Math.floor(hourAt(t)*60/6)%MAILR.length];return[m[0]+.8,m[1]+.8]}const f={c,n:{w:{x:0,z:0,ry:0,inP:null,hide:false}}};let o=null;try{o=tWhere(f,b)}catch(e){}return o?[o.x,o.z]:null}
function wxJobs(t0,t1){const J=[];
  // Mocha: the places in his diary in order, then from the last one to where he is now
  J.push(()=>{const D=(S.diary||[]).filter(e=>e&&e.k&&e.t>=t0&&e.t<=t1).sort((a,b)=>a.t-b.t);let pv=null;for(const e of D){const pid=String(e.k).split('.')[0];if(!byId[pid])continue;let q=null;try{q=spotWorld(pid,String(e.k).slice(pid.length+1))}catch(e2){}if(!q)continue;
    if(pv&&pv.pid!==pid)wxRoute(pv.x,pv.z,q.x,q.z,null,null,e.t-6e4,/\b(rode|biked|bike ride)\b/i.test(e.text||'')?9:8);pv={pid,x:q.x,z:q.z}}
    if(pv&&Math.hypot(pv.x-G.x,pv.z-G.z)>2)wxRoute(pv.x,pv.z,G.x,G.z,null,null,t1,8)});
  // everybody in town: their day plan sampled every 15 min; each change of place is a walk
  for(const T of TOWN.set)J.push(()=>{const c=T.c,k=wxSpecies(c);if(k<0)return;let hh=0;for(const ch of String(c.id))hh=(hh*31+ch.charCodeAt(0))%997;wxT.lo=(hh%9-4)*.09;const plan=d=>tPlan(c.id,d);let pb=null,pp=null;
    for(let t=t0;t<=t1;t+=9e5){const b=blockAt(plan(t),hourAt(t)),key=b?b.join('|'):'';if(pb!==null&&key!==pb){const q=wxPlanPt(T,b,t);if(k===4){if(q&&b&&b[3]==='spot')wxSyn(q[0],q[1],0,t,4,1)}else if(q&&pp){const f=wxFig(c.obj);wxRoute(pp[0],pp[1],q[0],q[1],T.a,null,t,k,f[0],f[1])}if(q)pp=q}else if(pb===null)pp=wxPlanPt(T,b,t);pb=key;
      if(c.id==='jot'&&b&&b[3]==='mail'){const m=MAILR[Math.floor(hourAt(t)*60/6)%MAILR.length];for(let j=0;j<5;j++){const a=j*1.3+t%7;wxSyn(m[0]+.8+Math.cos(a)*.5,m[1]+.8+Math.sin(a)*.5,a,t+j*2e4,3,j%2?1:-1)}}}});
  J.push(()=>{wxT.lo=0});
  // Wendell: his own plan; on a snack night (1 night in 3) a little round to the bins by his side yard at 1 am, on his hands
  J.push(()=>{const nb=byId.neighbor;if(!nb)return;const dr=[nb.dx,nb.dz],pt=b=>{if(!b)return dr;if(b[2]==='go'&&byId[b[3]])return[byId[b[3]].dx,byId[b[3]].dz];if(b[3]==='porch')return[dr[0]+.6,dr[1]+.9];return dr};let pb=null,pp=dr;
    for(let t=t0;t<=t1;t+=9e5){const P=planFor('wendell',t),b=blockAt(P,hourAt(t)),key=b?b.join('|'):'';if(pb!==null&&key!==pb){const q=pt(b);if(Math.hypot(q[0]-pp[0],q[1]-pp[1])>1)wxRoute(pp[0],pp[1],q[0],q[1],null,null,t,0);pp=q;
      if(b&&b[5]==='snack'){const a=(nb.ry||0)+Math.PI/2,x1=dr[0]+Math.sin(a)*5.5,z1=dr[1]+Math.cos(a)*5.5+2;wxRoute(dr[0],dr[1],x1,z1,null,t,null,5);wxRoute(x1,z1,dr[0]+.4,dr[1]+.2,null,t+12e4,null,5)}}pb=key}});
  // the crow at your peanut dish: hops round the porch and over to the mailbox, the morning after peanuts were out
  J.push(()=>{const y=S.you,h=y&&y.home,cb=byId.cabin;if(!h||!cb)return;const pea=+h.pea||0,came=y.crow&&y.crow.d===curDay();if(!(pea&&pea>=t0-12*36e5||came))return;const tt=Math.max(t0,Math.min(t1,dFromKey(dkey(t1)).getTime()+6.6*36e5));
    for(let j=0;j<16;j++){const q=toWorld(cb,-2.2+Math.sin(j*1.9)*.9+j*.05,8.3+Math.cos(j*1.3)*.6+j*.12);wxSyn(q.x,q.z,j*.7,tt+j*9e3,3,j%2?1:-1)}});
  return J}
function wxJobTick(){if(!WXG.done){wxGridJob();return}const J=wxT.job;if(!J)return;const t=performance.now();while(wxT.ji<J.length&&performance.now()-t<3){try{J[wxT.ji]()}catch(e){wxT.err='job:'+e.message}wxT.ji++;wxT.dirty=1}if(wxT.ji>=J.length){wxT.job=null;wxT.stat.jobs++}}
function wxStart(s0,keep){wxT.s0=s0;wxT.sn=wxT.srn=0;if(!keep){wxT.lpn=wxT.lpi=wxT.lrn=wxT.lri=0;wxT.cl=wxT.rl=0;wxT.boot=Date.now();wxT.base=wxT.boot-3*864e5;wxTable()}wxT.uC=wxT.aC0+wxT.cl;wxT.uR=wxT.aR0+wxT.rl;if(!wxT.W){wxT.W=new Float32Array((CAST.length+3)*4);wxT.K=Int8Array.from(CAST,wxSpecies)}wxT.W.fill(1e9);
  let t0=Math.max(s0,wxT.boot-18*36e5);{const cB=wxT.aC0;for(let t=wxT.boot;t>t0;t-=9e5)if(cB-wxAlm(t)[0]>75){t0=t;break}}wxT.job=t0<wxT.boot-6e4?wxJobs(t0,wxT.boot):null;wxT.ji=0;wxT.dirty=1}
// ---- live: walkers near the view, sampled 8 times a second (numbers only)
function wxLive(i,x,z,kind,yaw0){const W=wxT.W,o=i*4;let lx=W[o],lz=W[o+1];const d=Math.hypot(x-lx,z-lz);if(d>3.5||lx>1e8){W[o]=x;W[o+1]=z;W[o+2]=0;if(kind>=8)wxT.lbrk=1;return}if(d<.02)return;
  const F=wxT.FS,sz=kind===0||kind===2||kind===5,sc=sz&&F[i*2]?F[i*2]:1,st=kind>=8?.45:(wxKP[kind][4]||.5)*sc,yaw=Math.atan2(x-lx,z-lz),ux=(x-lx)/d,uz=(z-lz)/d;let a=W[o+2]+d;const now=Date.now(),C=wxT.aC0+wxT.cl,R=wxT.aR0+wxT.rl;
  while(a>=st){a-=st;const f=1-a/d,px=lx+(x-lx)*Math.max(0,Math.min(1,f)),pz=lz+(z-lz)*Math.max(0,Math.min(1,f));if(!wxOut(px,pz)){if(kind>=8)wxT.lbrk=1;continue}
    if(kind>=8){const A=wxT.lr,k=wxT.lri,q=k*10;wxPut(A,k,px,pz,0,now,C,R,kind,0);const y=A[q+1],ga=A[q+9];A[q+3]=(now-wxT.base)/1e3;A[q+4]=C;A[q+5]=R;A[q+6]=kind;A[q+7]=wxT.lbrk||wxT.lk!==i?1:0;A[q+8]=ga;A[q+9]=0;A[q+1]=y;wxT.lbrk=0;wxT.lk=i;wxT.lri=(k+1)%1800;wxT.lrn=Math.min(1800,wxT.lrn+1)}
    else{const s=W[o+3]>0?1:-1;W[o+3]=-s;const ox=kind===3?.07:sz?(F[i*2+1]||.1):.08;wxPut(wxT.lp,wxT.lpi,px+uz*ox*s,pz-ux*ox*s,yaw,now,C,R,kind,s*sc);wxT.lpi=(wxT.lpi+1)%2600;wxT.lpn=Math.min(2600,wxT.lpn+1);
      if(kind===3){wxPut(wxT.lp,wxT.lpi,px-uz*ox*s,pz+ux*ox*s,yaw,now+1,C,R,kind,-s);wxT.lpi=(wxT.lpi+1)%2600;wxT.lpn=Math.min(2600,wxT.lpn+1)}}wxT.dirty=1}
  W[o]=x;W[o+1]=z;W[o+2]=a}
function wxSample(){const fx=wxT.fx,fz=wxT.fz,R2=46*46;if(!wxT.FS||(wxT.n8=(wxT.n8+1)%480)===1){const F=wxT.FS||(wxT.FS=new Float32Array((CAST.length+3)*2));for(let i=0;i<CAST.length;i++)if(CAST[i].obj){const f=wxFig(CAST[i].obj);F[i*2]=f[0];F[i*2+1]=f[1]}try{const f=wxFig(visitor);F[CAST.length*2]=f[0];F[CAST.length*2+1]=f[1]}catch(e){}}
  for(let i=0;i<CAST.length;i++){const c=CAST[i],g=c.obj;if(!g||!g.visible||!g.parent)continue;const x=g.position.x,z=g.position.z;if((x-fx)*(x-fx)+(z-fz)*(z-fz)>R2||g.position.y-navFloor(x,z)>.4){wxT.W[i*4]=1e9;continue}const k=wxT.K[i];if(k<0||k===4)continue;wxLive(i,x,z,k===1&&c.kind!=='pet'?0:k)}
  const n=CAST.length;if(visitor&&visitor.visible){let bk=0;try{bk=WKIT.you.helm?1:0}catch(e){}wxLive(n,YOU.x,YOU.z,bk?9:0)}else wxT.W[n*4]=1e9;
  if(mocha.visible&&G.mode!=='trip'&&!G.lift&&mocha.position.y-navFloor(G.x,G.z)<1.3)wxLive(n+1,G.x,G.z,G.biking?9:8);else wxT.W[(n+1)*4]=1e9}
// ---- build the mesh around the view: newest marks win when there are too many
function wxQuad(q,ax,ay,az,bx,by,bz,cx,cy,cz,dx,dy,dz,u0,v0,u1,v1,tt,C,R,ga,k,cell){const g=wxT.geo,P=g.attributes.position.array,U=g.attributes.uv.array,W=g.attributes.aW.array,S_=g.attributes.aS.array,v=q*4;
  P[v*3]=ax;P[v*3+1]=ay;P[v*3+2]=az;P[v*3+3]=bx;P[v*3+4]=by;P[v*3+5]=bz;P[v*3+6]=cx;P[v*3+7]=cy;P[v*3+8]=cz;P[v*3+9]=dx;P[v*3+10]=dy;P[v*3+11]=dz;
  U[v*2]=u0;U[v*2+1]=v0;U[v*2+2]=u1;U[v*2+3]=v0;U[v*2+4]=u1;U[v*2+5]=v1;U[v*2+6]=u0;U[v*2+7]=v1;
  for(let j=0;j<4;j++){W[(v+j)*3]=tt;W[(v+j)*3+1]=C;W[(v+j)*3+2]=R;S_[(v+j)*3]=ga;S_[(v+j)*3+1]=k;S_[(v+j)*3+2]=cell}}
function wxAlive(t,C,R){const age=wxT.now-t;return age<64800&&Math.exp(-Math.max(0,wxT.uC-C)/18)*Math.exp(-Math.max(0,wxT.uR-R)/40)>.02}
function wxPrints(A,n,q,r0,r1){const fx=wxT.fx,fz=wxT.fz,a2=r0*r0,b2=r1*r1;for(let i=n-1;i>=0&&q<wxT.MAXQ;i--){const o=i*10,x=A[o],z=A[o+2],d2=(x-fx)*(x-fx)+(z-fz)*(z-fz);if(d2>b2||d2<=a2||!wxAlive(A[o+4],A[o+5],A[o+6]))continue;const K=wxKP[A[o+7]],y=A[o+1],s=Math.sin(A[o+3]),c=Math.cos(A[o+3]),f=Math.abs(A[o+8])||1,hw=K[0]*f,hl=K[1]*f,rx=c*hw,rz=-s*hw,fx_=s*hl,fz_=c*hl,m=A[o+8]<0;
    wxQuad(q++,x-rx-fx_,y,z-rz-fz_,x+rx-fx_,y,z+rz-fz_,x+rx+fx_,y,z+rz+fz_,x-rx+fx_,y,z-rz+fz_,m?.999:0,0,m?0:.999,1,A[o+4],A[o+5],A[o+6],A[o+9],K[2],K[3])}return q}
function wxRibs(A,n,ring,q){const fx=wxT.fx,fz=wxT.fz,R2=wxT.R*wxT.R;let u=0,pl=null;const start=ring?(ring.i-ring.n+ring.cap)%ring.cap:0,cap=ring?ring.cap:n,cnt=ring?ring.n:n;let px=0,pz=0,py=0,pk=-1,lx0=0,lz0=0,rx0=0,rz0=0,have=0,fr=1;
  for(let j=0;j<cnt&&q<wxT.MAXQ;j++){const o=((start+j)%cap)*10,x=A[o],y=A[o+1],z=A[o+2],k=A[o+6],brk=j===0||A[o+7]>0||k!==pk;const K=wxKR[k]||wxKR[8];
    const near=(x-fx)*(x-fx)+(z-fz)*(z-fz)<R2;if(brk||!have){have=near?1:0;px=x;py=y;pz=z;pk=k;u=0;fr=1;continue}
    const dx=x-px,dz=z-pz,d=Math.hypot(dx,dz);if(d<1e-3)continue;if(d>3){px=x;pz=z;py=y;have=0;fr=1;continue}const nx=-dz/d*K[0],nz=dx/d*K[0];
    // next segment direction for a mitred joint (shared edge = no overlap at corners)
    let mx=nx,mz=nz;const o2=((start+j+1)%cap)*10;if(j+1<cnt&&!(A[o2+7]>0)&&A[o2+6]===k){const ex=A[o2]-x,ez=A[o2+2]-z,e=Math.hypot(ex,ez);if(e>1e-3){let ax=nx/K[0]+(-ez/e),az=nz/K[0]+(ex/e);const al=Math.hypot(ax,az);if(al>.3){ax/=al;az/=al;const dot=ax*(-dz/d)+az*(dx/d),sc=K[0]/Math.max(.62,dot);mx=ax*sc;mz=az*sc}}}
    if(fr){lx0=px+nx;lz0=pz+nz;rx0=px-nx;rz0=pz-nz;fr=0}const u1=u+d/K[3];
    if(near&&wxAlive(A[o+3],A[o+4],A[o+5]))wxQuad(q++,lx0,py,lz0,x+mx,y,z+mz,x-mx,y,z-mz,rx0,py,rz0,0,0,0,0,A[o+3],A[o+4],A[o+5],A[o+8],K[1],K[2]);
    // ribbon uv: u along (tiles), v across; written after the quad so the strip runs left edge (v 1) to right edge (v 0)
    if(near&&q>0){const U=wxT.geo.attributes.uv.array,v=(q-1)*4;U[v*2]=u;U[v*2+1]=1;U[v*2+2]=u1;U[v*2+3]=1;U[v*2+4]=u1;U[v*2+5]=0;U[v*2+6]=u;U[v*2+7]=0}
    lx0=x+mx;lz0=z+mz;rx0=x-mx;rz0=z-mz;px=x;py=y;pz=z;u=u1}return q}
function wxBuild(){const t=performance.now();wxT.now=(Date.now()-wxT.base)/1e3;let q=0;
  q=wxRibs(wxT.lr,0,{i:wxT.lri,n:wxT.lrn,cap:1800},q);q=wxRibs(wxT.sr,wxT.srn,null,q);
  for(let r=0;r<3;r++){const r0=r?wxT.RR[r-1]:-1,r1=wxT.RR[r];q=wxPrints(wxT.lp,wxT.lpn,q,r0,r1);q=wxPrints(wxT.sp,wxT.sn,q,r0,r1)}wxT.nq=q;const g=wxT.geo;g.setDrawRange(0,q*6);
  for(const [n,k] of WXT_AT){const a=g.attributes[n];a.updateRange.offset=0;a.updateRange.count=Math.max(1,q*4*k);a.needsUpdate=true}
  wxT.bx=wxT.fx;wxT.bz=wxT.fz;wxT.bt=performance.now();wxT.dirty=0;wxT.stat.built++;wxT.stat.ms=+(performance.now()-t).toFixed(2);wxT.mesh.visible=q>0}
// ---- the tick (GOV.every, 8 Hz): sampling, 4 Hz uniforms, rebuild when the view moved or something new was laid
function wxFocus(){camera.getWorldDirection(wxV);const cp=camera.position;let d=wxV.y<-.05?Math.min(48,(cp.y-.1)/-wxV.y):30;wxT.fx=cp.x+wxV.x*d;wxT.fz=cp.z+wxV.z*d}
function wxTrackFrame(dt){if(!wxT.ok)return;if((wxT.tc+=dt)>=10){wxT.tc=0;const off=SET.saver||TIER.n===0,now=Date.now(),s0=off?0:wxSpell(now);if(!s0){if(wxT.on){wxT.on=0;if(wxT.mesh)wxT.mesh.visible=false;wxT.job=null}}else{wxMesh();if(!wxT.on||s0!==wxT.s0)wxStart(s0,wxT.on);wxT.on=1}}
  if(!wxT.on)return;if(IN.on||(typeof RSV==='object'&&RSV.on)){wxT.mesh.visible=false;wxJobTick();return}
  const k=WEATHER.kind;if(k==='snow')wxT.cl+=dt/60;else if(k==='rain')wxT.rl+=dt/60;else if(k==='drizzle')wxT.rl+=dt/120;
  wxJobTick();if((wxT.t8+=dt)>=.125){wxT.t8=0;wxFocus();wxSample()}
  if((wxT.t4+=dt)>=.25){wxT.t4=0;wxT.uC=wxT.aC0+wxT.cl;wxT.uR=wxT.aR0+wxT.rl;const U=wxT.mat.uniforms;U.wxU.value.set((Date.now()-wxT.base)/1e3,wxT.uC,wxT.uR,0);U.wxC.value.set(SNOWG.value,SEASON.snowy?1:0,nightAmt||0,0);
    const mv=Math.hypot(wxT.fx-wxT.bx,wxT.fz-wxT.bz),el=performance.now()-wxT.bt;if(mv>9&&el>400||wxT.dirty&&el>1500||el>20000)wxBuild();else if(wxT.nq)wxT.mesh.visible=true}}
// driven by the house ticker (GOV.every: 8 Hz, every frame while the rebuilt hours are being laid down)
GOV.every('wxTracks',8,dt=>{try{wxTrackFrame(Math.min(1,dt||0))}catch(e){wxT.err='frame:'+e.message;wxT.ok=0;try{if(wxT.mesh)wxT.mesh.visible=false}catch(_){}}},()=>wxT.on&&wxT.ok&&(!!wxT.job||!WXG.done));
