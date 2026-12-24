def ed(a,b):E.append((a,b))
# ---- layoutRoom: rug, mat, staff door, lamps
ed("""  if(L.rug){const [x,z,w,d,c0]=L.rug,c=inKnee(c0,.62),g=new THREE.Group();box(w,.025,d,c,x,.312,z,g,false);box(w-.4,.027,d-.4,L.rug[5]||'#fff6e6',x,.314,z,g,false).scale.y=.5;R.add(flat(g))}
  {const g=new THREE.Group();box(dr.w+.4,.03,.9,'#5a4a3a',dr.x,.315,zf-.5,g,false);box(dr.w,.032,.6,'#8a6a4a',dr.x,.317,zf-.5,g,false);R.add(flat(g))}
""","""  inRug(p,R,L);inMat(p,R,dr,zf);// v21: drawn rugs and coir mats (block V21 INSIDE A)
""")
ed("""g=new THREE.Group();if(!own){box(1.8,3,.06,'#6a5040',sx,1.8,zb+.03,g,false);box(.08,.08,.08,'#e9b949',sx+.65,1.75,zb+.1,g,false)}
    artPlane(p,1.3,.5,artTxt('#2a2a33','#f2c14e',['STAFF ONLY'],22),sx,3.65,zb+.02,0,g);R.add(g);sp.t2""","""g=0;inStaff(p,R,sx,zb,own);sp.t2""")
ed("""  (L.pend||[]).forEach(([x,z])=>{const g=new THREE.Group(),top=p.h-.05,c=L.pendC""","""  if(!RS[p.id])(L.pend||[]).forEach(([x,z])=>{const g=new THREE.Group(),top=p.h-.05,c=L.pendC""")
# ---- rooms: floors and walls
ed("rmWalls(p,'dado','#BE9A7C');rmFloor(p,R,'honey',6,'#EBDAC4');","rmWalls(p,'dado','#A7B092');rmFloor(p,R,'honey',4.2,'#B0917C');")
ed("rmFloor(p,R,'honey',6,'#B39C88');/* v20 IN: was near-black chocolate boards */","rmFloor(p,R,'honey',4.2,'#B8A592');")
ed("rmWalls(p,'dado','#B3957C');rmFloor(p,R,'honey',6,'#D6C0A8');","rmWalls(p,'dado','#6F8770');rmFloor(p,R,'honey',4.2,'#B9A898');")
ed("rmFloor(Object.assign(Object.create(p),{w:p.w-.6,d:p.d-.6}),R,'honey',6,'#CDB8A2');","rmWalls(p,'dado','#8C979C');rmFloor(p,R,'honey',4.2,'#D9C8B2');rmFloor(Object.assign(Object.create(p),{w:p.w-.6,d:p.d-.6}),R,'honey',4.2,'#D9C8B2');")
ed("rmWalls(p,'bead','#C79F94');","rmWalls(p,'bead','#D2B8AE');rmFloor(p,R,'honey',4.2,'#C4AC98');")
ed("rmWalls(p,'dado','#CDA68C');","rmWalls(p,'dado','#CFC0A6');rmFloor(p,R,'sagecheck',2.8);")
ed("rmWalls(p,'bead','#DCC6A6');rmFloor(p,R,'honey');","rmWalls(p,'bead','#CFC4A6');rmFloor(p,R,'honey',4.2,'#C6B8A0');")
ed("rmFloor(p,R,'honey',6,'#DCCFBC')","rmFloor(p,R,'honey',4.2,'#CDBFAA')")
ed("rmFloor(p,R,'honey',6,'#EEE3D3')","rmFloor(p,R,'honey',4.2,'#C9B8A6')")
ed("rmFloor(p,R,'honey',0,'#FFF1E6')","rmFloor(p,R,'honey',4.2,'#DCD0BE')")
ed("rmWalls(p,'bead','#BCA894');rmDropPend(p,R);","rmWalls(p,'bead','#BDB4A4');rmFloor(p,R,'honey',4.2,'#C9BCA8');")
ed("rmFloor(p,R,'honey',6,'#EADCC8');","rmFloor(p,R,'honey',4.2,'#BFA68C');")
ed("rmWalls(p,'dado','#4E3450');rsCrown","rmWalls(p,'dado','#4E3450');rmFloor(p,R,'honey',4.2,'#7C6C88');rsCrown")
# ---- the hall has its own row in block A
import re as _re
_i=s.index(" market:{floor:['tile','#d8cfc0','#b8ad9a']");_j=s.index("\n library:{rug:",_i)
ed(s[_i:_j+1],"")
ed("g=lyPut(p,R,'counter',c.x,c.z,ry,c.w,.9,{col:c.col,top:c.top});g.userData.counter=1;","g=c.own?{userData:{}}:lyPut(p,R,'counter',c.x,c.z,ry,c.w,.9,{col:c.col,top:c.top});g.userData.counter=1;")
ed("if(nm==='t1')continue;const furn","if(nm==='t1'||id==='market'&&/^(t3|t4|partner|honeyk|donutk)$/.test(nm))continue;const furn")
# ---- the catalog: rows 151 on for the market, and room for 240 things in the two lists of what was seen and owned (30 bytes, still 40 letters)
ed("""natural:9a6a3a|plant`;
const CATFLV=`""","""natural:9a6a3a|plant
slm|151|King Salmon in Paper|food|food|24|fh|fish salmon seafood gift|.64x.2|k=5;h=.19|market||brown paper:c9a77a/e8dcc4,news paper:d9d4c6/b9b2a2|nautical
crb|152|Grumpy Crab|food|food|18|fh|crab seafood|.42x.34|k=6;h=.15|market||red:d9603a/f0c8a0,blue-grey:7a8a9a/e8dcc8|nautical
oys|153|Oysters on Ice|food|food|16|fh|oysters seafood|.36x.36|k=7;h=.12|market||grey:9a948a,pearl:b8b0b8|nautical
smk|154|Smoked Fish in a Jar|food|food|12|fh|fish smoked snack|.15x.15|k=8;h=.2|market||copper:c97a4a,gold:d9a24a|nautical
bq1|155|Tulips in Paper|plnt|food|12|cb|flowers bouquet gift|.32x.32|k=9;f=0;h=.42|market||red and gold:d8503f/f0b63e,plum and pink:8e5aa0/f0c8d8|plant
bq2|156|Dahlias in Paper|plnt|food|14|cb|flowers bouquet gift|.32x.32|k=9;f=1;h=.42|market||rose:c8608a/e8a0b0,sunset:e0803a/d8503f|plant
bq3|157|Lavender in Paper|plnt|food|11|cb|flowers lavender bouquet gift|.32x.32|k=9;f=2;h=.46|market||lavender:8e7ab8/b09ad0,white:e8e0f0/c8b8e0|plant
hny|158|Sage Honey|food|food|10|cb hv|honey bees sweet|.16x.16|k=10;h=.2|market||amber:e8a028/f4e0b0,dark:b8701e/e0c088|cozy
ppj|159|Pepper Jelly|food|food|9|hv|jam pepper spicy|.15x.15|k=11;h=.19|market||red:c8382e,green:7a9a3a|cozy
dnt|160|Bag of Donuts|food|food|8|ch|donuts sweets bakery|.26x.18|k=12;h=.26|market||brown paper:c9a06a/a8804a,pink stripe:f0c8d0/d98a98|cozy
pfk|161|Paper Fish|toy|food|20|fh|fish paper kite|.6x.18|k=13;h=.42|market||red:d9684e/f3d9b6,teal:4e8a92/dde6d2,gold:e0a640/fbebc4|nautical
fpn|162|Fish Catcher's Pin|toy|food|30|fh|fish pin medal keep|.2x.12|k=14;h=.2|reward||silver:c9d0d8,rose:e8a090|nautical
whl|163|Carved Whale|toy|food|22|fh|whale wood carved|.42x.16|k=15;h=.28|market||cedar:8a5a3a/e8d8c0,black:2a2e38/f0ece4|nautical
prs|164|Bag of Pears|food|food|7|hv|fruit pears produce|.28x.24|k=16;h=.26|market||green:c9cc58/c9a77a,gold:dcb84a/c9a77a|cozy`;
const CATFLV=`""")
ed("""bfd|Black-capped chickadees often hide seeds to eat later.`;""","""bfd|Black-capped chickadees often hide seeds to eat later.
slm|It has flown further than some small planes.
crb|He is not angry. That is just his face.
oys|Shy, salty, and very good at keeping secrets.
smk|Alder smoke, sea salt, patience.
bq1|They keep growing in the vase, as if nobody told them.
bq2|Every petal folded by hand. By the dahlia.
bq3|Puts whole rooms to sleep.
hny|A bee makes a twelfth of a teaspoon in her life. Say thank you.
ppj|Sweet first. Then a small surprise.
dnt|The bag is warm. Do not count on it lasting.
pfk|Hangs from a beam and swims whenever a door opens.
fpn|For hands that were ready.
whl|Carved from one piece of cedar during one long rain.
prs|Ripe on Thursday, around four.`;""")
ed("const b=new Uint8Array(19);CATBC[k]={s,b};try{const r=atob(s);for(let i=0;i<Math.min(19,r.length);i++)","const b=new Uint8Array(30);CATBC[k]={s,b};try{const r=atob(s);for(let i=0;i<Math.min(30,r.length);i++)")
ed("function catBitSet(k,n){if(!(n>0&&n<=152))","function catBitSet(k,n){if(!(n>0&&n<=240))")
ed(" food(P,q,it){const k=q.k|0;\n"," food(P,q,it){const k=q.k|0;if(k>4){inFood(P,k,q,it);return}\n")
# ---- the pictures on a room's own sheet: twice as fine where there are words to read (16 bit, so it costs no more than before... twice)
ed("const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d'),tex=new THREE.CanvasTexture(c),mat=new ToonM({map:tex});let n=0;","const c=document.createElement('canvas'),k=INART[p.id]||1;c.width=512*k;c.height=256*k;const g=c.getContext('2d'),tex=new THREE.CanvasTexture(c),mat=new ToonM({map:tex});if(k>1)tex.type=THREE.UnsignedShort5551Type;let n=0;")
ed("g.save();g.translate(x,y);g.beginPath();g.rect(0,0,128,128);g.clip();draw(g,128,128);g.restore();tex.needsUpdate=true;return[(x+1)/512","g.save();g.scale(k,k);g.translate(x,y);g.beginPath();g.rect(0,0,128,128);g.clip();draw(g,128,128);g.restore();tex.needsUpdate=true;return[(x+1)/512")
# ---- cafe
_i=s.index("  fn(p,g,L){const z0=-p.d/2+.3,f=new THREE.Group();g.add(f);f.userData.kind='bar';");_j=s.index("\n records:{floor:",_i)
ed(s[_i:_j],"""  fn(p,g,L){inCafe(p,g);const z0=-p.d/2+.3;artPlane(p,3.3,1.5,artFit(2.2,(c,W,H)=>{inMenu('Drizzle & Bean',[['drip, slowly',3],['latte',4],['mocha (he helped)',5],['cocoa, extra cloud',3]],{px:8.6,ty:10,y0:18})(c,W,H)}),.6,4.25,z0+.02,0,g)}},""")
ed("rug:[0,.5,3.2,2.2,'#6E3528','#C48C80'],counter:{x:1.6","rug:[0,.7,2.9,2.0,'#6E3528','#C48C80'],counter:{x:1.6")
ed("seats:[[-2.6,-1.78,0],[-2.6,-.02,Math.PI],[3.85,-1.43,0],[3.85,.33,Math.PI],[3.85,1.57,0],[3.85,3.33,Math.PI]]","seats:[[-1.95,-1.72,0],[-1.95,-.08,Math.PI],[2.45,-1.37,0],[2.45,.27,Math.PI],[2.45,1.63,0],[2.45,3.27,Math.PI]]")
ed("rsPut(R,'bakeryCase',-.95,.3,-3.45,0);","inCase(p,-1.0,-3.5);")
ed("for(const [x,z,cups] of [[-2.6,-.9],[3.85,-.55],[3.85,2.45],[-2.75,2.3]]){rsPut(R,'bistro',x,.3,z,0,{cup:true});fxCone(R,A,p,x,z,3.5,top)}","[[-1.95,-.9],[2.45,-.55],[2.45,2.45],[-2.1,2.3]].forEach(([x,z],i)=>{inBistro(p,x,z,i);fxCone(R,A,p,x,z,3.5,top)});")
ed("for(const [x,z,ry] of [[-2.6,-1.78,.35],[-2.6,-.02,Math.PI-.3],[3.85,-1.43,-.3],[3.85,.33,Math.PI+.35],[3.85,1.57,.3],[3.85,3.33,Math.PI-.25],[-2.75,1.42,-.3],[-2.75,3.18,Math.PI+.3]])rsPut(R,'windsor',x,.3,z,ry);","for(const [x,z,ry] of [[-1.95,-1.72,.35],[-1.95,-.08,Math.PI-.3],[2.45,-1.37,-.3],[2.45,.27,Math.PI+.35],[2.45,1.63,.3],[2.45,3.27,Math.PI-.25],[-2.1,1.48,-.3],[-2.1,3.12,Math.PI+.3]])R.add(K.room(()=>K.chair(x,z,{y:.3,ry,c:'#A9764A'}),{solid:0}));")
ed("const V2CH={cafe:[[-2.6,-1.78,.35,.64],[-2.6,-.02,2.84,.64],[3.85,-1.43,-.3,.64],[3.85,.33,3.49,.64],[3.85,1.57,.3,.64],[3.85,3.33,2.89,.64],[-2.75,1.42,-.3,.64],[-2.75,3.18,3.44,.64],","const V2CH={cafe:[[-1.95,-1.72,.35,.46],[-1.95,-.08,2.84,.46],[2.45,-1.37,-.3,.46],[2.45,.27,3.49,.46],[2.45,1.63,.3,.46],[2.45,3.27,2.89,.46],[-2.1,1.48,-.3,.46],[-2.1,3.12,3.44,.46],")
ed("rsPut(R,'chalk',-1.15,.3,-1.95,.5);","rsPut(R,'chalk',-1.35,.3,-2.35,.5);")
# ---- bakery
_i=s.index("  fn(p,g){const zb=-p.d/2+.3,c=new THREE.Group();g.add(c);c.userData.kind='case';");_j=s.index("   b13Hatch(p,0)}},",_i)
ed(s[_i:_j],"""  fn(p,g){const zb=-p.d/2+.3;inBake(p,g);
   artPlane(p,2.4,1.2,artFit(2,inMenu('Puddle & Crumb',[['marionberry pie',4],['sourdough',3],['cardamom buns',2],['yesterday, half price',1]],{px:8,ty:11,y0:19,bg:'#3A2A22'})),-.6,4.25,zb+.02,0,g);
   artPlane(p,1.6,.45,artFit(1.6/.45,artLines('#A85A44','#fff6e6',[['takeaway  >',17]])),0,3.45,zb+.02,0,g);
""")
ed("rug:[.3,.4,2.4,1.8,'#e9886b','#fff6e6'],counter:{x:-.6,z:-2.0,w:3.6,side:'back',col:'#c9875a',top:'#fff6e6'}","rug:[-.1,.75,2.3,1.6,'#e9886b','#fff6e6'],counter:{x:-.6,z:-2.0,w:3.6,side:'back',col:'#A8674A',top:'#D8CBB8'}")
ed("islands:[['table',2.75,-.5,.9,.9,{h:1.05,col:'#5a3a2a'}],['table',2.75,1.4,.9,.9,{h:1.05,col:'#5a3a2a'}]],pend:[[2.75,.45]],pendC:'#ffd9a0',","islands:[],pend:[[2.55,.45]],pendC:'#ffd9a0',")
ed("seats:[[1.85,-.5,Math.PI/2],[1.85,1.4,Math.PI/2]],browse:[[-2.4,-.4],[-2.4,1.5],[.9,-.5]],spots:{main:[0,1.8],case:[-.6,-.7],table:[1.85,.45],shelf:[-2.4,.6]}","seats:[[2.2,-1.05,0],[2.2,1.95,Math.PI]],browse:[[-2.4,-.4],[-2.4,1.5],[.9,-.5]],spots:{main:[0,1.8],case:[-.6,-.7],table:[1.25,.45],shelf:[-2.4,.6]}")
ed("rsWainscot(R,p,['back','left','right']);fxFrilly(R,A,p,-.6,-1.6,3.5,top)}};","rsWainscot(R,p,['back','left','right']);fxFrilly(R,A,p,-.6,-1.6,3.5,top);[[2.2,-.25],[2.2,1.15]].forEach(([x,z],i)=>inBistro(p,x,z,i+1));for(const [x,z,ry] of [[2.2,-1.05,.2],[2.2,1.95,Math.PI-.25],[2.95,-.25,-Math.PI/2],[2.95,1.15,-Math.PI/2]])R.add(K.room(()=>K.chair(x,z,{y:.3,ry,c:'#7A5236'}),{solid:0}));rsLight(A,p,'oven',p.oven[0],1.3,p.oven[2],'#FF9A48',[1.5,.4],[p.oven[0]+.1,p.oven[2]+.5,1.5,.9])}};")
# ---- grocery
ed("rug:[0,.6,3,9,'#3f8f6a','#e7f2ea'],counter:{x:4.3,z:1.9","rug:null,counter:{x:4.3,z:1.9")
ed("wall:[['fridge','back',-10.4,3.4,{}],['shelf','right',-4.2,3.4","wall:[['shelf','right',-4.2,3.4")
ed("['produce',-6.3,3.1,5,1.1,{}]],\n  pend:[[0,-2],[0,2],[-5.3,-1.3],[7.6,-1.3]],","['produce',-7.3,3.2,3.9,1.1,{}]],\n  pend:[],")
ed("spots:{main:[0,4.2],aisle:[-5.3,-.6],aisle2:[1.2,-.6]","spots:{main:[0,4.2],aisle:[-5.3,-.6],aisle2:[.1,-.2]")
ed("artPlane(p,.9,.5,artTxt('#3f8f6a','#fffaf2',['PAY','HERE'],22),4.26,2.35,3.1,-Math.PI/2,r);\n   artPlane(p,4,1.2,artTxt('#3f8f6a','#fffaf2',['FRESH · COLD'],20),-3.5,4.3,-p.d/2+.32,0,g)","artPlane(p,.9,.5,artFit(1.8,artLines('#3F6B52','#fffaf2',[['PAY HERE',17]])),4.26,2.35,3.1,-Math.PI/2,r);\n   artPlane(p,4.2,.95,artFit(4.42,artLines('#3F6B52','#F6ECD2',[['Fresh & Cold',17]])),-2.55,4.0,-p.d/2+.34,0,g)")
ed("{let fm=null;R.traverse(o=>{if(o.isMesh&&o.material===B12M.fridge){if(!fm){fm=B12M.fridge.clone();fm.color.set('#C8DCE6');fm.emissiveIntensity=.1}o.material=fm}})}rmWalls(","rmWalls(")
ed("  {const g=rsGrp(R,'crates');rmCrate(g,-.55,.3,-3.0,.06,RMFRUIT.slice(0,3),r);rmCrate(g,.5,.3,-3.05,-.08,RMFRUIT.slice(2),r);rmCrate(g,0,.72,-3.15,.03,['#C2412C','#D0683A'],r);box(2.3,.08,.9,INT.walnut,0,.31,-3.05,g,false)}\n  rsPut(R,'chalk',1.75,.3,-2.6,-.4);","  inGroc(p,R);rsPut(R,'chalk',1.35,.3,-3.6,-.3);")
ed("for(const u of [-8.2,-.6,2.2])rsFrame(R,p,'back',u,4.2,1.2,.85,rmArt(r));rsFrame(R,p,'right',-1.0","for(const u of [-8.6,2.6])rsFrame(R,p,'back',u,4.2,1.2,.85,rmArt(r));rsFrame(R,p,'right',-1.0")
# ---- small things per room
ed("artPlane(p,1.3,1.6,artPoster(['#c94f4f','#2f4f6f','#e9b949','#3f8f8a'][i],'#222'),-3.6+i*2.4","artPlane(p,1.3,1.6,inPoster(i,1.3/1.6),-3.6+i*2.4")
ed("artPlane(p,1.4,1.4,artPoster(['#9fd3c7','#f29fb5'][i],'#fffaf2')","artPlane(p,1.4,1.4,inPoster(4+i,1)")
ed("artPlane(p,1.3,1.9,artPoster(['#2f4f6f','#e9b949','#3f8f8a'][i],'#7a2f45')","artPlane(p,1.3,1.9,inPoster(6+i,1.3/1.9)")
ed("rug:[0,.5,2.0,7.0,'#c94f4f','#e9b949'],counter:{x:-4.6","rug:null,counter:{x:-4.6")
ed("[[-2.4,.07,.08],[-.6,-.05,-.06],[1.3,.09,.04],[3.0,-.04,.1]].forEach","[[-3.0,.05,.03]].forEach")
ed(";box(.26,.26,p.d-.7,'#2a2238',.4,p.h-.5,0,r,false).rotation.x=.05}","}")
ed("box(.8,.9,.8,'#2a2a33',8.1,.75,1.4,v);box(.06,.36,.46,B13M.fire,7.68,.72,1.4,v,false);","box(.84,.2,.84,'#2a2a33',8.1,.40,1.4,v);box(.84,.18,.84,'#2a2a33',8.1,1.11,1.4,v);for(const s of [-1,1])box(.84,.56,.13,'#2a2a33',8.1,.76,1.4+s*.355,v);box(.1,.56,.84,'#1c1a1e',8.46,.76,1.4,v);for(let k=0;k<5;k++)box(.03,.5,.03,'#3a3a44',7.69,.76,1.16+k*.12,v,false);box(.05,.05,.62,'#8a6a3a',7.68,1.0,1.4,v,false);")
ed("lx:7.7,ly:.8,lz:1.4,color:'#ff9a40',kind:'hearth'","lx:8.12,ly:.96,lz:1.4,color:'#ff9a40',kind:'hearth'")
# ---- bikes: an open wicker basket, a name and a price on every card
ed("const wk=lam('#c9955a');box(.46,.3,.36,wk,0,0,0,bk);box(.4,.04,.3,lam('#7a5232'),0,.14,0,bk,false);box(.5,.05,.4,lam('#a8743a'),0,.15,0,bk,false)}","const wk=['#C49358','#B07F46'];box(.42,.03,.32,'#8A6238',0,-.13,0,bk,false);for(let y=0;y<4;y++)for(const s of [-1,1]){box(.46,.045,.02,wk[y&1],0,-.09+y*.066,s*.17,bk,false);box(.02,.045,.34,wk[(y+1)&1],s*.22,-.09+y*.066,0,bk,false)}for(const s of [-1,1]){box(.5,.035,.045,'#A8743A',0,.155,s*.175,bk,false);box(.045,.035,.35,'#A8743A',s*.227,.155,0,bk,false)}}")
ed("box(.42,.28,.03,'#fffaf2',-2.6,1.15,z+.51,st,false);box(.3,.05,.035,c,-2.6,1.2,z+.53,st,false);","box(.5,.34,.03,'#8A6A48',-2.6,1.16,z+.50,st,false);artPlane(p,.46,.30,artFit(1.53,artLines('#F2E8D2','#3A2C26',[[({city:'THE PUDDLE',cruiser:'SUNDAY',bmx:'TROUBLE'})[t],15],[({city:'240',cruiser:'310',bmx:'180'})[t]+' coins',14]])),-2.6,1.16,z+.52,0,st);")
ed("browse:[[-4.1,-2.2],[-4.1,-.4],[.6,-1.8]]","browse:[[-4.1,-2.2],[-4.1,-.4],[.8,-2.35]]")
ed("browse:[[-1.3,-.9],[-4.2,-1],[1.6,-.9]],spots:{main:[0,2.4],racks","browse:[[-1.3,-.9],[-4.2,-1],[1.3,-2.0]],spots:{main:[0,2.4],racks")
ed("   const sp=new THREE.Group();g.add(sp);sp.userData.flat=1;for(let k=0;k<10;k++)cyl(rand(.15,.35),rand(.15,.35),.02,pick(['#e9886b','#3f8f8a','#f2c14e','#6c8ebf','#b05a7a']),rand(-4.5,4.5),.32,rand(-2.8,3.4),sp,10).castShadow=false}}","   }}")
ed("rsFrame(R,p,'back',-2.4,4.4,.7,.6,rmArt(r))}};","}};")
ed("c.fillText('MOBILE',53,H*.88)}),2.5,4.4,zb+.02,0,g);","c.fillText('MOBILE',53,H*.88)}),2.5,4.4,zb+.17,0,g);")
ed("artPlane(p,1.3,1.3,inClock,0,4.6,zb+.02,0,g)","artPlane(p,1.3,1.3,inClock,0,4.6,zb+.17,0,g)")
ed("[['ORDER DESK',17],['custom pieces, made here',10]])),-1.6,4.4,zb+.02,0,g);","[['ORDER DESK',17],['custom pieces, made here',10]])),-1.6,4.05,zb+.05,0,g);")
ed("  for(const y of [.24,.5,.9])P.B(w+.02,.035,.84,0,y,0,1);for(const x of [-.66,0,.66])P.B(.035,.66,.84,x*w/2,.47,0,1);P.B(.02,.66,.85,-.56*w/2,.47,0,2);P.B(.02,.66,.85,.56*w/2,.47,0,2);","  for(const y of [.24,.42])P.B(w-.02,.022,.012,0,y,.412,1);for(const x of [-.66,-.22,.22,.66]){P.B(.022,.38,.012,x*w/2,.34,.412,1);P.B(.022,.40,.012,x*w/2,.92,-.195,1)}P.B(w-.46,.022,.012,0,1.0,-.195,1);P.B(.36,.32,.13,-w*.27,.84,-.10,1,.12,-.3);P.B(.32,.28,.12,w*.29,.82,-.10,2,-.2,-.3);")
ed("for(const [x,z] of [[.6,1.6],[5.4,1.6]])for(const s of [-1,1]){const q=new THREE.Group();g.add(q);cyl(.3,.3,.9,'#2f4f55',x+s*1.9,.75,z,q,10)}}},","inLib(p)}},")
ed("['table',.6,1.6,3,1.6,{h:1.25,col:'#5a3a2a'}],['table',5.4,1.6,3,1.6,{h:1.25,col:'#5a3a2a'}]","['table',.6,1.6,3,1.6,{h:.8,col:'#7a5238'}],['table',5.4,1.6,3,1.6,{h:.8,col:'#7a5238'}]")
ed("<(q.off?.75:.6))return true}return false}","<(q.off?.95:.8))return true}return false}")

# ---- the cinema: slim cores under the plush seats, a low wall instead of a curtain nobody could look over, the projector up under the ceiling (block A: inCine)
ed("box(1.2,.5,1,seatM,x,y+.55,z,row);box(1.2,1,.25,backM,x,y+1,z+.5,row)","box(1.0,.36,.8,seatM,x,y+.5,z,row);box(1.0,.8,.1,backM,x,y+1,z+.46,row)")
ed("box(7.2,2.6,.12,cur,s*5.1,1.6,2.0,pt);for(let k=0;k<6;k++)box(.1,2.5,.18,'#6a2638',s*(1.9+k*1.25),1.6,2.0,pt,false)}box(17.4,.4,.2,'#5a2a3a',0,3.1,2.0,pt);","box(7.2,1.1,.12,cur,s*5.1,.85,2.0,pt)}")
ed("box(1.2,.6,.8,'#2a2a33',0,3.6,2.0,pj);cyl(.16,.16,.2,'#fff6c8',0,3.6,1.53,pj,10).rotation.x=Math.PI/2;","")
ed("const a=V3(0,3.6,1.5),b=V3(0,5.4,zb+.3)","const a=V3(0,4.9,.95),b=V3(0,5.4,zb+.3)")
ed("box(.9,1.0,.8,B12M.glass,-7.3,2.03,4.6,pc,false);for(let k=0;k<8;k++){const q=new THREE.Mesh(SPH,lam('#ffe08a'));q.scale.setScalar(.12);q.position.set(-7.3+rand(-.3,.3),1.65+rand(0,.4),4.6+rand(-.25,.25));pc.add(q)}","box(.86,.70,.70,B12M.glass,-7.3,1.84,4.5,pc,false);")
# ---- the Evergreen: the workshop wall in quiet wood (tools hang on it: inTools)
ed("box(x1-x0,3.4,.16,'#c9a77a',(x0+x1)/2,2.0,-3.0,q)","box(x1-x0,3.4,.16,'#8F7656',(x0+x1)/2,2.0,-3.0,q)")

# ---- the bakery and the station had bare side walls
ed("RS.bakery={walls:null,build(p,R,A){","RS.bakery={walls:null,build(p,R,A){for(const [u,y,w,h] of [[-1.5,3.35,1.5,1.12],[.35,3.55,.95,1.15],[1.9,3.3,1.3,.98]])rsFrame(R,p,'right',u,y,w,h,[]);")
# ---- the phone shop: a wider way between the two tables
ed("['table',1.5,.9,2.0,1.0,{h:1.0,col:'#c9a77a'}]],pend:[[-1.9,-.8],[1.5,.9],[2.5,-2.7]]","['table',2.0,.9,2.0,1.0,{h:1.0,col:'#c9a77a'}]],pend:[[-1.9,-.8],[2.0,.9],[2.5,-2.7]]")
ed("[[-1.9,-.8,2.2,4],[1.5,.9,2.0,3]].forEach(([x,z,w,n],ti)","[[-1.9,-.8,2.2,4],[2.0,.9,2.0,3]].forEach(([x,z,w,n],ti)")
ed("for(const x of [-6,6]){const gl=glow('#ffcf80',2.5,.4);gl.position.set(x,2,zb+.6);g.add(gl)}drawIdleScreen()","for(const x of [-6,6]){const gl=glow('#ffcf80',2.2,.26);gl.position.set(x,1.5,zb+2.1);g.add(gl)}drawIdleScreen()")
