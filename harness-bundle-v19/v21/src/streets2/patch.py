#!/usr/bin/env python3
# build /tmp/v21/streets2/index.html from before.html: owned old lines (exact replacements, each must hit once) + blocks A and B
import sys
D='/tmp/v21/streets2/'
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
    "else for(let i=0;i<4;i++)box(w/4,.03,d,V21.st.lotC[i%2],-w/2+w/8+i*w/4,.02,0,T,false);")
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
  // one index space for the town (lampK, the close-up hider): i < NA is a Seattle lamp, the rest are lanterns (index i - NA in the second pair)
  for(const [A,B] of [[posts,postsB],[heads,headsB]]){const sA=A.setMatrixAt.bind(A),gA=A.getMatrixAt.bind(A),sB=B.setMatrixAt.bind(B),gB=B.getMatrixAt.bind(B);A.setMatrixAt=(i,m)=>{if(i<NA)sA(i,m);else{sB(i-NA,m);B.instanceMatrix.needsUpdate=true}};A.getMatrixAt=(i,m)=>i<NA?gA(i,m):gB(i-NA,m)}
  {const cA=heads.setColorAt.bind(heads),cB=headsB.setColorAt.bind(headsB);heads.setColorAt=(i,c)=>i<NA?cA(i,c):cB(i-NA,c)}
  pts.forEach(([x,z],i)=>{d.position.set(x,0,z);d.rotation.set(0,TY[i]?0:(i*1.37)%1.57,0);d.updateMatrix();posts.setMatrixAt(i,d.matrix);heads.setMatrixAt(i,d.matrix);heads.setColorAt(i,_gc.set('#FFC46B'))});
  if(!heads.instanceColor)THREE.InstancedMesh.prototype.setColorAt.call(heads,0,_gc);{const a=heads.instanceColor,b=headsB.instanceColor;if(a&&b)Object.defineProperty(a,'needsUpdate',{set(v){if(v){a.version++;b.version++}}})}// lampK flags only the first table
  posts.castShadow=postsB.castShadow=true;posts.receiveShadow=postsB.receiveShadow=true;posts.frustumCulled=heads.frustumCulled=postsB.frustumCulled=headsB.frustumCulled=false;scene.add(posts,heads,postsB,headsB);
  const halo=pts.map(([x,z],i)=>glowPt(x,TY[i]?4.4:4.85,z,'#ffcf7a',6,.68,1,'lamp')),pool=pts.map(([x,z])=>poolAdd(x,z,4.6,'#ffb35a',1));
  return{pts,posts,heads,hm,hm2,ty:TY,na:NA,halo,pool,on:pts.map(()=>1),""")
# 8.5 the far city: the 26 grey boxes go (their random numbers are still drawn, so every tree keeps its place); one bent strip instead
rep("""const sc=pick(['#8fa0b8','#a7b3c4','#7f8fa8','#b8c0cc']),m=new ToonM({color:sc,emissive:'#ffffff',emissiveMap:skyWin,emissiveIntensity:0,fog:false});p_sky.push([m,sc]);winMats.push(m);box(w,h+70,w*.8,m,x,h/2-35,z,scene,false)}""",
    """const sc=pick(['#8fa0b8','#a7b3c4','#7f8fa8','#b8c0cc']);}V21.st.city(p_sky,skyWin);// v21 streets: the boxes are gone, the random numbers stay""")
# 8.5 the fall maple (and the spring and summer one): loose leaf clouds instead of stacked tiles; the same random numbers are drawn in the same order
rep("""    else{t.tiers=3;const base=t.c||pk(mapleC),a0=rr(0,6.28);add('leaf',smallPuffG,jit(base,.04).multiplyScalar(.55),0,3.9,0,1.85,1.3,1.85);
      [[2.55,3.4,0],[2.0,4.65,.35],[1.4,5.8,.15]].forEach(([R,y,o],k)=>{const j=rr(.9,1.1);add('leaf',leafTierG(),k===2?jit(base,.05).offsetHSL(0,0,.035):jit(base,.06),Math.cos(a0+k*2.1)*o,y,Math.sin(a0+k*2.1)*o,R*j,R*.74*j,R*j,a0+k*.9)})}}});""","""    else{t.tiers=3;const base=t.c||pk(mapleC),a0=rr(0,6.28),c0=jit(base,.04).multiplyScalar(.55),J3=[0,1,2].map(k=>[rr(.9,1.1),k===2?jit(base,.05).offsetHSL(0,0,.035):jit(base,.06)]);V21.st.maple(t,add,base,a0,c0,J3,branchG,trunkC)}}});""")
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
