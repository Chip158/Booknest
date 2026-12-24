# owned-line edits (PLAN 7 Owns), applied by splice.py; each is asserted to match exactly once
old=open('/tmp/claude-0/s/572950046746/scratchpad/old_shell.txt',encoding='utf8').read() if False else None
a=s.index("  // ---- the shell (front wall, bay, roofs) fades when he's inside ----")
b=s.index("  b14Home(p,grp,fw,sm)}",a)
blk=s[a:b]
t0=blk.index("  // ---- turret (stays solid; it's at the back corner) ----")
t1=blk.index("  // ---- porch, lanterns, iron fence, gate, roses ----")
f0=blk.index("  const FX0=-16.5,FX1=20,FZ0=-9.5,FZ1=11;const posts=[];")
f1=blk.index("  for(const sgn of [-1,1]){box(.8,2.6,.8,'#6a6570',sgn*2.2,1.3,FZ1,grp)")
tur=blk[t0:t1].replace("const sp=new THREE.Mesh(new THREE.ConeGeometry(3.3,9,20),lam('#ffffff',{map:scaleTex}));sp.position.set(tx,19.1,tz);sp.castShadow=true;grp.add(sp);\n","")
tur=tur.replace("const tf=new THREE.Mesh(new THREE.ConeGeometry(.12,1.6,8),lam('#b08a3a'));tf.position.set(tx,24.3,tz);grp.add(tf);const tb=new THREE.Mesh(new THREE.SphereGeometry(.2,8,6),lam('#b08a3a'));tb.position.set(tx,23.6,tz);grp.add(tb);p.tower=[tw1,tw2,sp,tf,tb];p.towerHid=false;",
 "const hat=hmHat(tx,tz);grp.add(hat);p.tower=[tw1,tw2,hat];p.towerHid=false;// v21 homes: the witch hat with its bent tip")
assert 'hmHat' in tur and 'scaleTex}' not in tur
new=("  // ---- the shell fades when he's inside: v21 homes builds the plum front (hmShell: three volumes, veranda, the vestibule with his door) ----\n"
 "  const shellMats=[],roofMats=[];let toRoof=false;const sm=(c,o)=>{const m=lam(c,Object.assign({opacity:1},o||{}));(toRoof?roofMats:shellMats).push(m);return m};\n"
 "  const fw=new THREE.Group();grp.add(fw);p.fw=fw;try{hmShell(p,fw,shellMats)}catch(e){console.error('hmShell',e)}\n"
 "  p.shell=shellMats;p.roofShell=roofMats;p.interior=true;\n"
 "  {const d=p.doors&&p.doors[0];if(d)Object.assign(d,{w:HMLEAF.w,h:HMLEAF.h,y0:.62});DSTY.mocha={bg:0,x:hmLeafDraw}}// his door: pointed, 1.9 clear, 3.3 to the tip\n"
 + tur +
 "  // ---- iron fence, gate pillars, the rose arch, the steps (hmYard) ----\n  p.stoop={z1:10.95,gate:11};\n"
 + blk[f0:f1] + blk[blk.index("  if(SEASON_KEY==='fall')for(const [x,z,s] of"):blk.index("\n",blk.index("  if(SEASON_KEY==='fall')for(const [x,z,s] of"))+1] +
 "  try{HMS.lan=hmYard(p)}catch(e){console.error('hmYard',e)}\n")
s=s[:a]+new+s[b:]
rep("const W=p.w,D=p.d,H=p.h,wallOut='#3b3446',trim='#e8dff0',roofC='#3a3248';","const W=p.w,D=p.d,H=p.h,wallOut='#6A5478',trim='#F0E6EC',roofC='#4F4468';// v21 homes: plum, lace, shingles")
# the note hook goes to the left of his door (the lantern is on the right)
rep("box(.22,.3,.04,sm('#b08a3a'),1.5,2.6,D/2+2.22,fw,false);const hk=new THREE.Mesh(new THREE.TorusGeometry(.07,.018,6,10,Math.PI),sm('#b08a3a'));hk.position.set(1.5,2.43,D/2+2.27);hk.rotation.z=Math.PI;fw.add(hk);p.noteHook=[1.5,2.08];",
    "box(.22,.3,.04,sm('#b08a3a'),-1.52,2.6,D/2+2.22,fw,false);const hk=new THREE.Mesh(new THREE.TorusGeometry(.07,.018,6,10,Math.PI),sm('#b08a3a'));hk.position.set(-1.52,2.43,D/2+2.27);hk.rotation.z=Math.PI;fw.add(hk);p.noteHook=[-1.52,2.08];")
# house number on the new gate pillar
rep("plq('13',37.8,1.85,53.42,0)","plq('13',37.8,1.08,53.37,0)")
# his holiday strings follow the new front
rep("function homeLights(K,cols,fence=true){const f=HOMEF(),D=byId.home.d,H=byId.home.h;holString(K,[LW(f,-13.9,H+.2,D/2+.45),LW(f,-9,H+.2,D/2+.45),LW(f,-4.2,H+.2,D/2+.45)],cols,.75,.25);holString(K,[LW(f,4.2,H+.2,D/2+.45),LW(f,9,H+.2,D/2+.45),LW(f,13.9,H+.2,D/2+.45)],cols,.75,.25);holString(K,[LW(f,-3.9,H+.15,D/2+2.45),LW(f,0,H+.15,D/2+2.45),LW(f,3.9,H+.15,D/2+2.45)],cols,.7,.22);",
    "function homeLights(K,cols,fence=true){const f=HOMEF(),HP=hmHolPins(f);holString(K,HP[0],cols,.7,.12);holString(K,HP[1],cols,.7,.12);holString(K,HP[2],cols,.6,.08);")
rep("if(D.strands>=3)return hl0.call(this,K,c,fence);const f=HOMEF(),Dd=byId.home.d,H=byId.home.h;holString(K,[LW(f,-13.9,H+.2,Dd/2+.45),LW(f,-9,H+.2,Dd/2+.45),LW(f,-4.2,H+.2,Dd/2+.45)],c,.75,.25);\n  if(D.strands>=2)holString(K,[LW(f,4.2,H+.2,Dd/2+.45),LW(f,9,H+.2,Dd/2+.45),LW(f,13.9,H+.2,Dd/2+.45)],c,.75,.25)}}",
    "if(D.strands>=3)return hl0.call(this,K,c,fence);const f=HOMEF(),HP=hmHolPins(f);holString(K,HP[2],c,.6,.08);\n  if(D.strands>=2)holString(K,HP[0],c,.7,.12)}}")
# his roofs take the town's snow (upward faces) instead of turning white all over
rep("if(p.id==='home'||p.id==='cabin'){p.snowRoof=1;continue}","if(p.id==='home'||p.id==='cabin'){p.snowRoof=1;if(p.id==='home')for(const m of HMS.snowM||[])flag(m);continue}")
# ---- 7.3: the nest moves into the living room
rep("blanket:[7.6,4.6,Math.PI/2],boxA:[-9.65,4.2,Math.PI/2],boxB:[-7.55,4.2,-Math.PI/2]","blanket:[2.6,-5.0,Math.PI/2],boxA:[-5.7,-1.6,Math.PI/2],boxB:[-3.5,-1.6,-Math.PI/2]")
rep("  box(2.2,.06,1.2,'#7a8aa0',7.6,y+.03,4.6,tmp);box(2.0,.04,1.0,'#9fb0c4',7.6,y+.08,4.6,tmp);box(.7,.16,.5,'#f4ead8',8.4,y+.16,4.6,tmp);box(.9,.08,1.1,'#8a9ab0',6.9,y+.12,4.6,tmp).rotation.z=.15;\n  box(1.1,.8,.8,'#c8a272',-8.6,y+.4,4.2,tmp);box(1.12,.04,.2,'#e8dcb8',-8.6,y+.81,4.2,tmp);box(.3,.02,.3,'#f4ead8',-8.4,y+.83,4.1,tmp);cyl(.08,.07,.14,'#f4ead8',-8.85,y+.89,4.25,tmp,8);\n",
    "  // v21 homes: the blanket and the box are now part of the nest (hmNest)\n")
rep("  ng.traverse(o=>{if(o.isMesh)o.userData.bk=1});ng.visible=false;NEST.g=ng;","  HMS.ngLate=ng;// v21 homes: the nest itself is built a moment after the start (hmNest, block B)\n  ng.traverse(o=>{if(o.isMesh)o.userData.bk=1});ng.visible=false;NEST.g=ng;")
rep("  p.nestBox=[[6.5,4,8.7,5.2,'blanket'],[-9.15,3.8,-8.05,4.6,'box'],","  p.nestBox=[[1.5,-5.6,3.7,-4.4,'blanket'],[-5.15,-2.0,-4.05,-1.2,'box'],")
rep("capMeshes(R,p,CAPTG);p.solB=p.sol;p.sol=keep||[]}R.add(ng);innerMerge(p)}","capMeshes(R,p,CAPTG);p.solB=p.sol;p.sol=keep||[]}R.add(ng);innerMerge(p)}")
rep("  if(B32.box)B32.box.visible=!!unp;try{nestSol(p,on,L,unp)}catch(e){B32.err=String(e&&e.message||e)}}","  if(B32.box)B32.box.visible=!!unp;try{nestSol(p,on,L,unp)}catch(e){B32.err=String(e&&e.message||e)}try{hmNestVis(on,has,L)}catch(e){HMS.err++}}")
rep("    box(12.25,-5.65,1.2,.85);/* v20 IN: the tin tub */","    box(12.25,-5.65,1.2,.85);/* v20 IN: the tin tub */for(const b of hmNestSol())box(...b);")
# the dark panelling two steps lighter
a=s.index('function dollhouse(p,grp)');b=s.index('function neighborHouse(',a);seg=s[a:b];n=seg.count("'#5E4433'");assert n>=3,n;s=s[:a]+seg.replace("'#5E4433'","'#6A4A38'")+s[b:]
rep("for(const [x0,x1] of [[-13.85,-6.2],[-5.8,3.8]]){add(bx,'#3A2A22',(x0+x1)/2,4.78,zw+.02,x1-x0,.08,.04);","for(const [x0,x1] of [[-13.85,-6.2],[-5.8,3.8]]){add(bx,'#5A4030',(x0+x1)/2,4.78,zw+.02,x1-x0,.08,.04);")
# ---- 7.4: the pink and the blue house are bungalows now
rep("neighborHouse(80,44,0,'#9fb6d8','#3c4a5a');neighborHouse(18,72,Math.PI,'#d98a8a','#4a3a3a');","try{hmBungalow({x:80,z:44,ry:0},'blue');hmBungalow({x:18,z:72,ry:Math.PI},'pink')}catch(e){console.error('hmBungalow',e)}// v21 homes")
# their autumn things stand in front of the porches, not under the deck
rep("lay(){kStack(15.3,66.2,Math.PI,.9);kStump(20.9,66.3,Math.PI);kMums(14,65.3,AUTB.mum[2]);kMums(22.1,65.4,AUTB.mum[0]);kRosette(18,64.6,.9);kPile(13,66.2,.65);",
    "lay(){kStack(15.2,64.6,Math.PI,.9);kStump(20.8,64.7,Math.PI);kMums(14.1,64.5,AUTB.mum[2]);kMums(22.0,64.5,AUTB.mum[0]);kRosette(18,64.2,.9);kPile(12.4,64.6,.65);")
rep("lay(){kStack(77,50.3,0,.9);kStump(83.2,50.3,0);kMums(75.7,51,AUTB.mum[1]);kMums(84.4,51.1,AUTB.mum[2]);kRosette(80,51.4,.9);kPile(86.4,50.4,.7);",
    "lay(){kStack(77.2,51.4,0,.9);kStump(82.8,51.4,0);kMums(75.9,51.5,AUTB.mum[1]);kMums(84.1,51.5,AUTB.mum[2]);kRosette(80,51.8,.9);kPile(86.4,51.5,.7);")
rep("kHay(73.4,50.5,.1)}}","kHay(73.4,51.6,.1)}}")
# ---- 7.4: Willa's cottage
a=s.index('function cottageB(p,grp){');b=s.index('// ---------- Old Pioneer Cemetery ----------',a)
s=s[:a]+"function cottageB(p,grp){try{hmWilla(p,grp)}catch(e){console.error('hmWilla',e)}}// v21 homes: Willa's crooked cottage (hmWilla)\n"+s[b:]
# the bungalows' house numbers on their porch piers
rep("plq('18',15.7,2.5,67.43,Math.PI);plq('20',82.3,2.5,48.57,0);","plq('18',16.7,.84,65.06,Math.PI);plq('20',81.3,.84,50.94,0);")
rep("function npchome(p,grp){cottage(p,grp,'wendell')}","function npchome(p,grp){cottage(p,grp,'wendell');try{hmWendell(p,grp)}catch(e){console.error('hmWendell',e)}}")
rep("  fn(p,g){const G=(k)=>{const q=new THREE.Group();q.userData.kind=k;g.add(q);return q},zb=-p.d/2+.3,xl=-p.w/2+.3,xr=p.w/2-.3,v=(x,z)=>toWorld(p,x,z);",
    "  fn(p,g){try{hmWendellIn(p,g)}catch(e){console.error('hmWendellIn',e)}const G=(k)=>{const q=new THREE.Group();q.userData.kind=k;g.add(q);return q},zb=-p.d/2+.3,xl=-p.w/2+.3,xr=p.w/2-.3,v=(x,z)=>toWorld(p,x,z);")
rep("  try{HMS.lan=hmYard(p)}catch(e){console.error('hmYard',e)}\n  b14Home(p,grp,fw,sm)}","  try{HMS.lan=hmYard(p)}catch(e){console.error('hmYard',e)}\n  b14Home(p,grp,fw,sm);if(HMS.yardG)grp.add(HMS.yardG)}")
rep("  b14Home(p,grp,fw,sm);if(HMS.yardG)grp.add(HMS.yardG)}","  try{const bk=HMS.backG=hmBack(p);grp.add(bk);p.hideW[0][0].push(bk)}catch(e){console.error('hmBack',e)}\n  b14Home(p,grp,fw,sm);if(HMS.yardG)grp.add(HMS.yardG)}")
