# python3 -I edits.py IN OUT : repairs of the area "speed" on the joined town (before the speed patch and the people go in)
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def ed(a,b):
    global s
    n=s.count(a);assert n==1,(n,a[:100]);s=s.replace(a,b)
# --- the start
ed("{const f=BOOT.show;let t=0,w=0;","{const f=BOOT.show0=BOOT.show;let t=0,w=0;")
ed("while(GDS.paint(0,4))yield;yield*WALT.paint()})(),st=()=>{const t0=performance.now();let r;do r=q.next();while(!r.done&&performance.now()-t0<6);","while(GDS.paint(0,4))yield;WALT.w=1;yield;WALT.w=0;yield*WALT.paint()})(),st=()=>{if(WALT.w&&BOOT.hold&&BOOT.hold()){setTimeout(st,150);return}const t0=performance.now();let r;do r=q.next();while(!r.done&&!WALT.w&&performance.now()-t0<6);")
ed(" const st=()=>{const t0=performance.now(),v=T.version;do{const q=FRO.L.shift();"," const st=()=>{if(BOOT.hold&&BOOT.hold()){setTimeout(st,150);return}const t0=performance.now(),v=T.version;do{const q=FRO.L.shift();")
ed("while(performance.now()-t0<(BOOT.el?8:2));\n  if(T.version!==v)","while(performance.now()-t0<(BOOT.el?8:IN.on?5:3));\n  if(T.version!==v)")
ed("const m=new THREE.Matrix4(),run=()=>{const t0=performance.now();let n='';try{if(!q){q=LM.Q.shift();","const m=new THREE.Matrix4(),run=()=>{if(BOOT.hold&&BOOT.hold()){setTimeout(run,150);return}const t0=performance.now();let n='';try{if(!q){q=LM.Q.shift();")
# --- work of the cards that nobody sees in the first picture: the red caboose (its body), the coffee surface of the latte game
ed("const [P,Wn]=kpCabParts(),m=new THREE.Mesh(mergeParts(P,null),PBM.vc),w=new THREE.Mesh(mergeParts(Wn,null),PBM.win),G=new THREE.Group();G.name='krcaboose';","const e0=new THREE.BufferGeometry(),m=new THREE.Mesh(e0,PBM.vc),w=new THREE.Mesh(e0,PBM.win),G=new THREE.Group();G.name='krcaboose';KPC.steps=[()=>{KPC.q=kpCabParts()},()=>{m.geometry=mergeParts(KPC.q[0],null)},()=>{w.geometry=mergeParts(KPC.q[1],null);KPC.q=null;worldAdd(G);shcDirty('krcaboose')}];")
ed(" worldAdd(G);KPC.g=G;COLX.push([142.2,25,1.3,3.25]"," KPC.g=G;COLX.push([142.2,25,1.3,3.25]")
ed("const LAT_=(()=>{const N=200,M=400,","const LAT_=(f=>{let o;return new Proxy({},{get:(t,k)=>(o||(o=f()))[k]})})(()=>{const N=200,M=400,")
ed("Q,get c(){return c},get milk(){return milk/MAX},MAX}})();","Q,get c(){return c},get milk(){return milk/MAX},MAX}});")
# --- the pattern of the waves and the first ice of the lake (100 ms of arithmetic): behind the opening picture only if he opens on the street; the ice only if nobody has painted a better one meanwhile
ed("function pxLake(){const m=new ToonM({color:'#ffffff'});m.userData.sea=1;m.map=SEASON.snowy?pxIceTex():","function pxLazy(f,use){const t=new THREE.DataTexture(new Uint8Array([200,214,226,255]),1,1,THREE.RGBAFormat);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;(pxLazy.L=pxLazy.L||[]).push(()=>{if(!use(t))return;const q=f();for(const k of ['image','wrapS','wrapT','magFilter','minFilter','generateMipmaps','anisotropy'])t[k]=q[k];t.needsUpdate=true});return t}function pxLake(){const m=new ToonM({color:'#ffffff'});m.userData.sea=1;m.map=SEASON.snowy?pxLazy(pxIceTex,t=>m.map===t):")
ed("pxW().wT.value=pxWaterTex();await BOOT.r();","pxW().wT.value=pxLazy(pxWaterTex,()=>true);await BOOT.r();")
# --- the same sums with fewer calls (every number stays the same)
KN=open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'kernel.js'),encoding='utf8').read().strip('\n')+'\n'
ed("while(!r.done)r=g.next(1);return r.value}\nawait new Promise(","while(!r.done)r=g.next(1);return r.value}\n"+KN+"await new Promise(")
ed("      for(let j=0;j<Pa.count;j++){v.fromBufferAttribute(Pa,j).applyMatrix4(mt);","      if(!Pa.isInterleavedBufferAttribute&&!Na.isInterleavedBufferAttribute&&Pa.itemSize===3&&Na.itemSize===3&&!(Ua&&Ua.isInterleavedBufferAttribute)){const PA=Pa.array,NA=Na.array,UA=Ua?Ua.array:null,us=Ua?Ua.itemSize:2,ao=geo.attributes.ao||null,e=mt.elements,q=nm.elements,bp=b.p,bn=b.n,bc=b.c,bu=b.u,N3=Pa.count*3,cr=c.r,cg=c.g,cb=c.b;for(let j=0,k=0;k<N3;j++,k+=3){const x=PA[k],y=PA[k+1],z=PA[k+2],w=1/(e[3]*x+e[7]*y+e[11]*z+e[15]),a=NA[k],h=NA[k+1],d=NA[k+2],X=q[0]*a+q[3]*h+q[6]*d,Y=q[1]*a+q[4]*h+q[7]*d,Z=q[2]*a+q[5]*h+q[8]*d,l=1/(Math.sqrt(X*X+Y*Y+Z*Z)||1),ny=Y*l,f=(.84+.16*(ny*.5+.5))*(ao?ao.getX(j):1);bp.push((e[0]*x+e[4]*y+e[8]*z+e[12])*w,(e[1]*x+e[5]*y+e[9]*z+e[13])*w,(e[2]*x+e[6]*y+e[10]*z+e[14])*w);bn.push(X*l,ny,Z*l);bc.push(cr*f,cg*f,cb*f);if(UA){const s=UA[j*us],t=UA[j*us+1];if(uv)bu.push(uv[0]+s*(uv[2]-uv[0]),uv[1]+t*(uv[3]-uv[1]));else bu.push(s,t)}else bu.push(0,0)}}\n      else for(let j=0;j<Pa.count;j++){v.fromBufferAttribute(Pa,j).applyMatrix4(mt);")
# --- "is this point inside that house?" is asked some hundred times a picture for all sixty houses: far away is answered without turning anything (the same answers)
ed("function inBuilding(p,x,z){if(!p.w)return false;const c=","function inBuilding(p,x,z){if(!p.w)return false;const ax=x-p.x,az=z-p.z,rr=(p.w+p.d)/2+.61;if(ax>rr||ax<-rr||az>rr||az<-rr)return false;const c=")
# --- the sheet of cloths for everybody's clothes (a third of a second of painting): when the game opens in Mocha's home nobody with clothes is in the picture, so it is painted when the picture stands
ed("for(const f of WKIT.WKA.splice(0)){f();await BOOT.r(.5)}","BOOT.WK=WKIT.WKA.splice(0);{const c=WKIT.WKT.image,g=c.getContext('2d');g.fillStyle='rgb(128,0,128)';g.fillRect(0,0,c.width,c.height)}/* plain cloth until then; see V22 FIX SPEED */await BOOT.r(.5);")
# --- how big a word may be on its sign was tried out pixel by pixel from the largest size down; now the first measure says about where to begin (12 % above), the end result is the same size
ed("let fs=max;g.font=`${wt} ${fs}px ${SGF}`;while(g.measureText(t).width>w&&fs>min){fs--;","let fs=max;g.font=`${wt} ${fs}px ${SGF}`;const m0=g.measureText(t).width;if(m0>w){const e=Math.max(min,Math.ceil(max*w/m0*1.12)+1);if(e<fs){fs=e;g.font=`${wt} ${fs}px ${SGF}`}}while(g.measureText(t).width>w&&fs>min){fs--;")
# --- when a piece of the game cannot be fetched (or there is no 3D) the message lay BEHIND an empty paper panel. Now it stands on the opening picture, in front of everything, and a tap tries again
ed("  #err{position:fixed;inset:0;display:none;","  #err{position:fixed;inset:0;z-index:10000;cursor:pointer;display:none;")
ed('#err[style*="flex"]~#boot{display:none}','#err[style*="flex"]{align-items:flex-end;padding:30px 30px calc(max(5.2vh,26px) + 8px + env(safe-area-inset-bottom));font:800 17px/1.45 ui-rounded,"SF Pro Rounded",Nunito,system-ui,sans-serif;color:#fbeedd;text-shadow:0 2px 10px rgba(20,14,26,.7)}#err[style*="flex"]~#boot .bt{visibility:hidden}')
ed('<div id="err">Mocha','<div id="err" onclick="location.reload()">Mocha')
# --- the name plate on the cabin's mailbox had no colours of its own: it was drawn black and needed a shader for itself
ed("const pl=new THREE.Mesh(g,CB.signM);pl.scale.set(.42,.28,1);","g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(12).fill(1),3));const pl=new THREE.Mesh(g,CB.signM);pl.scale.set(.42,.28,1);")
# --- the graphics were taken away (a phone does that while the page sleeps) and come back: the big painted sheets are painted in small steps, not in one piece
ed("cv.addEventListener('webglcontextrestored',()=>{if(WALT.done)gRun(WALT.paint())});","cv.addEventListener('webglcontextrestored',()=>{if(WALT.done)BOOT.back(WALT.paint())});")
ed("cv.addEventListener('webglcontextrestored',()=>{if(INPX.done)gRun(INPX.paint())});","cv.addEventListener('webglcontextrestored',()=>{if(INPX.done)BOOT.back(INPX.paint())});")
ed("cv.addEventListener('webglcontextrestored',()=>{if(MHALL.done)gRun(MHALL.paint())});","cv.addEventListener('webglcontextrestored',()=>{if(MHALL.done)BOOT.back(MHALL.paint())});")
B=open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'block.js'),encoding='utf8').read().strip('\n')+'\n'
ed("BOOT.done();// V20 speed: all is built, the clock may run",B+"BOOT.done();// V20 speed: all is built, the clock may run")
open(sys.argv[2],'w',encoding='utf8').write(s);print('speed edits ok')
