p='1-light.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("cfg:{day:1.75,gold:1.8,grey:.85,night:.62,amb:.86,ambN:.45,lamp:.85}}","cfg:{day:1.75,gold:1.8,grey:.85,night:.95,dusk:.55,amb:.86,ambN:.30,lamp:.50,map:1.45,who:[1.42,1.30,1.16]}}")
i=s.index(" // three lamps of the room that really light walls");j=s.index(" // the walls of the room do not stand in the light's way")
s=s[:i]+r''' // AFTER DARK every lamp of the room paints its own pool into one small picture of the floor plan (R.mc), and the shader that reads the street lamps outside reads this one inside: bright and dark places instead of one brown. No draw, no program.
 // Three moving lights go on top: what flickers (fire) and what hangs high and lights the walls (strings of bulbs)
 const LP=[],ML=R.ML=[],MN=256,mc=R.mc=(()=>{const c=document.createElement('canvas');c.width=c.height=MN;return c})(),mg=mc.getContext('2d',{alpha:false}),mt=R.mt=new THREE.CanvasTexture(mc);mt.flipY=false;mt.generateMipmaps=false;mt.minFilter=mt.magFilter=THREE.LinearFilter;
 const PRF=[[0,1],[.12,.87],[.25,.62],[.4,.37],[.55,.19],[.7,.08],[.85,.02],[1,0]],TO0=U.tlO.value.clone(),TK0=U.tlK.value.clone();
 const toLoc=(p,x,z)=>{const c=Math.cos(p.ry||0),s=Math.sin(p.ry||0),dx=x-p.x,dz=z-p.z;return{x:dx*c-dz*s,z:dx*s+dz*c}};
 // one lamp: place in the room, height, how far, how strong, colour; f = it burns, a power cut leaves it; o = also when the shop is closed
 const lampAt=(p,x,y,z,r,i,c,o)=>{const w=toWorld(p,x,z);ML.push(Object.assign({x,y,z,wx:w.x,wz:w.z,r,i,c:new THREE.Color(c)},o||{}))};
 R.lamps=p=>{LP.length=0;ML.length=0;const sp=R.SP[p.id]||{},H=HEARTHBY[p.id];
  if(sp.ml)for(const [x,y,z,r,i,c,o] of sp.ml)lampAt(p,x,y,z,r,i,c,o&&o.h?Object.assign({},o,{h:H}):o);
  else{for(const l of LIGHTSPOTS)if(l.pid===p.id&&l.kind!=='fire'&&l.kind!=='hearth'){const k=l.kind;if(ML.some(q=>Math.hypot(q.x-l.lx,q.z-l.lz)<1.1))continue;lampAt(p,l.lx,l.ly,l.lz,k==='pendant'?6.2:k==='mushroom'||k==='cauldron'?3.2:4.6,k==='pendant'?.74:.55,l.color||'#FFCF80')}
   if(H){const w=toLoc(p,H.x,H.z);lampAt(p,w.x+(p.id==='neighbor'?.8:0),1,w.z,6.5,.95,'#FF9A48',{f:1,h:H})}}
  // lamps he bought and put up himself
  try{const N=p.id==='home'?nestItems():[],L=p.id==='home'?N.filter(e=>!e.pre&&e.placed).map(e=>[e.code,e.lx,e.lz]).concat(N.some(e=>e.tok==='w:flp')?(q=>[['flp',q[3],q[4]]])(inWend(1)):[]):p.id==='cabin'?cabItems('great').map(e=>[e.code,e.lx,e.lz]):[];for(const [c,x,z] of L){const it=catItem(c);if(it&&it.cat==='lite'&&isFinite(x)&&isFinite(z))lampAt(p,x,c==='flp'?1.7:1.3,z,c==='sgl'?4.4:c==='cnd'?3:5,c==='sgl'?.4:.72,c==='mnl'?'#FFF0D0':'#FFC67E',{o:1,own:1})}}catch(e){}
  const K=p.keeperAt,best=ML.filter(l=>!l.f).sort((a,b)=>(K?Math.hypot(a.x-K[0],a.z-K[1])-Math.hypot(b.x-K[0],b.z-K[1]):a.z-b.z))[0];if(best)best.last=1;
  for(const l of ML)if(l.f&&LP.length<1)LP.push(Object.assign({w:.26,q:1.15},l));const own=sp.lp;if(own)for(const [x,y,z,c,w0,q] of own){if(LP.length>2)break;const w=toWorld(p,x,z);LP.push({x,y,z,wx:w.x,wz:w.z,c:new THREE.Color(c),w:w0,q})}
  else for(const l of ML.filter(l=>!l.f&&l.y>3).sort((a,b)=>a.z-b.z)){if(LP.length>2)break;if(LP.some(q=>Math.hypot(q.x-l.x,q.z-l.z)<2.4))continue;LP.push(Object.assign({w:.34,q:.8},l,{y:l.y+.6}))}R.ms='';R.up=-1};
 // who is at home decides how many lamps burn: an open shop all of them, a closed one the lamp over the counter, a house where everybody is out or asleep only the small ones
 R.lit=p=>{const h=hourAt(Date.now());if(p.id==='cabin')return 1;if(p.hours)return isOpen(p,h)?1:0;if(p.id==='fogwell'||p.id==='townhall')return .8;const o=occOf(p.id);return o.ids.length&&lightsAwake(p.id,h,o)?1:.35};
 R.paint=p=>{const po=R.po,to=R.lit(p);R.up=R.up<0||Math.abs(R.up-to)<.03?to:R.up+(to-R.up)*.34;let sg='';for(const l of ML){l.k=l.f?(l.h&&!l.h.lit?0:1):Math.max(R.up,l.o?.9:0,l.last?.62:0)*po;sg+=(l.k*20|0)+','}for(const l of LP)l.k=l.f?(l.h&&!l.h.lit?0:1):po*Math.max(R.up,l.last?.5:l.o?.9:.10);if(sg===R.ms)return;R.ms=sg;
  const hf=Math.max(p.w,p.d)/2+2.5,q=MN/(2*hf),g=mg,home=p.id==='home';R.mo=[p.x-hf,p.z-hf,1/(2*hf)];g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,MN,MN);g.globalCompositeOperation='lighter';
  for(const l of ML){if(l.k<.02)continue;const x=(l.wx-R.mo[0])*q,z=(l.wz-R.mo[1])*q,r=l.r*q,G=g.createRadialGradient(x,z,0,x,z,r);for(const [t,v] of PRF){const k=255*l.k*l.i*v;G.addColorStop(t,`rgb(${Math.min(255,l.c.r*k)|0},${Math.min(255,l.c.g*k)|0},${Math.min(255,l.c.b*k)|0})`)}g.fillStyle=G;
   if(home&&p.rooms){/* the inner walls keep the light of a room in that room; the front third is open */g.save();g.beginPath();const c=Math.cos(p.ry||0),s=Math.sin(p.ry||0),R4=(x0,z0,x1,z1)=>{[[x0,z0],[x1,z0],[x1,z1],[x0,z1]].forEach(([a,b],i)=>{const X=(p.x+a*c+b*s-R.mo[0])*q,Z=(p.z-a*s+b*c-R.mo[1])*q;i?g.lineTo(X,Z):g.moveTo(X,Z)});g.closePath()};for(const k in p.rooms){const v=p.rooms[k];if(l.x>=v[0]&&l.x<=v[2]&&l.z>=v[1]&&l.z<=v[3]&&k!=='hall')R4(v[0]-.2,v[1]-1,v[2]+.2,v[3]+.02)}R4(-p.w,1,p.w,p.d);g.clip();g.fillRect(x-r,z-r,2*r,2*r);g.restore()}else g.fillRect(x-r,z-r,2*r,2*r)}
  mt.needsUpdate=true};
 R.back=()=>{U.tlT.value=LUM.tex||U.tlT.value;U.tlO.value.copy(TO0);U.tlK.value.y=TK0.y;U.tlK.value.z=TK0.z;U.tlE.value.set(1,1,1);for(const q of RM3.patches)q[1].visible=true};
'''+s[j:]
one("U.tlK.value.x=Math.min(U.tlK.value.x,U.tlK.value.x)}return}","R.back()}return}")
one("d.z=(Math.random()-.5)*S.D*.8}R.tk=0}","d.z=(Math.random()-.5)*S.D*.8}R.tk=0;R.pt=0;for(const q of RM3.patches)q[1].visible=false;R.halos(p)}")
one("let str=lerp(lerp(F.day,F.gold,go),F.grey*(wk==='snow'?1.15:1),ov);str=lerp(str,F.night*(S.s==='b'?.62:1),na)+sw*.75;","const bh=R.bh=na*cl(1-(h-SUN.set-.6)/1.9,0,1);/* the blue hour: the first two hours of the evening are bluer and lighter than the night */let str=lerp(lerp(F.day,F.gold,go),F.grey*(wk==='snow'?1.15:1),ov);str=lerp(str,F.night*(1+F.dusk*bh)*(S.s==='b'?.8:1),na)+sw*.75;")
one("U.tlF.value.set(C.r,C.g,C.b,str);if(LP.length)U.tlK.value.x=Math.max(U.tlK.value.x,.0045);","U.tlF.value.set(C.r,C.g,C.b,str);\n  // the lamps\n  if(now>(R.pt||0)){R.pt=now+220;R.paint(p)}{const e=cl(Math.max((na-.08)/.62,.42*ov*(1-na)),0,1),fy=IN.fy||0,ph=Math.min(p.h||5.4,9);U.tlT.value=mt;U.tlO.value.set(R.mo[0],R.mo[1],R.mo[2],R.mo[2]);U.tlK.value.x=Math.max(.0045,F.map*e);U.tlK.value.y=fy+1.7;U.tlK.value.z=fy+ph*.98;const W=F.who;U.tlE.value.set(1+(W[0]-1)*na,1+(W[1]-1)*na,1+(W[2]-1)*na);R.e=e}")
one("hemi.intensity*=S.k?lerp(lerp(F.amb,.9,ov),F.ambN,na):1;","hemi.intensity*=S.k?lerp(lerp(F.amb,.9,ov),F.ambN*(1+.30*R.bh),na):1;if(S.k&&na>.02){hemi.color.lerp(LC.set('#8FA2F2'),.78*na);hemi.groundColor.lerp(LC.set('#4A3F72'),.70*na)}")
one("k=R.cfg.lamp*(.25+.75*na),po=wdX.po==null?1:wdX.po,/* a power cut leaves only the fire */M=","k=R.cfg.lamp*(.25+.75*na),M=")
one("U.tlK.value.x=Math.max(U.tlK.value.x,.0045);for(let i=0;i<3;i++)","for(let i=0;i<3;i++)")
one(".multiplyScalar(k*fl*(l.q||1)*(l.h?1:po))}",".multiplyScalar(k*fl*(l.q||1)*(l.k==null?1:l.k))}")
one("const NB=5,ND=44,","const NB=5,ND=44,NH=72,")
one("NB+ND);im.material.opacity=1","NB+ND+NH);im.material.opacity=1")
one("for(let i=0;i<NB+ND;i++)im.setColorAt(i,C.setRGB(0,0,0));","for(let i=0;i<NB+ND+NH;i++)im.setColorAt(i,C.setRGB(0,0,0));")
one("  im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true};",'''  // a soft halo round every small bulb of a string, round a lamp shade, a candle, the tent
  const hk=cl(R.e*1.1,0,1);for(let i=0;i<NH;i++){const q=R.H[i];if(!q||hk<.02){M4.makeScale(0,0,0);im.setMatrixAt(n++,M4);continue}wd(q[0],q[1],q[2],pv);v1.subVectors(cam,pv).normalize();pv.addScaledVector(v1,.12);const z=q[3];M4.makeBasis(v1.copy(v3).multiplyScalar(z),wk1.copy(v2).multiplyScalar(z),wk2.crossVectors(v3,v2));M4.setPosition(pv);im.setMatrixAt(n,M4);const tw=q[6]?1+.16*Math.sin(T*(1.1+(i%5)*.23)+i*1.7):1;im.setColorAt(n++,LC.copy(q[4]).multiplyScalar(q[5]*hk*tw*(q[7]?1:R.po)))}
  im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true};
 const wk1=new THREE.Vector3(),wk2=new THREE.Vector3();R.H=[];R.po=1;
 // [x,y,z,size,colour,strength,twinkle,burns without power], in the room's own coordinates (kept in the frame of its window wall)
 R.halos=p=>{R.H=[];const S=R.sp,L=(R.SP[p.id]||{}).hl||[],a=S.ry-p.ry,c=Math.cos(a),s=Math.sin(a);for(const [x,y,z,r,co,k,t,f] of L.slice(0,NH))R.H.push([x*c-z*s,y,x*s+z*c,r,new THREE.Color(co),k,t,f])};''')
one("R.k+=(1-R.k)*Math.min(1,dt*3+.02);","R.k+=(1-R.k)*Math.min(1,dt*3+.02);R.po=wdX.po==null?1:wdX.po;")
open(p,'w',encoding='utf8').write(s)
g=open('light.glsl',encoding='utf8').read()
a="#if NUM_DIR_LIGHTS > 0\nif(tlF.w>.003)";assert g.count(a)==1
g=g.replace(a,"#if NUM_DIR_LIGHTS > 0\n${m.userData.wk||m.userData.ppl||m.userData.ghost||m.userData.rim?'reflectedLight.directDiffuse*=tlE;reflectedLight.indirectDiffuse*=tlE;':''}\nif(tlF.w>.003)");open('light.glsl','w',encoding='utf8').write(g)
e=open('edits.py',encoding='utf8').read()
for a,b in [("tlF:{value:new THREE.Vector4(1,1,1,0)}},\")","tlF:{value:new THREE.Vector4(1,1,1,0)},tlE:{value:new THREE.Vector3(1,1,1)}},\")"),("| colour, strength\\n","| colour, strength | after dark: people in a room keep their faces\\n"),("uniform vec4 tlF;varying vec3 vTl;","uniform vec4 tlF;uniform vec3 tlE;varying vec3 vTl;")]:
    assert e.count(a)==1,a;e=e.replace(a,b)
open('edits.py','w',encoding='utf8').write(e)
