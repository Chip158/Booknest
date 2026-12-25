#!/usr/bin/env python3
# V22 FIX2 perf: python3 -I edits.py IN OUT (block.js lies beside it)
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
# what hides behind houses: all solid houses near by go into one ring (block below), asked in the same place as before
one("const SEE=(()=>{const M=.45,N=10,","const SEE=(()=>{const M=.45,N=32,")
one("A.sort(by);if(A.length>N)A.length=N};","A.sort(by);if(A.length>N)A.length=N;if(R.pp)R.pp(x,y,z)};")
one("const low=y0<-.3;y0=Math.max(0,y0);for(let i=0;i<A.length;i++){const o=A[i];","if(R.rg&&R.rg(x0,x1,y0,y1,z0,z1))return true;const low=y0<-.3;y0=Math.max(0,y0);for(let i=0;i<A.length;i++){const o=A[i];if(R.rg&&o.p.id!=='arcade')continue;")
one("const cut=o=>{const g=o.geometry,P=g.attributes.position.array,I=g.index?g.index.array:null,","const cut=o=>{const g=o.geometry,P=g.attributes.position.array,I=o._E&&R.whole?R.whole(o):g.index?g.index.array:null,")
one("R.view=view;R.box=box;","R.view=view;R.box=box;R.prep=()=>{if(f!==fr)prep()};")
# his own check once a picture made the browser work out all styles anew (a quarter of a millisecond each time): asked four times a second now
one("&&getComputedStyle(e).visibility!=='hidden';","&&(now-(UI.vt||-1e9)>250?(UI.vt=now,UI.vh=getComputedStyle(e).visibility!=='hidden'):UI.vh);")
# the late building of the town goes by where he is and where the door of his room leads (block below: FRO.next, LM.next)
one("do{const q=FRO.L.shift();if(!q)break;","do{if(FRO.next&&FRO.L.length&&FRO.L[0][0]!==cur)FRO.next();const q=FRO.L.shift();if(!q)break;")
one("while(performance.now()-t0<(BOOT.el?8:IN.on?5:3));","while(performance.now()-t0<(BOOT.el?8:FRO.ms?FRO.ms():5));")
one("while(!dn&&performance.now()-t0<2);","while(!dn&&performance.now()-t0<(LM.ms2?LM.ms2():2));")
one("if(FRO.L.length)setTimeout(st,BOOT.el?2:12);","if(FRO.L.length)setTimeout(st,BOOT.el?2:IN.on?4:8);")
one("if(!q){q=LM.Q.shift();if(!q){LM.built=1;","if(!q){if(LM.next)LM.next();q=LM.Q.shift();if(!q){LM.built=1;")
one("LM.ld[n]=Math.max(LM.ld[n]||0,Math.round(d*10)/10);setTimeout(run,12)};","LM.ld[n]=Math.max(LM.ld[n]||0,Math.round(d*10)/10);setTimeout(run,BOOT.el?12:IN.on?4:8)};")
# the snow's height map was made in pieces of 60,000 triangles (a stop of up to 40 ms in the first seconds)
one("for(let c=0;c<60000&&G.j<n;","for(let c=0;c<1800&&G.j<n;")
# the painted gum: its bricks and the twenty shapes were worked out in two stops of 20 and 50 ms; the same sums in the same order, with pauses
one("P[y*SZ+x]=h}SH.push(P)}","P[y*SZ+x]=h}SH.push(P);if(k%4===3)yield}")
one("G[j]=0}}if(k%6===5)yield}}","G[j]=0}if(i%16===15)yield}yield}}")
# is a post of the light strings in the way? nine written keys for every step of every walker, now nine numbers
one("const a=Math.round(x/4),b=Math.round(z/4);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const L=YLD.cg.get((a+i)+','+(b+j));","const cg=YLD.cg;if(cg.z_!==cg.size){cg.z_=cg.size;cg.n_=new Map();for(const [k,v] of cg){const q=k.split(',');cg.n_.set(+q[0]*4096+ +q[1],v)}}const a=Math.round(x/4),b=Math.round(z/4);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const L=cg.n_.get((a+i)*4096+b+j);")
# a pet was sent ball by ball (a cat 21 pieces, a hedgehog about 40, and each once more for the shadow): what hangs on the same joint in the same colour is one piece now. Legs, wings, heads and tails move as before
one("  return rimify(g,TOONC)}","  return petPack(rimify(g,TOONC))}\nfunction petPack(g){try{const N=[];g.traverse(o=>{if(!o.isMesh)N.push(o)});for(const n of N){const by=new Map();for(const o of n.children){if(!o.isMesh||o.children.length||Array.isArray(o.material)||!o.geometry.index)continue;o.updateMatrix();const A=o.geometry.attributes;if(!A.position||!A.normal||!A.uv||o.matrix.determinant()<=0)continue;const L=by.get(o.material);L?L.push(o):by.set(o.material,[o])}for(const [m,L] of by){if(L.length<2)continue;let v=0,k=0;for(const o of L){v+=o.geometry.attributes.position.count;k+=o.geometry.index.count}if(v>65000)continue;const P=new Float32Array(v*3),Q=new Float32Array(v*3),U=new Float32Array(v*2),I=new Uint16Array(k),V=new THREE.Vector3(),M=new THREE.Matrix3();v=k=0;for(const o of L){const G=o.geometry,p=G.attributes.position,q=G.attributes.normal,u=G.attributes.uv,x=G.index;M.getNormalMatrix(o.matrix);for(let i=0;i<p.count;i++){V.fromBufferAttribute(p,i).applyMatrix4(o.matrix).toArray(P,(v+i)*3);V.fromBufferAttribute(q,i).applyNormalMatrix(M).toArray(Q,(v+i)*3);U[(v+i)*2]=u.getX(i);U[(v+i)*2+1]=u.getY(i)}for(let i=0;i<x.count;i++)I[k+i]=v+x.getX(i);v+=p.count;k+=x.count}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(Q,3));G.setAttribute('uv',new THREE.BufferAttribute(U,2));G.setIndex(new THREE.BufferAttribute(I,1));const o=new THREE.Mesh(G,m);o.castShadow=L[0].castShadow;o.receiveShadow=L[0].receiveShadow;for(const q of L)n.remove(q);n.add(o)}}}catch(e){console.warn('pet',e)}return g}")
B=open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'block.js'),encoding='utf8').read().strip()
one("BOOT.done();// V20 speed","// ==== V22 FIX2 PERF ====\n"+B+"\n// ==== V22 FIX2 PERF END ====\nBOOT.done();// V20 speed")
open(sys.argv[2],'w',encoding='utf8').write(s);print('fix2 perf ok')
