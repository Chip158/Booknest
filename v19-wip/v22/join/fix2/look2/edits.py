# python3 -I edits.py IN OUT : V22 round 2 "look2" (pictures and light, second pass) on J/town2.html
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
H=os.path.dirname(os.path.abspath(__file__))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('look2: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
# 1 the lawns in October: grass, not yellow sand
one("const AUT={grass:'#BFA45E',","const AUT={grass:'#AFA362',")
i=s.index("function autGrass(g,w,h){");j=s.index("\n",s.index("g.ellipse(0,0,2.6+r()*1.6,1.5+r()*.8,0,0,6.29)",i))
old=s[i:j]
one(old,open(os.path.join(H,'early.js'),encoding='utf8').read().strip()+"\nfunction autGrass(g,w,h){lokGrass(g,w,h,{seed:78,base:AUT.grass,blobs:[['206,184,118',16,120,.42],['122,138,72',14,84,.40],['160,150,84',20,54,.32],['214,190,126',16,40,.34],['98,116,60',11,32,.26]],blades:[['rgba(92,96,48,.34)',2600,1,5,1.3],['rgba(222,208,150,.34)',2600,1,5,1],['rgba(88,92,46,.46)',620,7,8.5,1.15],['rgba(128,138,72,.62)',620,7,9.5,1],['rgba(200,186,116,.66)',620,6,9.5,.9],['rgba(224,210,152,.55)',300,5,10.5,.85]],leaf:330,drifts:9,cols:['#C9752E','#B04E2C','#E3A24A','#964426','#D98A3A','#C9A24A','#B8603A']})}")
one("const grassTex=canvasTex(512,512,(g,w,h)=>{if(SEASON_KEY==='fall')return autGrass(g,w,h);","const grassTex=canvasTex(SEASON.snowy?512:1024,SEASON.snowy?512:1024,(g,w,h)=>{if(SEASON_KEY==='fall')return autGrass(g,w,h);if(!SEASON.snowy)return lokLawn(g,w,h);")
one("grassTex.repeat.set(25,29);","grassTex.repeat.set(25,29);if(!SEASON.snowy)grassTex.repeat.multiplyScalar(1.5);")
one("FALL?'#C6A65E':SEASON.grass","FALL?'#B3A766':SEASON.grass")
# 2 a snowy day: planks, dark slabs, bronze steps and glass in the pavement take the snow too (it lay only on grey stone); grey slabs are closed whiter; the flat rings round the lake take it as well
one("float lokD,lokR,lokP=0.;","float lokD,lokR,lokP=0.,lokQ=0.;")
one("gm=(1.-step(.3,vGw.z))*max(step(.9,vGw.w),1.-step(.06,vGw.z));","gm=(1.-step(vGw.x<-60.5?.75:.3,vGw.z))*max(step(.9,vGw.w),1.-step(.06,vGw.z));")
one("lokP=(1.-gm)*gv*step(.9,vGw.w)*step(.05,vGw.z)*(1.-smoothstep(.16,.24,cm-min(vColor.r,min(vColor.g,vColor.b))))*step(.27,cm)*gsK;","float lk=(1.-gm)*gv*step(.9,vGw.w)*step(.02,vGw.z)*gsK,lq=max(smoothstep(.16,.24,cm-min(vColor.r,min(vColor.g,vColor.b))),1.-step(.27,cm));lokP=lk*(1.-lq);lokQ=lk*lq*step(.05,vGw.z)*(1.-step(vGw.y<-21.?-43.5:-47.,vGw.x)*step(vGw.x,-20.)*step(-30.,vGw.y)*step(vGw.y,-5.6))*(1.-.8*smoothstep(.022,.10,gsE.b)*step(vColor.g*1.2,vColor.b)*step(vColor.g*1.1,vColor.r));")
one("gsC=max(gsC,lokP*(.42+.5*smoothstep(.24,.55,gsn+(g2.x-.5)*.25)));","{float lw=smoothstep(.24,.55,gsn+(g2.x-.5)*.25);gsC=max(gsC,max(lokP*(.62+.34*lw),lokQ*(.84+.15*lw)));}")
# 2b the painted bars of the crossings go under the snow (they shone through as clean orange stripes); of the rainbow at Needle Way half still peeps out. Where snow lies the bar is simply not drawn: the snow of the street is under it
one("sh.uniforms.selfK=m.userData.selfU||{value:m.userData.selfK};","if(SEASON.snowy&&sh.vertexShader.includes('#include <begin_vertex>')&&sh.fragmentShader.includes('#include <alphatest_fragment>')){sh.uniforms.skS=V21U.sn||(V21U.sn={value:0});sh.vertexShader='varying vec4 vSk;\\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\\nvSk=vec4((modelMatrix*vec4(transformed,1.)).xyz,normalize(mat3(modelMatrix)*objectNormal).y);');sh.fragmentShader='uniform float skS;varying vec4 vSk;\\n'+sh.fragmentShader.replace('#include <alphatest_fragment>','if(skS>.02&&vSk.y<.16&&vSk.w>.9){vec2 p=vSk.xz;float n=.5+.25*sin(p.x*2.1+sin(p.y*1.7)*1.6)+.25*sin(p.y*2.6+sin(p.x*1.3)*1.9)+(fract(sin(dot(floor(p*36.),vec2(12.9,78.2)))*43758.5)-.5)*.13,r=max(step(abs(p.x+.75),1.2)*step(abs(p.y),2.9),step(abs(p.x+5.),2.9)*step(abs(p.y+4.25),1.2));if(n<skS*mix(1.3,.40,r))discard;}\\n#include <alphatest_fragment>')}sh.uniforms.selfK=m.userData.selfU||{value:m.userData.selfK};")
# 3 wet paving at night: the puddles before the lit windows had an edge as if cut out
one("pd=smoothstep(th,th+.03,q)","pd=smoothstep(th,th+.03+.09*wN,q)")
# 4 the paths, the stone lip at the piers, the boots and the rug in his cabin
L=open(os.path.join(H,'build-late.js'),encoding='utf8').read().strip()
i=s.index("  // stepping stones of the same sand, with small border stones, like the ones inside the wall\n");j=s.index("},null,g=>g.traverse(o=>{o.castShadow=false;o.receiveShadow=true}));",i)
one(s[i:j],"  lokPaths(row,J)")
one("LM.later('eyepath',function*(){",L+"\nLM.later('eyepath',function*(){")
one("box(3,1.4,z1-z0,'#b3aa9c',-61.5,-.2,(z0+z1)/2,scene,false).name='mkquay'","lokQuay(box(3,1.4,z1-z0,'#b3aa9c',-61.5,-.2,(z0+z1)/2,scene,false)).name='mkquay'")
one("ib(.9,.04,.5,'#3a3a3a',2.1,.14,4.1);ib(.16,.3,.34,'#5a3a22',1.9,.3,4.08);ib(.16,.3,.34,'#5a3a22',2.2,.3,4.08);","lokBoots(TI);")
one("ib(1.6,.02,2.2,'#a85a4a',-3.6,.13,-2.2);","lokRug(ib);")
# 5 the lake: water and ice win over the shore ring under their edge (thin stripes from high above)
one("m.position.y=.12;m.receiveShadow=true;m.userData.keep=1;grp.add(m);p.lakeM=m","m.position.y=.12;m.material.polygonOffset=true;m.material.polygonOffsetFactor=-1;m.material.polygonOffsetUnits=-6;m.receiveShadow=true;m.userData.keep=1;grp.add(m);p.lakeM=m")
# 6 Wendell's fence lights stood in the air above the posts, without a wire: they hang from the rail now
one("holString(K,[[7.6,1.22,51.3],[14.2,1.22,51.3]],wc,.42,.08);holString(K,[[17.8,1.22,51.3],[21.8,1.22,51.3]],wc,.42,.08);","holString(K,[[7.6,.68,51.3],[14.2,.68,51.3]],wc,.42,0);holString(K,[[17.8,.68,51.3],[21.8,.68,51.3]],wc,.42,0);")
# 7 a hanging lamp before a face faded to a quarter and looked like a see-through umbrella over the fox in the cafe: it goes away altogether ("lens" repairs the same line; whoever comes first)
if s.count("q.tg=THR.ph===2?0:v?1:.25}}"):one("q.tg=THR.ph===2?0:v?1:.25}}","q.tg=THR.ph===2||!v?0:1}}")
# 8 the photo of the evening of January 6: Krampus in the middle, not a dark roof with his horns at the lower edge
one("function youPhotoQ(){p21Flash();const t0=toast;let pid=null;toast=function(){};try{pid=youPhoto()}finally{toast=t0}","function youPhotoQ(){p21Flash();const t0=toast,q0=camera.quaternion.clone(),v0=camera.fov;let pid=null;toast=function(){};try{const p=KR.on&&KR.pos(),d=p?Math.hypot(p.x-camera.position.x,p.z-camera.position.z):0;if(d>2){camera.lookAt(p.x,navFloor(p.x,p.z)+1.45,p.z);camera.fov=clamp(2*Math.atan(1.95/d)*57.3,18,v0)}pid=youPhoto()}finally{toast=t0;camera.quaternion.copy(q0);camera.fov=v0}")
# 9 two things that burnt to white at night: Wendell's name plate and the needle over the record shop
one("if(p.id==='neighbor')sign('Wendell'","if(p.id==='neighbor')V21.wsign=sign('Wendell'")
one("K.glow('records:main',2.2,()=>K.tube('#FFB7B0',[[2.6,6.76,Z+.30]","K.glow('records:main',1.45,()=>K.tube('#FF9C93',[[2.6,6.76,Z+.30]")
# 10 between the two halves of the wheel's boardwalk one saw the bright water as a line under his feet: a dark board lies under the planks
one("for(const z of [z0+.12,z1-.12])bx(L,.24,.16,'#5E4735',(x0+x1)/2,(y0+y1)/2-.22,z,a)};","for(const z of [z0+.12,z1-.12])bx(L,.24,.16,'#5E4735',(x0+x1)/2,(y0+y1)/2-.22,z,a);bx(L,.02,z1-z0-.1,'#46362A',(x0+x1)/2,(y0+y1)/2-.135,(z0+z1)/2,a)};")
# 11 the chimney of his cabin was a bare box from the street side: river stones there too, and snow on the cap in winter
one("bx(1.5,.14,1.1,'#5a5652',-2,CBR+1.75,-5.2)}","bx(1.5,.14,1.1,'#5a5652',-2,CBR+1.75,-5.2);if(SEASON.snowy)bx(1.42,.1,1.02,'#EDF1F8',-2,CBR+1.86,-5.2);for(let y=CBR-1.07,k=0;y<CBR+1.62;y+=.36,k++){for(let x=-.46-(k%2)*.1;x<.62;x+=.37){const s=new THREE.Mesh(SPH8,lam(cols[(r2()*5)|0]));s.scale.set(.215,.185,.15);s.position.set(-2+x+(r2()-.5)*.06,y,-4.74);T.add(s)}for(const e of [-1,1])for(let z=-.3;z<.4;z+=.36){const s=new THREE.Mesh(SPH8,lam(cols[(r2()*5)|0]));s.scale.set(.13,.185,.21);s.position.set(-2+e*.65,y,-5.2+z+(k%2)*.1);T.add(s)}}}")
# 12 "Christmas morning. The fire is going": by day the lit fire in his cabin was one thin yellow cone, the real flames burnt only from 17 to 23 h. They burn now whenever the fire is lit, and the cone stays away
one("h=new Date().getHours(),lit=(h>=17&&h<23);","h=new Date().getHours(),hc=HEARTHBY.cabin,lit=(h>=17&&h<23)||!!(hc&&hc.lit);if(hc)hc.pf=lit?1:0;")
one("const show=H.lit&&(!IN.on||H.p.id===IN.pid)","const show=H.lit&&!H.pf&&(!IN.on||H.p.id===IN.pid)")
# 13 the curtains of Wendell's bed were two flat red boards: they fall in folds
one("box(1.0,2.9,.07,'#8a3a4a',-5.65,1.98,-2.6,c,false);box(.8,2.9,.07,'#8a3a4a',-2.05,1.98,-2.6,c,false)","lokDrape(box(1.0,2.9,.07,'#8a3a4a',-5.65,1.98,-2.6,c,false));lokDrape(box(.8,2.9,.07,'#8a3a4a',-2.05,1.98,-2.6,c,false))")
# 14 a dashed dark line ran through the white moulding under the ceiling of five shops (a ledge thinner than a pixel): the two boards lie flush now
one("box(L,.2,.08,c,0,h-.24,-.06,q,false)","box(L,.2,.12,c,0,h-.24,-.04,q,false)")
# 15 Mocha's bedroom and bath: the lens came from the side of the hanging sheet (a beige board across a third of the picture) and, beside the tub, through the outer wall of the house. From the other side both are free
one("if(P.kind==='home'&&z<1.8){let l=0,r=0;","if(P.kind==='home'&&x>4.3&&z<4.6)return x<10.2?1:-1;if(P.kind==='home'&&z<1.8){let l=0,r=0;")
# 16 the plank under the roof lay in the very same plane as the side walls of Mocha's house and flickered through the paper as red dots and lines
one("BX(G,(x,y,o)=>[-X+o,y,-x],-Z,Z,h-lo,h-.08,0,.26,pl);BX(G,(x,y,o)=>[X-o,y,x],-Z,Z,h-lo,h-.08,0,.26,pl);","BX(G,(x,y,o)=>[-X+o,y,-x],-Z,Z,h-lo,h-.08,0,P.id==='home'?.2:.26,pl);BX(G,(x,y,o)=>[X-o,y,x],-Z,Z,h-lo,h-.08,0,P.id==='home'?.2:.26,pl);")
# 17 in Mocha's house one could walk into the side walls up to the middle of the body (15 cm from the shell, every other room keeps 55): half of him was gone in the paper
one("function youFree(x,z){return walkable(x,z)&&!COL.hit(x,z,.45)&&!gridHit(x,z)}","function youFree(x,z){const h=byId.home,e=Math.abs(x-h.x)-h.w/2;return walkable(x,z)&&!COL.hit(x,z,.45)&&!gridHit(x,z)&&!(e>-.5&&e<.5&&Math.abs(z-h.z)<h.d/2-.1)}")
one("V21R.moved=v21Unstick();","{const h=byId.home,e=Math.abs(YOU.x-h.x)-h.w/2;if(e>-.55&&e<0&&Math.abs(YOU.z-h.z)<h.d/2)YOU.x=h.x+Math.sign(YOU.x-h.x)*(h.w/2-.58)}/* a save that ended in that wall: one step into the room */V21R.moved=v21Unstick();")
b=open(os.path.join(H,'block.js'),encoding='utf8').read().strip()
one("BOOT.done();","// ==== V22 FIX2 LOOK2 ====\n"+b+"\n// ==== V22 FIX2 LOOK2 END ====\nBOOT.done();")
open(sys.argv[2],'w',encoding='utf8').write(s);print('look2 ok')
