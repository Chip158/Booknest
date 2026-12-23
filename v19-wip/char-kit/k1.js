// ==== CHAR-B "HANDMADE": wool, felt and stitches. ====
//  A person = ONE skinned mesh near (body, head, clothes, things AND the acting face) and ONE far mesh on the same bones. Everything is code, driven by a look table:
//   1 atlas   one hand-drawn 1024 sheet of 16 cloths and furs, and one 1024 sheet of drawn faces       2 shader  one patch on the game's toon material
//   3 builder wkGrid (every surface ends here: normals, two colours, cloth uv by real length, bone weights), wkTube, wkBall, wkPanel
//   4 clay    soft-joined ellipsoids: one skin over them is a head, faces and markings are laid on it     5 face    eyes, lids, brows, mouth: drawn patches, moved by uv
//   6 body    a profile (rings by height) that all clothes are sewn on     7 wardrobe     8 species heads     9 people (looks)     10 rig, poses, far version
// ---------- 1. the material atlas: 1024x1024, 4x4 tiles (240 px of repeating cloth + an 8 px wrapped gutter so mip levels never bleed) ----------
// R = tone (128 neutral), G = second-colour mask (plaid, stripes, thread, flecks), B = nap (how much the edge glows)
const WT={felt:0,fur:1,knit:2,rib:3,denim:4,canvas:5,plaid:6,leather:7,cable:8,cord:9,tweed:10,breton:11,hair:12,splat:13,dots:14,stitch:15};
function wkAtlas(sz){sz=sz||1024;const A=document.createElement('canvas'),K=document.createElement('canvas');A.width=A.height=K.width=K.height=sz;const n=240,cell=sz/4,k=cell/256;
  let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},R=(a,b)=>a+(b-a)*rnd();
  const ga=A.getContext('2d'),gk=K.getContext('2d'),tc=document.createElement('canvas');tc.width=tc.height=n;const tk=document.createElement('canvas');tk.width=tk.height=n;const T=tc.getContext('2d'),M=tk.getContext('2d');
  // w9: draw a stroke at every wrapped position it can touch
  const w9=(x,y,r,f,c)=>{c=c||T;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const X=x+i*n,Y=y+j*n;if(X<-r||Y<-r||X>n+r||Y>n+r)continue;c.save();c.translate(X,Y);f(c);c.restore()}};
  const L=(v,a)=>v>0?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a})`,blot=(N,r0,r1,a)=>{for(let i=0;i<N;i++){const r=R(r0,r1),s=rnd()<.5?1:-1;w9(R(0,n),R(0,n),r,c=>{const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,L(s,a));g.addColorStop(1,L(s,0));c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r)})}};
  const strokes=(N,l0,l1,w0,w1,a0,a1,dir,bend)=>{for(let i=0;i<N;i++){const l=R(l0,l1),w=R(w0,w1),a=dir+R(-bend,bend),s=rnd()<.52?1:-1,al=R(a0,a1),b=R(-.25,.25)*l;w9(R(0,n),R(0,n),l+4,c=>{c.rotate(a);c.fillStyle=L(s,al);c.beginPath();c.moveTo(-w*.5,-l/2);c.quadraticCurveTo(b-w*.5,0,0,l/2);c.quadraticCurveTo(b+w*.5,0,w*.5,-l/2);c.fill()})}};
  const D={
    felt(){blot(26,20,60,.06);strokes(760,8,22,1,2,.07,.17,0,3.14)},
    fur(){blot(22,24,60,.06);strokes(420,34,74,3,8,.07,.16,0,.3);strokes(640,22,48,1.8,3.8,.1,.26,0,.34);for(let i=0;i<210;i++){const l=R(20,38),w=R(2,3.6);w9(R(0,n),R(0,n),l,c=>{c.rotate(R(-.3,.3));const g=c.createLinearGradient(0,-l/2,0,l/2);g.addColorStop(0,L(1,0));g.addColorStop(.7,L(1,.34));g.addColorStop(1,L(1,.05));c.fillStyle=g;c.beginPath();c.moveTo(-w*.6,-l/2);c.lineTo(0,l/2);c.lineTo(w*.6,-l/2);c.fill()})}},
    knit(){T.fillStyle='#3c3c3c';T.fillRect(0,0,n,n);const cx=10,cw=n/cx,rh=n/12;for(let c=0;c<cx;c++)for(let r=-1;r<13;r++)for(const s of [-1,1]){const x=(c+.5)*cw+s*cw*.235,y=(r+.5)*rh,v=R(-9,9),e=T;e.save();e.translate(x,y);e.rotate(s*-.5);const g=e.createLinearGradient(-cw*.24,0,cw*.24,0),q=d=>{const z=Math.round(d+v);return`rgb(${z},${z},${z})`};g.addColorStop(0,q(92));g.addColorStop(.4,q(166));g.addColorStop(1,q(104));e.fillStyle=g;e.beginPath();e.ellipse(0,0,cw*.235,rh*.72,0,0,7);e.fill();e.strokeStyle='rgba(0,0,0,.12)';e.lineWidth=1;e.beginPath();e.moveTo(-1,-rh*.5);e.lineTo(1,rh*.5);e.stroke();e.restore()}},
    rib(){const N=8,w=n/N;for(let i=0;i<N;i++){const g=T.createLinearGradient(i*w,0,(i+1)*w,0);for(const [p,v] of [[0,46],[.16,84],[.34,150],[.55,172],[.78,128],[1,46]])g.addColorStop(p,`rgb(${v},${v},${v})`);T.fillStyle=g;T.fillRect(i*w,0,w+1,n);for(let y=0;y<n;y+=12){for(const s of [-1,1]){T.strokeStyle='rgba(0,0,0,.22)';T.lineWidth=1.6;T.beginPath();T.moveTo((i+.5)*w,y+9);T.lineTo((i+.5+s*.3)*w,y);T.stroke()}}}},
    denim(){blot(20,20,56,.07);for(let i=-n;i<n;i+=6){T.strokeStyle='rgba(0,0,0,.2)';T.lineWidth=2.4;T.beginPath();T.moveTo(i,0);T.lineTo(i+n,n);T.stroke();T.strokeStyle='rgba(255,255,255,.13)';T.lineWidth=1.6;T.beginPath();T.moveTo(i+3,0);T.lineTo(i+3+n,n);T.stroke()}for(let i=0;i<340;i++){const l=R(3,13);w9(R(0,n),R(0,n),l,c=>{c.fillStyle=L(rnd()<.62?1:-1,R(.08,.26));c.fillRect(-.9,-l/2,1.8,l)})}},
    canvas(){for(let y=0;y<n;y+=6)for(let x=0;x<n;x+=6){const o=((x+y)/6)%2,v=R(-10,10)+(o?142:112);T.fillStyle=`rgb(${v|0},${v|0},${v|0})`;T.fillRect(x,y,6,6);T.fillStyle='rgba(0,0,0,.16)';if(o)T.fillRect(x,y+5,6,1);else T.fillRect(x+5,y,1,6)}blot(16,16,60,.09);for(let i=0;i<14;i++)w9(R(0,n),R(0,n),60,c=>{c.rotate(R(0,3));c.strokeStyle=L(1,.12);c.lineWidth=R(1,2.4);c.beginPath();c.moveTo(-40,0);c.quadraticCurveTo(0,R(-14,14),40,R(-6,6));c.stroke()})},
    plaid(){for(let i=-n;i<n;i+=5){T.strokeStyle='rgba(0,0,0,.13)';T.lineWidth=2;T.beginPath();T.moveTo(i,0);T.lineTo(i+n,n);T.stroke()}strokes(300,6,14,1,2,.05,.14,0,3);M.fillStyle='rgba(255,255,255,.52)';for(const o of [0,n/2]){M.fillRect(o,0,n/4,n);M.fillRect(0,o,n,n/4)}M.globalCompositeOperation='destination-out';M.fillStyle='rgba(0,0,0,.35)';for(let i=-n;i<n;i+=5){M.beginPath();M.moveTo(i,0);M.lineTo(i+2,0);M.lineTo(i+2+n,n);M.lineTo(i+n,n);M.fill()}M.globalCompositeOperation='source-over'},
    leather(){blot(30,14,50,.09);for(let i=0;i<520;i++){const r=R(2.4,5);w9(R(0,n),R(0,n),r+2,c=>{c.strokeStyle='rgba(0,0,0,.13)';c.lineWidth=1;c.beginPath();c.ellipse(0,0,r,r*R(.6,1),R(0,3),0,7);c.stroke();c.fillStyle='rgba(255,255,255,.07)';c.beginPath();c.arc(-.8,-.8,r*.5,0,7);c.fill()})}for(let i=0;i<10;i++)w9(R(0,n),R(0,n),40,c=>{c.rotate(R(0,6));c.strokeStyle=L(1,.16);c.lineWidth=1.2;c.beginPath();c.moveTo(-24,0);c.quadraticCurveTo(0,R(-9,9),24,0);c.stroke()})},
    cable(){T.fillStyle='#4a4a4a';T.fillRect(0,0,n,n);const cw=n/3;for(let c=0;c<3;c++){for(const x of [.08,.92])for(let y=0;y<n;y+=12){T.fillStyle='#8a8a8a';T.beginPath();T.ellipse((c+x)*cw,y+6,4.5,4.4,0,0,7);T.fill()}for(let r=-1;r<7;r++){const y=r*40,X=(c+.5)*cw;for(const s of [1,-1]){T.strokeStyle='#2c2c2c';T.lineWidth=25;T.lineCap='round';const P=()=>{T.beginPath();T.moveTo(X+s*15,y-4);T.bezierCurveTo(X+s*15,y+16,X-s*15,y+24,X-s*15,y+44);T.stroke()};P();T.strokeStyle='#8e8e8e';T.lineWidth=20;P();T.strokeStyle='#b4b4b4';T.lineWidth=8;P()}}}},
    cord(){const N=15,w=n/N;for(let i=0;i<N;i++){const g=T.createLinearGradient(i*w,0,(i+1)*w,0);for(const [p,v] of [[0,72],[.3,140],[.55,158],[1,72]])g.addColorStop(p,`rgb(${v},${v},${v})`);T.fillStyle=g;T.fillRect(i*w,0,w+1,n)}strokes(260,6,16,1,2,.06,.14,0,.5);blot(12,20,50,.07)},
    tweed(){const w=20;for(let c=0;c<12;c++)for(let y=-w;y<n+w;y+=5){const s=c%2?1:-1;T.strokeStyle='rgba(0,0,0,.2)';T.lineWidth=2.2;T.beginPath();T.moveTo(c*w,y+(s>0?0:w));T.lineTo((c+1)*w,y+(s>0?w:0));T.stroke()}for(let i=0;i<110;i++)w9(R(0,n),R(0,n),5,c=>{c.fillStyle=`rgba(255,255,255,${R(.3,.9)})`;c.beginPath();c.ellipse(0,0,R(1.4,3),R(1,2),R(0,3),0,7);c.fill()},M);strokes(260,5,12,1,2,.06,.14,0,3)},
    breton(){for(let x=0;x<n;x+=6){T.fillStyle='rgba(0,0,0,.1)';T.fillRect(x,0,1.6,n)}strokes(240,5,12,1,2,.04,.1,0,3);M.fillStyle='#fff';for(let i=0;i<6;i++){const y=i*40+8;M.beginPath();M.moveTo(0,y);for(let x=0;x<=n;x+=8)M.lineTo(x,y+Math.sin(x/n*6.283*2+i)*1.1);for(let x=n;x>=0;x-=8)M.lineTo(x,y+15+Math.sin(x/n*6.283*3+i)*1.1);M.fill()}},
    hair(){strokes(190,120,230,6,15,.07,.16,0,.05);strokes(330,90,200,2,4.4,.09,.22,0,.07)},
    splat(){D.felt();for(let i=-n;i<n;i+=4){T.strokeStyle='rgba(0,0,0,.08)';T.lineWidth=1.6;T.beginPath();T.moveTo(i,0);T.lineTo(i+n,n);T.stroke()}for(let i=0;i<34;i++){const r=i<8?R(9,17):R(2.4,7);w9(R(0,n),R(0,n),r*2,c=>{c.fillStyle='#fff';c.beginPath();for(let k=0;k<12;k++){const a=k/12*6.283,q=r*(.7+.5*Math.abs(Math.sin(i*7+k*2.3)));c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.fill();if(i<8&&i%2){c.fillRect(-r*.22,0,r*.44,r*1.9);c.beginPath();c.arc(0,r*1.9,r*.3,0,7);c.fill()}},M)}},
    dots(){strokes(220,6,14,1,2,.04,.11,0,3);blot(10,20,50,.05);M.fillStyle='#fff';for(let j=0;j<4;j++)for(let i=0;i<4;i++)w9(i*60+(j%2?45:15),j*60+30,14,c=>{c.beginPath();c.ellipse(0,0,10.5,10,R(0,3),0,7);c.fill()},M)},
    stitch(){T.fillStyle='rgba(0,0,0,.1)';T.fillRect(0,n*.5-9,n,18);for(let i=0;i<6;i++){const x=i*40+20,l=13+R(-1,1.6),a=R(-.05,.05);T.fillStyle='rgba(0,0,0,.5)';T.beginPath();T.ellipse(x,n*.5+3.4,l+1.5,5.4,a,0,7);T.fill();M.fillStyle='#fff';M.beginPath();M.ellipse(x,n*.5,l,5,a,0,7);M.fill();const g=T.createLinearGradient(0,n*.5-5,0,n*.5+5);g.addColorStop(0,'#c4c4c4');g.addColorStop(1,'#6c6c6c');T.fillStyle=g;T.beginPath();T.ellipse(x,n*.5,l,5,a,0,7);T.fill()}}};
  for(const nm in WT){const i=WT[nm];T.globalCompositeOperation='source-over';T.fillStyle='#808080';T.fillRect(0,0,n,n);M.clearRect(0,0,n,n);sd=11+i*977;D[nm]();
    for(const [g,s] of [[ga,tc],[gk,tk]]){g.save();g.beginPath();g.rect((i%4)*cell,(i>>2)*cell,cell,cell);g.clip();g.translate((i%4)*cell+8*k,(i>>2)*cell+8*k);g.scale(k,k);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)g.drawImage(s,a*n,b*n);g.restore()}}
  const a=ga.getImageData(0,0,sz,sz),m=gk.getImageData(0,0,sz,sz).data,d=a.data;for(let i=0;i<d.length;i+=4){d[i+1]=m[i+3];d[i+2]=d[i];d[i+3]=255}ga.putImageData(a,0,0);return A}
// ---------- 2. shader: one patch on the shared toon material (skinned). aC first colour, aM second colour + where it shows, aT tile/gain/gloss/face flag, aF face uv, aG tint of iris and brows ----------
const WKT=new THREE.CanvasTexture(wkAtlas(1024));WKT.anisotropy=4;
let WFT=null;   // the face sheet (section 5)
PATCH.push({id:'k',test:m=>!!m.userData.wk,apply(sh){sh.uniforms.wkT={value:WKT};sh.uniforms.wkF={value:WFT};
  sh.vertexShader='attribute vec4 aC;attribute vec4 aM;attribute vec2 aU;attribute vec4 aT;attribute vec2 aF;attribute vec4 aG;varying vec4 vWC;varying vec4 vWM;varying vec2 vWU;varying vec3 vWT;varying vec3 vWF;varying vec3 vWG;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWC=aC;vWM=aM;vWU=aU;vWT=vec3(aT.x,aT.y*.01,(aT.z-128.)*.01);vWF=vec3(aF,aT.w);vWG=aG.rgb;')
    .replace('#include <fog_vertex>','#include <fog_vertex>\ngl_Position+=projectionMatrix*vec4(0.,0.,min(aT.w,1.)*.006,0.);');
  sh.fragmentShader='uniform sampler2D wkT;uniform sampler2D wkF;varying vec4 vWC;varying vec4 vWM;varying vec2 vWU;varying vec3 vWT;varying vec3 vWF;varying vec3 vWG;\n'+sh.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  {vec3 vd=normalize(vViewPosition);float nv=dot(normal,vd);if(nv<.2)normal=normalize(normal+vd*(.2-nv));}`).replace('#include <color_fragment>',`
  float wt=floor(vWT.x+.5);vec2 wo=vec2(mod(wt,4.),3.-floor(wt*.25))*.25,wx=dFdx(vWU)*.234375,wy=dFdy(vWU)*.234375;
  #if __VERSION__ >= 300
  vec4 wk=textureGrad(wkT,wo+(fract(vWU)*.9375+.03125)*.25,wx,wy);
  #else
  vec4 wk=texture2D(wkT,wo+(fract(vWU)*.9375+.03125)*.25,-1.);
  #endif
  float wf=1.-smoothstep(7.,22.,max(length(wx),length(wy))*1024.);float wn=(wk.r-.502)*wf;
  float wm=clamp(wk.g+smoothstep(.43,.57,vWM.a+wn*.62),0.,1.);
  diffuseColor.rgb*=mix(vWC.rgb,vWM.rgb,wm)*(1.+wn*vWT.y*1.6);
  vec4 fx=texture2D(wkF,vWF.xy)*step(.5,vWF.z)*step(vWF.z,1.5);
  {float fg=smoothstep(.06,.22,(fx.g-max(fx.r,fx.b))/max(fx.a,.02));diffuseColor.rgb=diffuseColor.rgb*(1.-fx.a)+mix(fx.rgb,vWG*fx.g*1.5,fg);}`)
  .replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',`{float wv=1.-max(dot(normal,normalize(vViewPosition)),0.),ca=1.-fx.a;
  if(vWT.z<0.)outgoingLight+=diffuseColor.rgb*wv*wv*(-vWT.z)*(.55+1.1*wk.b*wf)*ca;
  else outgoingLight+=vec3(1.,.96,.9)*smoothstep(.9,.965,dot(normal,vec3(-.36,.58,.73)))*vWT.z*(.7+wn)*clamp(dot(outgoingLight,vec3(.6)),.12,1.);}
  gl_FragColor = vec4( outgoingLight, diffuseColor.a );`)}});
// a softer three-step ramp: still toon, but no hard line across a sculpted cheek
function wkRamp(stops,n){n=n||64;const d=new Uint8Array(n*4),a=new THREE.Color(),b=new THREE.Color();for(let i=0;i<n;i++){const t=i/(n-1);let j=0;while(j<stops.length-2&&t>stops[j+1][0])j++;const [p,c]=stops[j],[q,e]=stops[j+1],k=Math.min(1,Math.max(0,(t-p)/(q-p||1)));a.set(c).lerp(b.set(e),k);d.set([a.r*255,a.g*255,a.b*255,255],i*4)}
  const x=new THREE.DataTexture(d,n,1,THREE.RGBAFormat);x.minFilter=x.magFilter=THREE.LinearFilter;x.generateMipmaps=false;x.needsUpdate=true;return x}
const WKR=wkRamp([[0,'#a9808f'],[.4,'#b58a98'],[.52,'#dcb3b0'],[.66,'#f6e2d8'],[.8,'#fff6ee'],[1,'#fffaf4']]);
const wkMatNew=n=>{const m=new ToonC({skinning:true,side:THREE.DoubleSide});m.gradientMap=WKR;m.userData.rim=1;m.userData.wk=1;m.name=n;return m},WKM=wkMatNew('WKM'),WKY=wkMatNew('WKY');   // WKM = everybody, WKY = the walker (his own night lift); one shader program
// ---------- 3. mesh builder: indexed grids written into shared scratch arrays ----------
const WMAX=20000,wP=new Float32Array(WMAX*3),wNn=new Float32Array(WMAX*3),wC=new Uint8Array(WMAX*4),wM=new Uint8Array(WMAX*4),wU=new Float32Array(WMAX*2),wT=new Uint8Array(WMAX*4),wF=new Float32Array(WMAX*2),wG=new Uint8Array(WMAX*4),wSi=new Uint8Array(WMAX*4),wSw=new Uint8Array(WMAX*4),wI=new Uint16Array(WMAX*6);
let wn=0,wi=0,WHI=1,WQK=1,WQN=.6,wBone=null;   // WHI 1 near, 0 far; wBone(x,y,z,u,v) writes WB: joint a, joint b, weight of b, joint c, weight of c
const WO=[0,0,0,1]/* offset and scale of the piece being built (heads) */,WB=[0,0,0,0,0],WV=new Float32Array(20),wNo=new Float32Array(WMAX*3),WCH=new Map();   // WV = what a surface function writes: x y z, second-colour mask, shade, r g b, r2 g2 b2, u v, weave strength, own normal (with o.nrm)
const wCl=(x,a,b)=>x<a?a:x>b?b:x,wkSm=(a,b,x)=>{x=(x-a)/(b-a);return x<=0?0:x>=1?1:x*x*(3-2*x)},wL=(a,b,t)=>a+(b-a)*t,wPw=(x,e)=>e===1?x:Math.sign(x)*Math.pow(Math.abs(x),e),wGs=(x,w)=>Math.exp(-(x*x)/(w*w));
function wkHex(h){if(typeof h!=='string')return h;let c=WCH.get(h);if(!c){CH_C.set(h);c=[CH_C.r,CH_C.g,CH_C.b];WCH.set(h,c)}return c}
const wkMul=(h,k)=>{const c=wkHex(h);return[Math.min(1,c[0]*k),Math.min(1,c[1]*k),Math.min(1,c[2]*k)]},wkBl=(a,b,t)=>{a=wkHex(a);b=wkHex(b);return[wL(a[0],b[0],t),wL(a[1],b[1],t),wL(a[2],b[2],t)]};
// cloth: colour, tile, {c2, g gain, s gloss(+)/nap(-), z tile size in units}
const WTZ={felt:.4,fur:.34,knit:.3,rib:.2,denim:.34,canvas:.2,plaid:.36,leather:.32,cable:.36,cord:.24,tweed:.34,breton:.36,hair:.34,splat:.42,dots:.26,stitch:.2};
function wkMat(c,t,o){o=o||{};return{c:wkHex(c),c2:wkHex(o.c2||c),t:WT[t],g:o.g==null?1:o.g,s:o.s==null?-.35:o.s,z:o.z||WTZ[t]}}
const wkSeg=(n,m)=>WHI?Math.max(m||3,Math.round(n*WQN)):Math.max(m||4,Math.round(n*WQK));   // WQN = density of the near version, WQK of the far one
// f(u,v,i,j) writes WV. o: w = u closes, c = a point inside, m = Matrix4, own = f gives finished uv, rot = turn the cloth, bone, face = [atlas corner uv...], flip
function wkGrid(nu,nv,f,m,o){o=o||{};const b=wn,W=nu+1,N=W*(nv+1);if(b+N>WMAX)return;const E=o.m&&o.m.elements,c=m.c,c2=m.c2,bn=o.bone||wBone;let cx=0,cy=0,cz=0;
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,k=wn++,k3=k*3,k4=k*4;WV[3]=0;WV[4]=1;WV[5]=c[0];WV[6]=c[1];WV[7]=c[2];WV[8]=c2[0];WV[9]=c2[1];WV[10]=c2[2];WV[11]=u;WV[12]=v;WV[13]=1;f(u,v,i,j);
    let x=WV[0],y=WV[1],z=WV[2];if(E){const X=E[0]*x+E[4]*y+E[8]*z+E[12],Y=E[1]*x+E[5]*y+E[9]*z+E[13];z=E[2]*x+E[6]*y+E[10]*z+E[14];x=X;y=Y}x=x*WO[3]+WO[0];y=y*WO[3]+WO[1];z=z*WO[3]+WO[2];
    wP[k3]=x;wP[k3+1]=y;wP[k3+2]=z;cx+=x;cy+=y;cz+=z;
    const a=1-WV[4],r=255*(1-a*.8),g=255*(1-a*.98),l=255*(1-a*.84),q=WV[3];   // shade is warm, never grey
    wC[k4]=wCl(WV[5]*r,0,255);wC[k4+1]=wCl(WV[6]*g,0,255);wC[k4+2]=wCl(WV[7]*l,0,255);wC[k4+3]=255;wM[k4]=wCl(WV[8]*r,0,255);wM[k4+1]=wCl(WV[9]*g,0,255);wM[k4+2]=wCl(WV[10]*l,0,255);wM[k4+3]=q<=0?0:q>=1?255:q*255;
    wU[k*2]=WV[11];wU[k*2+1]=WV[12];if(o.nrm){wNo[k3]=WV[14];wNo[k3+1]=WV[15];wNo[k3+2]=WV[16]}wT[k4]=m.t;wT[k4+1]=m.g*100*WV[13];wT[k4+2]=128+m.s*100;wT[k4+3]=o.face?1:o.decal?2:0;wF[k*2]=wF[k*2+1]=0;wG[k4]=wG[k4+1]=wG[k4+2]=wG[k4+3]=0;
    WB[0]=WB[1]=WB[3]=0;WB[2]=WB[4]=0;if(bn)bn(x,y,z,u,v);const t=wCl(WB[2],0,1)*255|0,t3=wCl(WB[4],0,1)*255|0;wSi[k4]=WB[0];wSi[k4+1]=WB[1];wSi[k4+2]=WB[3];wSi[k4+3]=0;wSw[k4]=255-t-t3;wSw[k4+1]=t;wSw[k4+2]=t3;wSw[k4+3]=0}
  if(o.c){cx=o.c[0]*WO[3]+WO[0];cy=o.c[1]*WO[3]+WO[1];cz=o.c[2]*WO[3]+WO[2]}else{cx/=N;cy/=N;cz/=N}
  if(!o.own){let U=0,V=0;const D=(p,q)=>Math.hypot(wP[p]-wP[q],wP[p+1]-wP[q+1],wP[p+2]-wP[q+2]);for(const j of [nv>>2,nv>>1,nv-(nv>>2)])for(let i=0;i<nu;i++)U+=D((b+j*W+i)*3,(b+j*W+i+1)*3);U/=3*m.z;for(let j=0;j<nv;j++)V+=D((b+j*W+(nu>>1))*3,(b+(j+1)*W+(nu>>1))*3);V/=m.z;if(o.w&&!o.rot)U=Math.max(1,Math.round(U));
    const uo=o.mid&&o.rot?.5-U*.5:o.uo||0,vo=o.mid&&!o.rot?.5-V*.5:o.vo||0;   /* mid: a line of stitches sits in the middle of the strip */for(let k=b;k<wn;k++){const x=wU[k*2]*U+uo,y=wU[k*2+1]*V+vo;wU[k*2]=o.rot?y:x;wU[k*2+1]=o.rot?x:y}}
  let sg=0;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const k=b+j*W+i,i0=i>0?i-1:o.w?nu-1:0,i1=i<nu?i+1:o.w?1:nu,j0=j>0?j-1:0,j1=j<nv?j+1:nv,A=(b+j*W+i0)*3,B=(b+j*W+i1)*3,C=(b+j0*W+i)*3,D=(b+j1*W+i)*3;
    const ux=wP[B]-wP[A],uy=wP[B+1]-wP[A+1],uz=wP[B+2]-wP[A+2],vx=wP[D]-wP[C],vy=wP[D+1]-wP[C+1],vz=wP[D+2]-wP[C+2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.sqrt(nx*nx+ny*ny+nz*nz);if(l>1e-9){nx/=l;ny/=l;nz/=l}else nx=ny=nz=0;
    const k3=k*3;wNn[k3]=nx;wNn[k3+1]=ny;wNn[k3+2]=nz;sg+=nx*(wP[k3]-cx)+ny*(wP[k3+1]-cy)+nz*(wP[k3+2]-cz)}
  const s=(sg<0?-1:1)*(o.flip?-1:1);
  // a row that is one point (a pole) takes the mean of the next row
  for(let j=0;j<=nv;j+=nv){let ax=0,ay=0,az=0,w=0;const q=j?j-1:1,p=(b+j*W)*3;for(let i=1;i<nu;i++)w=Math.max(w,Math.abs(wP[p+i*3]-wP[p])+Math.abs(wP[p+i*3+1]-wP[p+1])+Math.abs(wP[p+i*3+2]-wP[p+2]));if(w<1.4e-3){for(let i=0;i<nu;i++){const k=(b+q*W+i)*3;ax+=wNn[k];ay+=wNn[k+1];az+=wNn[k+2]}const l=Math.hypot(ax,ay,az)||1;for(let i=0;i<=nu;i++){const k=(b+j*W+i)*3;wNn[k]=ax/l;wNn[k+1]=ay/l;wNn[k+2]=az/l}}}
  if(s<0)for(let k=b*3;k<wn*3;k++)wNn[k]=-wNn[k];if(o.nrm)for(let k=b*3;k<wn*3;k++)wNn[k]=wNo[k];
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=b+j*W+i,e=a+1,g=a+W,h=g+1;const deg=(p,q)=>Math.abs(wP[p*3]-wP[q*3])+Math.abs(wP[p*3+1]-wP[q*3+1])+Math.abs(wP[p*3+2]-wP[q*3+2])<2e-5;
    if(!deg(a,e)){wI[wi++]=a;if(s>0){wI[wi++]=e;wI[wi++]=h}else{wI[wi++]=h;wI[wi++]=e}}if(!deg(g,h)){wI[wi++]=a;if(s>0){wI[wi++]=h;wI[wi++]=g}else{wI[wi++]=g;wI[wi++]=h}}}
  return b}
function wkGeo(){const g=new THREE.BufferGeometry(),n=wn,N=new Int16Array(n*4),F=new Uint16Array(n*2);for(let i=0;i<n;i++){N[i*4]=wNn[i*3]*32767;N[i*4+1]=wNn[i*3+1]*32767;N[i*4+2]=wNn[i*3+2]*32767;F[i*2]=wF[i*2]*65535;F[i*2+1]=wF[i*2+1]*65535}
  const A=(k,a,s,z)=>g.setAttribute(k,new THREE.BufferAttribute(a,s,z));A('position',wP.slice(0,n*3),3);A('normal',N,4,true);A('aC',wC.slice(0,n*4),4,true);A('aM',wM.slice(0,n*4),4,true);A('aU',wU.slice(0,n*2),2);A('aT',wT.slice(0,n*4),4);A('aF',F,2,true);A('aG',wG.slice(0,n*4),4,true);A('skinIndex',wSi.slice(0,n*4),4);A('skinWeight',wSw.slice(0,n*4),4,true);
  g.attributes.aF.setUsage(THREE.DynamicDrawUsage);g.setIndex(new THREE.BufferAttribute(wI.slice(0,wi),1));g.computeBoundingSphere();g.boundingSphere.radius*=1.15;wn=wi=0;return g}
// ---- shapes on the grid ----
const wkX=(p,r,s)=>{CH_E.set(r?r[0]:0,r?r[1]:0,r?r[2]:0);CH_Q.setFromEuler(CH_E);CH_P.set(p[0],p[1],p[2]);if(s==null)CH_S.set(1,1,1);else if(typeof s==='number')CH_S.set(s,s,s);else CH_S.set(s[0],s[1],s[2]);return new THREE.Matrix4().compose(CH_P,CH_Q,CH_S)};
const wkIn=(o,p)=>{const M=wkX(p,o&&o.r);return o&&o.m?o.m.clone().multiply(M):M};
function wkBall(p,s,m,o){o=o||{};const nu=wkSeg(o.nu||12,5),nv=wkSeg(o.nv||8,WHI?4:3),q=typeof s==='number'?[s,s,s]:s,e=o.box||1;wkGrid(nu,nv,(u,v)=>{const a=v*Math.PI,b=u*Math.PI*2,r=wPw(Math.sin(a),e);WV[0]=r*wPw(Math.sin(b),e)*q[0];WV[1]=-wPw(Math.cos(a),e)*q[1];WV[2]=r*wPw(Math.cos(b),e)*q[2];if(o.f)o.f(u,v)},m,{w:1,m:wkIn(o,p),bone:o.bone})}
// prof [[r,y,(shade)],...] turned round y; e = [x,z] oval
function wkLathe(prof,m,o){o=o||{};const nu=wkSeg(o.nu||14,6),n=prof.length-1,e=o.e||[1,1];wkGrid(nu,n,(u,v,i,j)=>{const b=u*Math.PI*2,q=prof[j],r=q[0]*(o.f?o.f(u,v):1);WV[0]=r*Math.sin(b)*e[0];WV[1]=q[1];WV[2]=r*Math.cos(b)*e[1];if(q[2]!=null)WV[4]=q[2];if(o.g)o.g(u,v)},m,{w:1,m:o.m,c:o.c,flip:o.flip,bone:o.bone})}
function wkCR(P,t,out){const n=P.length-1,x=Math.min(.99999,Math.max(0,t))*n,i=x|0,f=x-i,a=P[i?i-1:0],b=P[i],c=P[i+1],d=P[Math.min(n,i+2)];for(let k=0;k<b.length;k++){const p=a[k],q=b[k],r=c[k],s=d[k];out[k]=q+.5*f*(r-p+f*(2*p-5*q+4*r-s+f*(3*(q-r)+s-p)))}return out}
// a frame on a path (points or a function of t): position, side (a), front (b)
function wkFr(P,t,up){const g=typeof P==='function'?P:(x,o)=>wkCR(P,x,o),p=[0,0,0],p1=[0,0,0],p0=[0,0,0];g(t,p);g(Math.min(1,t+.02),p1);g(Math.max(0,t-.02),p0);let tx=p1[0]-p0[0],ty=p1[1]-p0[1],tz=p1[2]-p0[2],l=Math.hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;let ax=ty*up[2]-tz*up[1],ay=tz*up[0]-tx*up[2],az=tx*up[1]-ty*up[0];l=Math.hypot(ax,ay,az)||1;ax/=l;ay/=l;az/=l;return[p[0],p[1],p[2],ax,ay,az,ay*tz-az*ty,az*tx-ax*tz,ax*ty-ay*tx,tx,ty,tz]}
// rings swept along a path: rows [t, half a, half b, shift along the path]
function wkSweep(P,rows,m,o){o=o||{};const nu=wkSeg(o.nu||10,5),up=o.up||[0,0,1],F=rows.map(q=>wkFr(P,q[0],up)),e=o.box||1;wkGrid(nu,rows.length-1,(u,v,i,j)=>{const q=F[j],R=rows[j],a=u*Math.PI*2,c=Math.cos(a),s=Math.sin(a),k=o.f?o.f(u,R[0],j):1,x=wPw(c,e)*R[1]*k,y=wPw(s,e)*R[2]*k,d=R[3]||0;WV[0]=q[0]+q[3]*x+q[6]*y+q[9]*d;WV[1]=q[1]+q[4]*x+q[7]*y+q[10]*d;WV[2]=q[2]+q[5]*x+q[8]*y+q[11]*d;if(o.soft){const S=o.soft,x_=WV[0]-S[0],y_=WV[1]-S[1],z_=WV[2]-S[2],l=1/(Math.hypot(x_,y_,z_)||1),k2=.42;let X=x_*l+(q[3]*c+q[6]*s)*k2,Y=y_*l+(q[4]*c+q[7]*s)*k2,Z=z_*l+(q[5]*c+q[8]*s)*k2;const n=1/(Math.hypot(X,Y,Z)||1);WV[14]=X*n;WV[15]=Y*n;WV[16]=Z*n}if(o.g)o.g(u,R[0],s,c,j)},m,{w:1,m:o.m,bone:o.bone,rot:o.rot,own:o.own,decal:o.decal,mid:o.decal,nrm:!!o.soft})}
// tube along a path with radii [a,b]; caps 0 open, 1 round, 2 flat
function wkTube(P,rad,m,o){o=o||{};const nb=Math.max(WHI?2:1,wkSeg(o.nv||8,o.mv||3)),RR=(typeof rad==="number"?[rad,rad]:rad).map(r=>typeof r==='number'?[r,r]:r),cr=WHI?[[0,1],[.68,.72]]:[[0,.9]],rows=[],q=[0,0],add=(t,k,d)=>{wkCR(RR,t,q);const R=(q[0]+q[1])*.5;rows.push([t,Math.max(0,q[0])*k,Math.max(0,q[1])*k,d*R])};
  if(o.c0===1)for(const z of cr)add(0,z[0],-z[1]);else if(o.c0===2)add(0,0,0);for(let j=0;j<=nb;j++)add(o.t0==null?j/nb:o.t0+(1-o.t0)*j/nb,1,0);if(o.c1===1)for(const z of cr.slice().reverse())add(1,z[0],z[1]);else if(o.c1===2)add(1,0,0);wkSweep(P,rows,m,o)}
// a rolled band round a tube path: cuffs, turn-ups, ribbing. r = [a,b] at t, w long, th thick
function wkCuff(P,t,r,w,th,m,o){o=o||{};const h=w*.5,R=typeof r==='number'?[r,r]:r,z=(k,d)=>[t,R[0]+k,R[1]+k,d];wkSweep(P,WHI?[z(-.012,-h),z(th,-h*.72),z(th,h*.72),z(-.012,h)]:[z(-.004,-h),z(th,0),z(-.004,h)],m,Object.assign({nu:12},o))}
// box with soft edges
function wkBox(p,s,m,o){o=o||{};const X=[-1,1,1,1,1,-1,-1,-1,-1],Z=[-1,-1,-1,1,1,1,1,-1,-1],t=o.t||1;wkGrid(8,5,(u,v,i,j)=>{const k=j===0||j===5?0:j>2?t:1;WV[0]=X[i]*s[0]*.5*k;WV[2]=Z[i]*s[2]*.5*k;WV[1]=(j<3?-.5:.5)*s[1];WV[4]=j<3?.86:1},m,{m:wkIn(o,p),bone:o.bone})}
