p='1-light.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("const p=IN.on?byId[IN.pid]:null,on=R.on&&p&&","const p=IN.on?byId[IN.pid]:null,on=R.on&&p&&!R.roof()&&")
one(" R.tick=()=>{"," R.roof=()=>IN.on&&IN.pid==='fogwell'&&typeof FGW==='object'&&FGW.cur===6&&!!FGW.F&&TIER.n>=0;\n R.tick=()=>{")
one("k:p.id==='fogwell'&&FGW.cur===6?0:o.k==null?1:o.k,fy,","k:o.k==null?1:o.k,fy,")
# the lamps of the Fogwell floors stand where its pools of light are
one("if(H&&!sp.ml)" if s.count("if(H&&!sp.ml)") else "  // lamps he bought and put up himself\n","  if(p.id==='fogwell')for(const [x,z,r,i] of (FGW.cur||1)===1?[[-7,-5.4,5.5,.8],[-5,-.6,5,.5],[4.2,-1,5,.62],[0,4.5,5,.55],[8,-4,4,.4]]:[[-5.6,4.6,3.6,.62],[1.2,4.6,3.6,.62],[5.9,4.6,3.6,.62],[-6.4,-2,4.8,.66],[0,-2,4.8,.66],[6.4,-2,4.8,.66]])lampAt(p,x,3,z,r,i,'#FFC98A',{o:1,mx:1});\n  // lamps he bought and put up himself\n")
# people: where all lamps burn they need less help; the cinema is always evening
one("wu=1+.20*(1-Math.max(0,R.up));","wu=.88+.32*(1-Math.max(0,R.up));")
one("F.ambN*(1+.30*R.bh)*(1+.30*(1-R.up)),na):1;","F.ambN*(1+.30*R.bh)*(1+.55*(1-R.up)),na):lerp(1,.42,na);")
one("if(S.k&&na>.02){hemi.color","if(na>.02){hemi.color")
one("const Q=LUM.P,k=na*S.k;","const Q=LUM.P,k=na;")
open(p,'w',encoding='utf8').write(s)
p='2-rooms.js';s=open(p,encoding='utf8').read()
one("X.first=()=>!X.off&&IN.on&&IN.who==='you'&&T-X.t0<4&&X.wk<2.2;","X.first=()=>!X.off&&IN.on&&IN.who==='you'&&X.hero[IN.pid]!=null&&innerWidth<innerHeight&&X.wk<1.6;")
one("Nothing else turns the lens for the first four seconds, or until he has walked","Nothing else turns the lens until he has walked a few steps")
open(p,'w',encoding='utf8').write(s)
p='3-more.js';s=open(p,encoding='utf8').read()
s+=r'''
// ---- the roof of the Fogwell: no painted city behind a brown fog any more. Up there he stands under the real sky, in the real light of the hour, and sees the real town: the back of the neon sign, the water tower, downtown, the Needle. In the weeks of snow the deck is white where nobody walks
{const R=window.__rl,X=RDX,RF=X.rf={on:0,err:null},E=f=>{try{return f()}catch(e){if(!RF.err){RF.err=String(e&&e.message||e);console.error('roof',e)}}};
 const deck=F=>{F.userData.rdv=1;for(const m of F.children)if(m.isMesh&&m.material&&m.material.name==='FWATL'){const P=m.geometry.attributes.position;for(let i=0;i<P.count;i++)if(P.getZ(i)<-13)P.setXYZ(i,0,-30,0);P.needsUpdate=true}
  if(!SEASON.snowy)return;const G=new THREE.Group();G.name='rdxsnow';F.add(G);const g=K.room(()=>{K.seed(66);const r=seeded(66),bl=(x,z,a,b,h=.05)=>{const n=16,P=[];for(let i=0;i<n;i++){const t=i/n*2*Math.PI,q=.82+.22*Math.sin(t*3+x)+.12*r();P.push([x+Math.cos(t)*a*q,z+Math.sin(t)*b*q])}for(let i=0;i<n;i++){const A=P[i],B=P[(i+1)%n],m=(q,k)=>[x+(q[0]-x)*k,.012+h*(1-k*k),z+(q[1]-z)*k];K.face('vc',['#CBD6EE','#CBD6EE','#EDF2FB','#EDF2FB'],[m(A,1),m(B,1),m(B,.72),m(A,.72)].reverse());K.face('vc','#F2F5FC',[m(A,.72),m(B,.72),[x,.012+h,z]].reverse())}};
    for(const [x,z,a,b,h] of [[-8.2,-4.6,1.7,1.5,.14],[-8.6,.4,1.1,2.6,.10],[-4.2,-4.35,3.2,.75,.10],[2.2,-4.4,3.6,.8,.11],[7.9,-4.7,1.7,1.4,.15],[8.9,.6,.9,2.4,.10],[-3,.6,1.9,1.1,.05],[3.4,.5,1.5,.6,.05],[.4,-1.9,1.3,.8,.04],[5.2,-3.0,1.4,.7,.05],[-6.0,2.6,1.3,.7,.05],[4.6,3.0,1.5,.6,.05]])bl(x,z,a,b,h);
    for(const [x,w] of [[-6,3.2],[-1,3.2],[4,3.2]])K.box('#F2F5FC',x,.56,-5.7,w-.2,.07,1.0,{e:.03});for(const s of [-1,1])K.box('#F2F5FC',s*9.85,1.0,0,.42,.07,13.4,{e:.03});K.box('#F2F5FC',0,1.0,-6.85,19.4,.07,.42,{e:.03});
    for(const [x,z] of [[-8,-4.2],[8,-4.2],[8,2.8],[-8,2.8]])K.sph('#F2F5FC',x,2.95,z,.11,{sy:.6,n:7,m:4});K.box('#F2F5FC',-3,.80,.4,1.5,.05,.7,{e:.02});K.sph('#F2F5FC',6.6,1.05,-1.6,.30,{sy:.35,n:9,m:5})},{late:1,solid:0});g.traverse(m=>{if(m.isMesh){m.receiveShadow=true;m.castShadow=false}});G.add(g)};
 const lens=v=>{const e=CAM.cur;if(e&&e.owner==='room'){e.pitch=v?.30:inPit(IN.P,innerWidth<innerHeight);if(v){IN.yo=IN.yo0=.34;e.yaw=IN.P.ry+.34}FLF.e=null}};
 RF.go=()=>{const v=R.roof()&&!SET.saver;if(!!v===!!RF.on){if(v){WORLD.visible=true;GLOWPTS.u.uRoomH.value.z=0;if(FGW.F&&!FGW.F.userData.rdv)deck(FGW.F)}return}RF.on=v?1:0;try{__FAR.on=v?1:0}catch(e){}
  if(v){if(FGW.F&&!FGW.F.userData.rdv)deck(FGW.F);WORLD.visible=true;GLOWPTS.u.uRoomH.value.z=0;/* the room's dark void, its near fog and its short sight end here */if(RSV.on){RSV.on=0;RSV.pid=null;renderer.setClearColor(RSV.clr0,RSV.a0);rsVig(false)}camera.far=TIER.farOut;camera.updateProjectionMatrix();STYLE.shadowHalf=16;STYLE.poolsDay=0;sun.shadow.autoUpdate=true;sun.shadow.needsUpdate=true;lens(1)}
  else if(IN.on){WORLD.visible=false;GLOWPTS.u.uRoomH.value.z=1;STYLE.shadowHalf=0;lens(0)}else STYLE.shadowHalf=0};
 // the hooks of the rooms rest up there, the hooks of the street work as if he stood outside
 const H=STYLE.skyHooks,i=H.indexOf(rsSky),j=H.indexOf(polRoomSky);if(i>=0)H[i]=function(){E(RF.go);if(RF.on)return;return rsSky.apply(this,arguments)};if(j>=0)H[j]=function(){if(RF.on){POLR.lit.k=0;return}return polRoomSky.apply(this,arguments)};
 const out=f=>function(){if(!RF.on)return f.apply(this,arguments);const a=IN.on;IN.on=0;try{return f.apply(this,arguments)}finally{IN.on=a}};LUM.sky=out(LUM.sky);pxLight=out(pxLight);pxPort=out(pxPort);pxFog=out(pxFog)}
'''
open(p,'w',encoding='utf8').write(s)
