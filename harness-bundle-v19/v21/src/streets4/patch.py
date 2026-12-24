#!/usr/bin/env python3
# build /tmp/v21/streets4/index.html from before.html: owned old lines (exact replacements, each must hit once) + blocks A and B
import sys
D='/tmp/v21/streets4/'
s=open(D+'base2.html',encoding='utf8').read()
def rep(old,new,n=1):
    global s
    c=s.count(old)
    if c!=n: sys.exit('patch: %d hits for %r'%(c,old[:90]))
    s=s.replace(old,new)
# 8.1 the road: setts without the white dash in the middle
rep("autSoft(g,w,h,r,.04);const dw=18,dl=190;autBlock(g,w/2-dw/2,h/2-dl/2,dw,dl,5,AUT.dash,.18,.2)});","autSoft(g,w,h,r,.04)});// v21 streets: no dash")
# 8.5 the lake: a picture with alpha 0 ("no ice") outside winter, so it takes the same path as the winter lake: living water (the white plate in fall)
rep("function pxLake(){const m=new ToonM({color:'#ffffff'});m.userData.sea=1;if(SEASON.snowy)m.map=pxIceTex();return m}",
    "function pxLake(){const m=new ToonM({color:'#ffffff'});m.userData.sea=1;m.map=SEASON.snowy?pxIceTex():canvasTex(4,4,g=>g.clearRect(0,0,4,4));return m}")
# 8.5 ducks swim in a line round the lake (a mallard pair, three ducklings behind)
rep("function fsDucks(dt){const pk=byId.park;pk.ducks.forEach(d=>{d.userData.a+=dt*.12;const a=d.userData.a,r=d.userData.r;d.position.set(Math.cos(a)*r,.3+Math.sin(T*2+r)*.05,Math.sin(a)*r*.55);d.rotation.y=-a})}",
    "function fsDucks(dt){const pk=byId.park;if(!pk.ducks)return;const Q=V21.st.dq||(V21.st.dq={a:0});if(SEASON.snowy){if(!Q.w){Q.w=1;const H=[[-1.4,7.1,.5],[-.7,7.6,2.4],[-1.9,7.8,1.3],[-1.2,8.1,3.1],[-.5,8.3,-.4]];pk.ducks.forEach((d,i)=>{d.position.set(H[i][0],.125,H[i][1]);d.rotation.y=H[i][2]})}return}Q.a+=dt*.075;pk.ducks.forEach((d,i)=>{const a=Q.a-(i?.13+i*.085:0),x=-1+Math.cos(a)*9.2,z=.4+Math.sin(a)*5.2;d.position.set(x,.1+Math.sin(T*2.2+i)*.012,z);d.rotation.y=Math.atan2(-5.2*Math.cos(a),-9.2*Math.sin(a))})}")
# park benches: the kit's benches are drawn by the lake builder; the seats stay in the table (bench seat .50)
rep("ry=Math.atan2(96-x,22-z);B(W,x,z,ry);seatAdd('park',x,z,ry,'water')}","ry=Math.atan2(96-x,22-z);seatAdd('park',x,z,ry,'water',{h:BODY.bench})}")
# lots: the ground in the colour of the season (not neon green in golden October)
rep("else for(let i=0;i<4;i++)box(w/4,.03,d,SEASON_KEY==='fall'?(i%2?'#B4A552':'#BFAF5C'):i%2?'#7fb26a':'#8cc075',-w/2+w/8+i*w/4,.02,0,T,false);",
    "")# streets4: the ground of the lots is in block A
rep("{const b=new THREE.Mesh(SPH8,lam('#5aa65a'));b.scale.set(.8,.6,.8);b.position.set(x,.45,z);T.add(b)}","V21.st.bush(T,x,z);")
# streets4: the litter: small leaves, one instance (4 triangles, a patch of eleven leaves and a curled one) in place of two old ones (2 each); the same random numbers are drawn
rep("const lg=new THREE.PlaneGeometry(.55,.45);","const lg=V21.st.litG();")
rep("m=new THREE.InstancedMesh(lg,new ToonM({color:'#ffffff'}),per*cols.length+nc+LIT.extra+LIT.dx);","m=V21.st.litW(new THREE.InstancedMesh(lg,V21.st.litM(),per*cols.length+nc+LIT.extra+LIT.dx));")
rep("if(i<per*LIT.k){m.setMatrixAt","if(i<per*LIT.k&&i%2){m.setMatrixAt")
rep("d.scale.setScalar(rr(1.5,2.5));d.updateMatrix();m.setMatrixAt(q,d.matrix);m.setColorAt(q++,_gc.set(AUT.litter[Math.floor(RT()*AUT.litter.length)]))}","d.scale.setScalar(rr(1.5,2.5)*.5);d.updateMatrix();_gc.set(AUT.litter[Math.floor(RT()*AUT.litter.length)]);if(i%2){m.setMatrixAt(q,d.matrix);m.setColorAt(q++,_gc)}}")
rep("d.scale.setScalar(.7+R2()*.5);d.updateMatrix();m.setMatrixAt(q,d.matrix);m.setColorAt(q++,_gc.set(cols[Math.floor(R2()*cols.length)]))}}","d.scale.setScalar(.7+R2()*.5);d.updateMatrix();_gc.set(cols[Math.floor(R2()*cols.length)]);if(i%2){m.setMatrixAt(q,d.matrix);m.setColorAt(q++,_gc)}}}")
rep("dP(dBox(),dJit(AUT.litter[i%6],R,.08),Math.cos(a)*q,.075+R()*.02,Math.sin(a)*q,.34,.016,.22,R()*6.28)","dP(V21.st.leafG(),dJit(AUT.litter[i%6],R,.08),Math.cos(a)*q,.075+R()*.02,Math.sin(a)*q,.3,.03,.3,R()*6.28)")
# streets4: the park's brick walk ends on the lake path (x 76), not under the lake
rep(":{x:p.dx,z:p.dz},ux=Math.sin(ang)",":{x:p.dx-(p.id==='park'?6:0),z:p.dz},ux=Math.sin(ang)")
# streets4: half as many patches on a pile (each has nineteen leaves)
for r in ('R','R2'):rep("L.im.setMatrixAt(L.n,d.matrix);L.im.setColorAt(L.n++,_gc.set(AUT.litter[Math.floor(%s()*AUT.litter.length)]))}"%r,"_gc.set(AUT.litter[Math.floor(%s()*AUT.litter.length)]);if(i%%2){L.im.setMatrixAt(L.n,d.matrix);L.im.setColorAt(L.n++,_gc)}}"%r)
# streets4: corn
rep("stalk=(x,z)=>{const R=DR,h=1.6+R()*.35;dF(x,z,R()*3);dP(dCone(5),dJit('#D9C79A',R,.06),0,h/2,0,.17,h,.17,0,(R()-.5)*.12,(R()-.5)*.12);dP(dBox(),dJit('#C8B482',R,.05),.12,h*.55,0,.42,.03,.1,0,0,.5);dP(dBox(),dJit('#B8A070',R,.05),-.1,h*.75,0,.36,.03,.09,0,0,-.6)};","stalk=V21.st.corn;")
rep("kCorn(x0+1.9,z0-1.1,0);dN('corn',n)}","for(let i=0;i<4;i++)stalk(x0+1.5+i*.28,z0-1.1);dN('corn',n)}")
# streets4: the last smooth bushes and cone firs take the shapes of the others
rep("if(!SEASON.snowy){TB.add('bush',smallPuffG,col,x,y,z,sx,sy,sz,cx,cz);return}","if(!SEASON.snowy){TB.add('bush',leafTierG(7,3),col,x,-.04,z,sx,sy*1.25,sz,cx,cz,x*7.3+z*3.1);return}")
rep("const c=new THREE.Mesh(new THREE.ConeGeometry(1.5-k*.35,1.5,9),lam(['#3f8f5f','#367f56','#4a9a63'][k]));c.position.set(x,2.6+k*1.0,-d/2-3.6);T.add(c)","const c=new THREE.Mesh(firTierG(6),lam(['#3f8f5f','#367f56','#4a9a63'][k])),r=1.55-k*.36;c.scale.set(r,1.6,r);c.rotation.y=k+x;c.position.set(x,1.8+k*1.05,-d/2-3.6);T.add(c)")
# 8.2 lamps: Main and Fog Street get the old Seattle form (green post 4.6 high, three round milk-glass globes), the rest keep the lantern. Same indices, same halo and pool per post.
rep("""for(let t=8;t<len;t+=22){const x=x1+(x2-x1)*t/len+nx*5.6,z=z1+(z2-z1)*t/len+nz*5.6;if(x<-61)continue;if(PLACES.some(p=>p.solid&&Math.hypot(p.x-x,p.z-z)<p.r+1))continue;if(nearRoad(x,z,4.6)||v21No(V21.lampNo,x,z))continue;pts.push([x,z])}});
  SQUARE.lamps.forEach(q=>pts.push(q));const N=pts.length;""","""for(let t=8;t<len;t+=22){const x=x1+(x2-x1)*t/len+nx*5.6,z=z1+(z2-z1)*t/len+nz*5.6;if(x<-61)continue;if(PLACES.some(p=>p.solid&&Math.hypot(p.x-x,p.z-z)<p.r+1))continue;if(nearRoad(x,z,4.6)||v21No(V21.lampNo,x,z))continue;pts.push([x,z]);TY.push(z1===0||z1===-48?1:0)}});
  SQUARE.lamps.forEach(q=>{pts.push(q);TY.push(0)});const N=pts.length;""")
rep("const LAMPS=(()=>{const pts=[];ROADS.forEach(","const LAMPS=(()=>{const pts=[],TY=[];ROADS.forEach(")
rep("""  const posts=new THREE.InstancedMesh(postG,lam('#2F4A44'),N),hm=new THREE.MeshBasicMaterial({color:'#ffffff'}),heads=new THREE.InstancedMesh(headG,hm,N),d=new THREE.Object3D();
  pts.forEach(([x,z],i)=>{d.position.set(x,0,z);d.rotation.set(0,(i*1.37)%1.57,0);d.updateMatrix();posts.setMatrixAt(i,d.matrix);heads.setMatrixAt(i,d.matrix);heads.setColorAt(i,_gc.set('#FFC46B'))});
  posts.castShadow=true;posts.receiveShadow=true;posts.frustumCulled=heads.frustumCulled=false;scene.add(posts,heads);
  const halo=pts.map(([x,z])=>glowPt(x,4.85,z,'#ffcf7a',6,.68,1,'lamp')),pool=pts.map(([x,z])=>poolAdd(x,z,4.6,'#ffb35a',1));
  return{pts,posts,heads,hm,halo,pool,on:pts.map(()=>1),""","""  {const o=pts.map((q,i)=>[q,TY[i],i]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]);pts.length=TY.length=0;for(const [q,t] of o){pts.push(q);TY.push(t)}}// v21 streets: the Seattle lamps first, so each kind draws only its own instances
  const NA=TY.filter(t=>t).length,NB=N-NA,pm=lam('#2F4A44'),hm=new THREE.MeshBasicMaterial({color:'#ffffff'}),hm2=new THREE.MeshBasicMaterial({color:'#ffffff'}),G2=V21.st.lampG(),posts=new THREE.InstancedMesh(G2[0],pm,Math.max(1,NA)),heads=new THREE.InstancedMesh(G2[1],hm2,Math.max(1,NA)),postsB=new THREE.InstancedMesh(postG,pm,Math.max(1,NB)),headsB=new THREE.InstancedMesh(headG,hm2,Math.max(1,NB)),d=new THREE.Object3D();posts.count=heads.count=NA;postsB.count=headsB.count=NB;
  // one index space for the town (lampK, the close-up hider): i < NA is a Seattle lamp, the rest are lanterns. mm, hc = matrix and head colour of each lamp; before every picture the lamps in view go to the front of the tables
  // and only those are drawn (all three: 9 units of margin, so nothing pops); the shadow pass also takes the others within 70. A Seattle lamp that is off shows round milk glass in the light (globes), one that is on its head
  const mm=new Float32Array(N*16),hc=new Float32Array(N*3),cd=new Int8Array(N).fill(-1),fr=new THREE.Frustum(),pj=new THREE.Matrix4(),gb=new THREE.InstancedMesh(G2[1],lam('#E9DFC8'),Math.max(1,NA));let dirty=1;
  posts.setMatrixAt=(i,m)=>{m.toArray(mm,i*16);dirty=1};posts.getMatrixAt=heads.getMatrixAt=(i,m)=>m.fromArray(mm,i*16);heads.setMatrixAt=()=>{};heads.setColorAt=(i,c)=>{c.toArray(hc,i*3);dirty=1};heads.getColorAt=(i,c)=>c.fromArray(hc,i*3);
  for(const h of [heads,headsB])THREE.InstancedMesh.prototype.setColorAt.call(h,0,_gc);
  const put=(o,k,i)=>{const a=o.instanceMatrix.array;for(let j=0;j<16;j++)a[k*16+j]=mm[i*16+j];o.instanceMatrix.needsUpdate=true},cull=c=>{fr.setFromProjectionMatrix(pj.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));const e=c.matrixWorld.elements,Q=fr.planes;
    for(let i=0;i<N;i++){const [x,z]=pts[i];let v=2;for(let k=0;k<6;k+=k?4:1){const q=Q[k];if(q.normal.x*x+q.normal.y*2.5+q.normal.z*z+q.constant<-9)v=0}if(!v&&(x-e[12])*(x-e[12])+(z-e[14])*(z-e[14])<4900)v=1;v=v*2+(i>=NA||hc[i*3+2]<.77?1:0);if(cd[i]!==v){cd[i]=v;dirty=1}}
    if(!dirty)return;dirty=0;for(const [p,h,a,b] of [[posts,heads,0,NA],[postsB,headsB,NA,N]]){let n=0,m=0,g=0;for(let w=2;w>=0;w--){for(let i=a;i<b;i++)if(cd[i]>>1===w){put(p,n++,i);if(w>1){if(cd[i]&1){put(h,m,i);for(let j=0;j<3;j++)h.instanceColor.array[m*3+j]=hc[i*3+j];m++}else put(gb,g++,i)}}if(w>1)p.nv=n;if(w)p.count=p.ns=n}h.count=m;h.instanceColor.needsUpdate=true;if(!a)gb.count=g}};
  for(const p of [posts,postsB]){p.onBeforeRender=()=>{p.count=p.nv};p.onAfterRender=()=>{p.count=p.ns}}gb.frustumCulled=false;scene.add(gb);{const f=scene.onBeforeRender;scene.onBeforeRender=function(r,s,c,t){cull(c);return f.call(this,r,s,c,t)}}
  pts.forEach(([x,z],i)=>{d.position.set(x,0,z);d.rotation.set(0,TY[i]?0:(i*1.37)%1.57,0);d.updateMatrix();posts.setMatrixAt(i,d.matrix);heads.setMatrixAt(i,d.matrix);heads.setColorAt(i,_gc.set('#FFC46B'))});
  posts.castShadow=postsB.castShadow=true;posts.receiveShadow=postsB.receiveShadow=true;posts.frustumCulled=heads.frustumCulled=postsB.frustumCulled=headsB.frustumCulled=false;scene.add(posts,heads,postsB,headsB);
  const halo=pts.map(([x,z],i)=>glowPt(x,TY[i]?4.4:4.85,z,'#ffcf7a',6,.68,1,'lamp')),pool=pts.map(([x,z])=>poolAdd(x,z,4.6,'#ffb35a',1));
  return{pts,posts,heads,hm,hm2,ty:TY,na:NA,halo,pool,on:pts.map(()=>1),""")
# 8.5 the far city: the 26 grey boxes go (their random numbers are still drawn, so every tree keeps its place); one bent strip instead
rep("""const sc=pick(['#8fa0b8','#a7b3c4','#7f8fa8','#b8c0cc']),m=new ToonM({color:sc,emissive:'#ffffff',emissiveMap:skyWin,emissiveIntensity:0,fog:false});p_sky.push([m,sc]);winMats.push(m);box(w,h+70,w*.8,m,x,h/2-35,z,scene,false)}""",
    """const sc=pick(['#8fa0b8','#a7b3c4','#7f8fa8','#b8c0cc']);}V21.st.city(p_sky,skyWin);// v21 streets: the boxes are gone, the random numbers stay""")
# 8.5 the round trees: one leafy crown (V21.st.maple); the same random numbers are drawn in the same order
rep("""    else{t.tiers=3;const base=t.c||pk(mapleC),a0=rr(0,6.28);add('leaf',smallPuffG,jit(base,.04).multiplyScalar(.55),0,3.9,0,1.85,1.3,1.85);
      [[2.55,3.4,0],[2.0,4.65,.35],[1.4,5.8,.15]].forEach(([R,y,o],k)=>{const j=rr(.9,1.1);add('leaf',leafTierG(),k===2?jit(base,.05).offsetHSL(0,0,.035):jit(base,.06),Math.cos(a0+k*2.1)*o,y,Math.sin(a0+k*2.1)*o,R*j,R*.74*j,R*j,a0+k*.9)})}}});""","""    else{t.tiers=3;const base=t.c||pk(mapleC),a0=rr(0,6.28),c0=jit(base,.04).multiplyScalar(.55),J3=[0,1,2].map(k=>[rr(.9,1.1),k===2?jit(base,.05).offsetHSL(0,0,.035):jit(base,.06)]);V21.st.maple(t,add,base,a0,c0,J3,trunkC,TB)}}});""")
# 8.5 haze: far things sink into the colour of the hills behind them in every season (fall and winter a little less), not into white paper
rep("if(SEASON_KEY==='spring'||SEASON_KEY==='summer')scene.fog.color.lerp(U.f1.value,.38*(1-na)*(1-o));","scene.fog.color.lerp(U.f1.value,({spring:.38,summer:.38,fall:.2,winter:.26}[SEASON_KEY]||.3)*(1-na)*(1-o));")
# blocks
A=open(D+'src/a.js',encoding='utf8').read().rstrip('\n')
B=open(D+'src/b.js',encoding='utf8').read().rstrip('\n')
rep("// ==== V21 STREETS A ==== shapes (built with the places). K.job='streets' for the sign sheet\n// ==== V21 STREETS A END ====",
    "// ==== V21 STREETS A ==== shapes (built with the places). K.job='streets' for the sign sheet\n"+A+"\n// ==== V21 STREETS A END ====")
i=s.index('// ==== V21 STREETS B ====');j=s.index('\n',i)
assert s[j+1:].startswith('// ==== V21 STREETS B END ====')
s=s[:j+1]+B+'\n'+s[j+1:]
open(D+'index.html','w',encoding='utf8').write(s)
print('ok',len(s))
