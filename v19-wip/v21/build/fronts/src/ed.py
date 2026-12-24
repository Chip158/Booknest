# 1 the shell of a shop with a front of its own: the old side picture (squeezed on the wall ends, windows and all) is never seen: a plain colour instead
E.append(("  const side=wallTex(p.w,p.h,p.wall,{brick,trim:p.trim}),FR=V21.front[p.id],front=","  const FR=V21.front[p.id],side=FR?lam(p.wall):wallTex(p.w,p.h,p.wall,{brick,trim:p.trim}),front="))
# 2 no old name card and no hours post beside a new front
E.append(("PLACES.forEach(p=>{if(!p.hours||!p.w)return;const T=pbP(p);W.add(T);{const BG=pbP(p)","PLACES.forEach(p=>{if(!p.hours||!p.w||V21.front[p.id]||p.id==='library')return;/* v21: a front brings its own hanging shape and has the hours on its door */const T=pbP(p);W.add(T);{const BG=pbP(p)"))
# 3 the box lamp over the door: the new fronts light their own doors
E.append(("    if(s.lamp){const ly=s.y0+s.h+.32","    if(s.lamp&&!V21.front[p.id]){const ly=s.y0+s.h+.32"))
# 4 the record: the old one lay half in the roof
E.append(("  if(p.id==='records'){const disc=","  if(p.id==='records'&&!FR){const disc="))
E.append(("function fsRecords(dt){if(byId.records.spin)byId.records.spin.rotation.y+=dt*1.5}","function fsRecords(dt){const p=byId.records;if(p.spin&&isOpen(p))p.spin.rotation.z-=dt*.7}/* v21: the big record over the door turns while the shop is open */"))
# 5 the door sheet at double size (its places stay the same in 0 to 1), and new leaves for the shops
E.append(("const DATL=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=1024;","const DATL=(()=>{const c=document.createElement('canvas'),DS=TIER.n===0?1:2;c.width=c.height=1024*DS;"))
E.append(("if(draw){g.save();g.translate(m.x,m.y);g.clearRect(0,0,m.w,m.h);","if(draw){g.save();g.scale(DS,DS);g.translate(m.x,m.y);g.clearRect(0,0,m.w,m.h);"))
E.append(("const dUV=st=>DATL.cell('d:'+st,'door',DATL.memo['d:'+st]?null:drawDoor(DSTY[st]||DSTY.shop));","const dUV=st=>DATL.cell('d:'+st,'door',DATL.memo['d:'+st]?null:FRO.leaf[st]||drawDoor(DSTY[st]||DSTY.shop));"))
E.append(("evergreen:[{kind:'double',style:'pine',w:3.2}]","evergreen:[{kind:'double',style:'hearth',w:3.2}]"))
E.append(("library:[{kind:'double',style:'fogwell',w:3.2","library:[{kind:'double',style:'libglass',w:3.2"))
# 6 the blackboard stands clear of the windows, half a step further out
E.append(("cx=lx+(back?-1:1)*(s.w/2+1.15),cz=lz+1.05;for(const k of [0,1])","FF=V21.front[p.id],cx=lx+(back?-1:1)*(s.w/2+(FF?.95:1.15)),cz=lz+(FF?1.55:1.05);cy=FF?.80:.56,cs=FF?1.12:1;{const q=toWorld(p,cx,cz);V21.circ.push([q.x,q.z,.40,'board'])}for(const k of [0,1])"))
E.append(("n2.position.set(cx,.56,cz+(k?-.2:.2));n2.rotation.set(k?.22:-.22,k?Math.PI:0,0);n2.scale.set(.78,1.12,.05);","n2.position.set(cx,cy,cz+(k?-.2:.2));n2.rotation.set(k?.22:-.22,k?Math.PI:0,0);n2.scale.set(.78*cs,1.12*cs,.05);"))
# 7 the OPEN plank hangs in the glass, smaller
E.append(("else nd.position.set(L0.sg*L0.lw*.5,L0.lh*.66,TH/2+.03);nd.scale.set(.62,.25,.03);","else nd.position.set(L0.sg*L0.lw*.5,L0.lh*(V21.front[p.id]&&s.kind!=='double'?.675:V21.front[p.id]?.70:.66),TH/2+.03);nd.scale.set(.62,.25,.03);"))
# 8 one wreath per door, on the leaf itself (it opens with it); one straight row of lamps under the top edge, where a front asks for it
E.append(("F.forEach(f=>{const q=LW(f,f.dx||0,f.house?2.05:2.75,f.door);K.add(","F.forEach(f=>{if(V21.front[f.id]&&FRO.wreath(f,K,B,pick(cols)))return;const q=LW(f,f.dx||0,f.house?2.05:2.75,f.door);K.add("))
E.append(("function frontString(K,f,cols,dy=0,sp=.8){","function frontString(K,f,cols,dy=0,sp=.8){if(V21.front[f.id]){const V=V21.line[f.id]||{};if(V.none)return;const W=V.w||f.w-.5;holString(K,[LW(f,-W/2,f.y+dy,f.fz),LW(f,W/2,f.y+dy,f.fz)],cols,V.sp||.62,.05);return}"))
# 9 the racks: two hoops at the far end of the front, not before the window
E.append(("x=D.wx+D.nx*1.25+tx*(D.w/2+1.6),z=D.wz+D.nz*1.25+tz*(D.w/2+1.6),ry=","FF=V21.front[p.id]||p.id==='library',to=FF?(FRO.rack[p.id]||p.w/2-1.1):D.w/2+1.6,no=FF?1.9:1.25,x=D.wx+D.nx*no+tx*to,z=D.wz+D.nz*no+tz*to,ry="))
E.append(("    for(const s of [-.45,.45]){box(.06,.62,.06,'#3a4a5a',s,.31,-.3,g,false);","    if(FF){K.at({x,z,ry});for(const s of [-.42,.42])K.tube(FRO.rc[p.id]||'#2F5A4C',[[s,.0,-.34],[s,.56,-.34],[s,.74,-.22],[s,.80,0],[s,.74,.22],[s,.56,.34],[s,.0,.34]],.035,4)}else for(const s of [-.45,.45]){box(.06,.62,.06,'#3a4a5a',s,.31,-.3,g,false);"))
E.append(("box(1.0,.05,.05,'#3a4a5a',0,.12,0,g,false);\n    RACKS.push(","if(!FF)box(1.0,.05,.05,'#3a4a5a',0,.12,0,g,false);\n    RACKS.push("))
# 10 hay on four fronts only, clear of rack and board; the pumpkins stand at the corner of the window
E.append(("const q=LW(f,f.pk,0,f.d/2+.9);kStack(","const FF=V21.front[f.id];const q=LW(f,FF?f.w/2-1.0:f.pk,0,f.d/2+(FF?1.25:.9));if(FF)FRO.col(q[0],q[2],.42,.42);kStack("))
E.append(("if(W.hay){const h=LW(f,-f.pk*1.4,0,f.d/2+1.0);","if(W.hay&&(!FF||['grocery','evergreen','threads'].includes(f.id))){const h=LW(f,FF?f.w/2-2.5:-f.pk*1.4,0,f.d/2+(FF?1.35:1.0));if(FF)FRO.col(h[0],h[2],Math.abs(Math.sin(f.ry))>.5?.3:.55,Math.abs(Math.sin(f.ry))>.5?.55:.3);"))
E.append(("  return{im,add(x,y,z,ry=0,sx=1,sy=sx,sz=sx,col,rx=0,rz=0){if(n>=max)return;","  return{im,n:()=>n,add(x,y,z,ry=0,sx=1,sy=sx,sz=sx,col,rx=0,rz=0){if(n>=max)return;"))
E.append(("    diSync(L.ii);if(d.plank&&P===d.plank.nd.parent)diSync(d.plank.ii);","    if(d.wrO)FRO.wrSync(d);diSync(L.ii);if(d.plank&&P===d.plank.nd.parent)diSync(d.plank.ii);"))
E.append(("DR=dRng('B27S:fronts');DRS.fronts=0;","DR=dRng('B27S:fronts');DRS.fronts=0;if(!boot)FRO.col();"))
# 11 the cinema: the old board on the roof is gone, its picture hangs on the marquee
E.append(("  const mq=document.createElement('canvas');mq.width=512;mq.height=96;const mt=new THREE.CanvasTexture(mq);p.marquee={c:mq,t:mt};\n","  if(V21.front.cinema)return;const mq=document.createElement('canvas');mq.width=512;mq.height=96;const mt=new THREE.CanvasTexture(mq);p.marquee={c:mq,t:mt};\n"))
E.append(("function cinema(p,grp){shop(p,grp);","function cinema(p,grp){if(V21.front.cinema){const c=document.createElement('canvas');c.width=1024;c.height=256;const t=new THREE.CanvasTexture(c);t.anisotropy=TIER.aniso;p.marquee={c,t,m:new THREE.MeshBasicMaterial({map:t}),v21:1};FRO.marq(c.getContext('2d'),1024,256,FRO.film())}shop(p,grp);"))
E.append(("function setMarquee(title){const m=byId.cinema&&byId.cinema.marquee;if(!m)return;const g=m.c.getContext('2d');","function setMarquee(title){const m=byId.cinema&&byId.cinema.marquee;if(!m)return;const g=m.c.getContext('2d');if(m.v21){FRO.marq(g,1024,256,title||FRO.film());m.t.needsUpdate=true;return}"))
# 12 what stood before the phone and the bike shop is part of the new fronts
E.append(("  if(p.id==='phones'){const ex=","  if(p.id==='phones'&&!FR){const ex="))
E.append(("  if(p.id==='bikes'){const ex=","  if(p.id==='bikes'&&!FR){const ex="))
E.append(("function grocery(p,grp){shop(p,grp);const BX=","function grocery(p,grp){shop(p,grp);if(V21.front.grocery)return;const BX="))
# 13 the swags over Lantern Square hang on hooks above the new name bands
E.append(("[[-33,5.8,41.2],[-38.6,4.75,42.35,0]],[[-25,5.8,41],[-20.4,4.75,42.35,0]],[[-25,5.8,41],[-18.15,4.75,37.6,Math.PI/2]],[[-22.5,5.8,25.2],[-18.15,4.75,32.4,Math.PI/2]]]","[[-33,5.8,41.2],[-39.4,6.72,42.35,0]],[[-25,5.8,41],[-20.4,6.72,42.35,0]],[[-25,5.8,41],[-18.15,6.72,38.2,Math.PI/2]],[[-22.5,5.8,25.2],[-18.15,6.72,31.8,Math.PI/2]]]"))
E.append(("  for(const s of [-1,1]){const z=s*.2;for(const sx of [-1,1])box(.12,y1-y0+.12,.1,'#fff6e6',X+sx","  for(const s of V21.front[p.id]?[1]:[-1,1]){const z=s*.2;for(const sx of [-1,1])box(.12,y1-y0+.12,.1,'#fff6e6',X+sx"))
E.append(("  const aw=box(w+.7,.06,1.0,'#e9886b',X,Y(y1+.4),-.6,H);","  if(V21.front[p.id]){bake(H);H.traverse(o=>{if(o.isMesh)o.castShadow=false});return}const aw=box(w+.7,.06,1.0,'#e9886b',X,Y(y1+.4),-.6,H);"))
E.append(("   b13LeanTo(p);artPlane","   V21.front.nursery?FRO.glasshouse(p):b13LeanTo(p);artPlane"))
E.append(("polStrand([a,b],Math.min(.95,Math.hypot(b[0]-a[0],b[2]-a[2])*.06))","polStrand([a,b],Math.min(.40,Math.hypot(b[0]-a[0],b[2]-a[2])*.03))"))
# 14 the station: the little clock house on the ridge gives way to the tower
E.append(("  {const L=p.shell,sm=c=>shellMat(lam(c,{}),L),cu=new THREE.Group();cu.position.set(0,p.h+2.9,0);","  if(!V21.front.station){const L=p.shell,sm=c=>shellMat(lam(c,{}),L),cu=new THREE.Group();cu.position.set(0,p.h+2.9,0);"))
# 15 the library
E.append(("function library(p,grp){","function library(p,grp){if(FRO.library)return FRO.library(p,grp);"))
# 16 each shop throws its own light on the pavement
E.append(("const i=poolAddM(o.matrix,Q[0],0,'px:'+p.id);","const i=poolAddM(o.matrix,FRO.pool[p.id]?FRO.pool[p.id][sx>0?1:0]:Q[0],0,'px:'+p.id);"))
# 17 trivia night does not stand before the café door: the round table moves to the lawn on the café's west side
E.append(("chair(g,-30+Math.sin(a)*1.6,7.4+Math.cos(a)*1.1,a+Math.PI)}cyl(.6,.6,.06,'#EFE3D6',-30,.78,7.4,g,12);cyl(.06,.06,.75,'#3A3A44',-30,.38,7.4,g,6);box(.9,1.1,.06,'#2F3F3A',-27.6,1.1,6.6,g,false);box(.06,1.3,.4,'#6E412E',-27.6,.65,6.8,g,false)","chair(g,-39+Math.sin(a)*1.6,7.4+Math.cos(a)*1.1,a+Math.PI)}cyl(.6,.6,.06,'#EFE3D6',-39,.78,7.4,g,12);cyl(.06,.06,.75,'#3A3A44',-39,.38,7.4,g,6);box(.9,1.1,.06,'#2F3F3A',-41.6,1.1,8.2,g,false);box(.06,1.3,.4,'#6E412E',-41.6,.65,8.4,g,false)"))
E.append(("p:'square',at:[-30,7.6],where:'the Drizzle & Bean patio'","p:'square',at:[-39,7.6],where:'the Drizzle & Bean patio'"))
# 18 the note "back at one" hangs below the hours on the new doors
E.append(("N.nd.position.set(L0.sg*L0.lw*.5,L0.lh*.48,.08)","N.nd.position.set(L0.sg*L0.lw*.5,L0.lh*(V21.front[N.pid]&&d.kind!=='double'?.25:.48),.08)"))
# 19 the doors of the new fronts are never left out: beyond 60 units one looked into a white hole at the end of Main Street
E.append(("if(far){if(d.vis){d.vis=false;for(const L of d.leaves)diShow(L.ii,false);","if(far){const FF=!d.back&&(V21.front[d.pid]||d.pid==='library');if(d.vis!==0&&(d.vis||FF)){d.vis=0;for(const L of d.leaves)diShow(L.ii,!!FF);"))
E.append(("d.ang=d.tgt;d.vel=0;d.top=topT;d.topV=0;continue}","d.ang=d.tgt;d.vel=0;d.top=topT;d.topV=0;if(FF&&Math.abs(d.ang-d.posed)>.0005)doorPose(d);continue}"))
# 20 every door piece has a colour of its own from the start (white), so that the blackboards can stand in their shop's light after dark (block B); no second program
E.append(("im.count=0;im.name='doors';scene.add(im);","im.count=0;im.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(N*3).fill(1),3);im.name='doors';scene.add(im);"))
# 21 the town's coloured parts lie in cells of 18 units, no longer 36 (the lit panes in cells of 36 instead of one for all): what is not in the picture is left out, and a house can hide a whole cell (block B, SEE)
E.append(("const gd=key==='gd'||key==='gdl',cs=gd?cell/2:cell,k=key==='sign'||key==='win'||key==='sgn'||key==='glas'?key+'|0'","const gd=key==='gd'||key==='gdl',cs=gd||key==='vc'?cell/2:cell,k=key==='sign'||key==='sgn'||key==='glas'?key+'|0'"))
# 22 the heron of the square: with smaller cells there may be no mesh of the town around him to join; then he stands by himself
E.append(("const c=w1Chunk(m.userData.batch,-30,3,33);if(c){w1Append(c,m.geometry);n++}m.geometry.dispose()}","const c=w1Chunk(m.userData.batch,-30,3,33);if(!c){worldAdd(m);PBMESH.push(m);n++;continue}w1Append(c,m.geometry);n++;m.geometry.dispose()}"))
