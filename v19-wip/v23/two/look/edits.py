# python3 -I edits.py IN OUT : V23 card "look" (hoar frost, lights in the street trees, leaves, living grass, light that moves, fine things far away). Every old line is replaced exactly once; the own block goes directly before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
H=os.path.dirname(os.path.abspath(__file__))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('look: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
rd=lambda f:open(os.path.join(H,f),encoding='utf8').read().strip()
PARTS=os.environ.get('LK','ABCD')
# October and November stay as he approved them (street trees excepted): LKOLD. ?fall=1 shows the new October
one("const SEASON_KEY=seasonKey(),SEASON=SEASONS[SEASON_KEY];","const SEASON_KEY=seasonKey(),SEASON=SEASONS[SEASON_KEY],LKFALL=/[?&]fall=1/.test(location.search)?1:0,LKOLD=SEASON_KEY==='fall'&&!LKFALL;")
# A leaves, boughs, shrubs
if 'A' in PARTS:
    one("function firTierG(F=11){",rd('veg.js')+"\n"+rd('frost.js')+"\nfunction firTierG(F=11){")
    # the trees, firs and shrubs only write down where they stand and in which colours
    one("for(let k=0;k<5;k++){const R=[2.9,2.35,1.85,1.35,.85][k]*(cd?.8:1),H=1.7+(k===4?.55:0),y=1.15+k*(cd?1.42:1.25);","const lk={x:X,z:Z,s,c,cd:cd?1:0,v:Math.abs(Math.round(X*3))%3,T:[]};if(!t.off)LKV.F.push(lk);for(let k=0;k<5;k++){const R=[2.9,2.35,1.85,1.35,.85][k]*(cd?.8:1),H=1.7+(k===4?.55:0),y=1.15+k*(cd?1.42:1.25);")
    one("add('leaf',firTierG(9),k===4?c.clone().offsetHSL(0,0,.04):c,0,y,0,R,H,R,t.q=RT()*3);","{const w=LKOLD?null:lkFir(k,lk.v),g=k===4?c.clone().offsetHSL(0,0,.04):c;t.q=RT()*3;if(w)add('leaf',w[1],g,0,y,0,R,H,R,t.q);add('leaf',w?w[0]:firTierG(9),g,0,y,0,R,H,R,t.q)}lk.T.push([y,R,H,t.q]);")
    one("add('snow',pxCapG(k%3),'#E4EBFA'","add('snow',lkFir(k,lk.v)[2],'#E4EBFA'")
    one("const G=pxBushG(),q=x*7.3+z*3.1,","LKV.B.push({v:2,x,y,z,sx,sy,sz});const G=pxBushG(),q=x*7.3+z*3.1,")
    # under its snow a bush was a black boulder after dark: its twigs are white with frost like those of the trees
    one("g=['#5C7660','#667C5C','#587064']","g=['#9FB0C8','#A8B5C8','#9AABC6']")
    # the lens stood just above the point of a small fir: big grey blades right before it. It turns to air there as well
    one("a>-1&&a*a+l*l<(R+on)*(R+on)&&L.y<8*s)","a>-1&&a*a+l*l<(R+on)*(R+on)&&L.y<8*s+2.6)")
    one("R=(t.maple?2.5:2.9)*s,on=","R=(t.maple?SEASON.bare?2.5:3.3:3.35)*s,on=")
    # a tree goes into air for nothing now (its own list, no search): two more of them at once
    one("for(let i=0;i<FLN.tn&&W.length<4;i++){const t=trees[FLN.t[i]];if(t.off||W.indexOf(t)>=0)continue;const s=t.s||1,","for(let i=0;i<FLN.tn&&W.length<6;i++){const t=trees[FLN.t[i]];if(t.off||W.indexOf(t)>=0)continue;const s=t.s||1,")
    one("for(let i=0;i<FLN.tn&&W.length<4;i++){const t=trees[FLN.t[i]];if(!t.maple||t.off","for(let i=0;i<FLN.tn&&W.length<6;i++){const t=trees[FLN.t[i]];if(!t.maple||t.off")
    # the thin poles of the garlands: their upper third was white (the points up there were told to look at the sky, and snow lies on what looks at the sky)
    one("F.push([i,n+i,j],[j,n+i,n+j])}put(c,V,F,q,lit)};","F.push([i,n+i,j],[j,n+i,n+j])}const b0=c.N.length;put(c,V,F,q,lit);if(Math.abs(V3.y)>.9)for(let i=0;i<n*2;i++){const t=i/n*TAU,k=Math.cos(t),s=Math.sin(t),o=b0+i*3;c.N[o]=U3.x*k+W3_.x*s;c.N[o+1]=0;c.N[o+2]=U3.z*k+W3_.z*s}};")
    # the terrace of the café lies exactly at the height from which on snow stays: half of its points said yes, half no, and it was a red and white weave on every snow day
    one("lokQ=lk*lq*step(.05,vGw.z)","lokQ=lk*lq*step(.0485,vGw.z)")
    # snow on trees, bushes and drifts: the ground has its own glow at night and its own cure against yellow lamps, the snow that lies on things had neither, and a drift in the yard was a flat grey stone, under a lamp a mustard one
    one("{id:'s',test:m=>!!m.userData.sway&&bendOK(m),apply(sh){","{id:'s',test:m=>!!m.userData.sway&&bendOK(m),apply(sh){if(SEASON.snowy){sh.uniforms.sqE=SNOWGE;sh.fragmentShader='uniform vec3 sqE;\\n'+sh.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','\\n#ifdef USE_COLOR\\n{float sq=smoothstep(1.,1.05,vColor.b/max(vColor.r,.01))*smoothstep(.3,.5,vColor.b);outgoingLight+=max(0.,outgoingLight.r-outgoingLight.b)*sq*vec3(.02,.20,.60)+sqE*sq;}\\n#endif\\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );')}")
    # the round stones before his porch lay bare and yellow on the snow
    one("function kRosette(x,z,s=1){const R=DR;","function kRosette(x,z,s=1){const R=DR,st=SEASON.snowy?'#DCE3F0':AUTB.stone;")
    s=s.replace("dP(dCyl(8),dJit(AUTB.stone,R,.08),0,.035,0,.26*s","dP(dCyl(8),dJit(st,R,SEASON.snowy?.02:.08),0,.035,0,.26*s").replace("dP(dCyl(8),dJit(AUTB.stone,R,.08),Math.cos(a)*.48*s","dP(dCyl(8),dJit(st,R,SEASON.snowy?.02:.08),Math.cos(a)*.48*s")
    # the three leaning trees at the lookout: their crowns were lumps of seven flat sides, bare green in the snow. Rounder now, with snow on top; they turn to air when the lens stands in them (late.js)
    one("LM.madrona=(x,z,y,s,lean)=>{const R=K.rr,","LM.mad=[];LM.madrona=(x,z,y,s,lean)=>{const cr=(c,X,Y,Z,r)=>{K.sph(c,X,Y,Z,r,{sy:.62,n:11,m:6});if(SEASON.snowy)K.sph('#EAF0FB',X,Y+.23*r,Z,r*.94,{sy:.45,n:11,m:4})};LM.mad.push([x+(lean?lean[0]:.5)*2.2*s,y+4.3*s,z+(lean?lean[1]:0)*2.2*s,s,x,y,z]);const R=K.rr,")
    one("for(let i=0;i<3;i++)K.sph(K.jit(K.pk(l),.05),q[0]+R(-.6,.6)*s,q[1]+R(.1,.7)*s,q[2]+R(-.6,.6)*s,R(.8,1.15)*s,{sy:.62,n:7,m:4})}","for(let i=0;i<3;i++)cr(K.jit(K.pk(l),.05),q[0]+R(-.6,.6)*s,q[1]+R(.1,.7)*s,q[2]+R(-.6,.6)*s,R(.8,1.15)*s)}")
    one("K.sph(K.jit(l[0],.05),tip[0],tip[1]+.8*s,tip[2],1.2*s,{sy:.6,n:9,m:5});for(let i=0;i<5;i++)K.box('#E0B48A'","cr(K.jit(l[0],.05),tip[0],tip[1]+.8*s,tip[2],1.2*s);for(let i=0;i<5;i++)K.box('#E0B48A'")
    # tufts at fences and porches in winter: dark green by day, black blades after dark. Frosted now
    one("K.rr(.36,.5),W?'#7E8A70':K.pk(","K.rr(.36,.5),W?'#CBD5E2':K.pk(")
    one("K.rr(.45,.6),W?'#5E7060':K.pk(","K.rr(.34,.46),W?'#C3CEDF':K.pk(")
    one("K.rr(.16,.28),WIN?'#A9A88C':gr,5)","K.rr(.16,.28),WIN?'#D2D8E2':gr,5)")
    # the old snow of the firs (nine sharp fingers) is not used any more
    i=s.find("function pxCapG(v){const C=pxCapG.c");j=s.find("// a winter bush: a dark evergreen puff under a cap of snow",i);assert 0<i<j;s=s[:i]+s[j:]
    # a winter bush: rounder, with a lip of snow that hangs over in soft scallops
    one("const n=9,mk=(L,cap,k)=>","const n=14,mk=(L,cap,k)=>")
    one("w=1+(z||0)*Math.sin(j*2.1);P.push(Math.cos(a)*r*w,y+(z||0)*.9*Math.sin(j*2.1+.6),","w=1+(z||0)*Math.sin(j*1.795);P.push(Math.cos(a)*r*w,y+(z||0)*1.1*Math.sin(j*1.795+.6),")
    one("mk([[.80,-.62,.82],[1,-.10,.98],[.80,.32,1]],0),mk([[.92,.12,.72,.07],[1.02,.26,1,.07],[.68,.80,1.04]],1)","mk([[.78,-.62,.62],[1,-.14,.98],[.84,.32,.9]],0),mk([[.93,.10,.70,.07],[1.045,.27,.97,.075],[.90,.62,1.02,.02],[.50,.96,1.04]],1)")
    one("b.c[n0+j*3+2]=Math.min(1,c.b)}};","b.c[n0+j*3+2]=Math.min(1,c.b)}LKV.M.push({x:t.x,z:t.z,s:t.s,st:t.st,v:ST.crownG.last,a:a0,k,h,ci,co,cs})};")
    one("[g,bg,W,A]=ST.crownG(Math.floor(r()*5))","[g,bg,W,A]=ST.crownG(ST.crownG.last=Math.floor(r()*5))")
    one("TB.add('bush',leafTierG(7,3),col,x,-.04,z,sx,sy*1.25,sz,cx,cz,x*7.3+z*3.1)","TB.add('bush',leafTierG(7,3),col,x,-.04,z,sx,sy*1.25,sz,cx,cz,x*7.3+z*3.1);LKV.B.push({v:0,x,y:-.04,z,sx,sy:sy*1.25,sz,a:x*7.3+z*3.1,c:new THREE.Color(col)})")
    one("TB.add('bush',leafTierG(9,4),jit(AUT.shrub,.05),x,-.05,z,r,r*.85,r,x,z,(x+z)%3)","{const c=jit(AUT.shrub,.05);TB.add('bush',leafTierG(9,4),c,x,-.05,z,r,r*.85,r,x,z,(x+z)%3);LKV.B.push({v:1,x,y:-.05,z,sx:r,sy:r*.85,sz:r,a:(x+z)%3,c})}")
    one("TB.add('bush',leafTierG(9,4),jit(AUT.shrub,.05),x,-.05,z,r,r*.85,r,x,z,RT()*3)","const c=jit(AUT.shrub,.05),a=RT()*3;TB.add('bush',leafTierG(9,4),c,x,-.05,z,r,r*.85,r,x,z,a);LKV.B.push({v:1,x,y:-.05,z,sx:r,sy:r*.85,sz:r,a,c})")
    one("styleShrubs(TB,jit);TB.build(VEG);","styleShrubs(TB,jit);lkStreet(TB);lkCells(TB);")
    # the cells of the trees are one shape already: no second, baked copy of them (in the green half of the year it was drawn in their place, with the tree in it that had just turned to air)
    one("if(o.isMesh&&o.material===vegM&&o.userData.cell){","if(o.isMesh&&o.material===vegM&&o.userData.cell&&o.userData.batch!=='tree'){")
    # every tree writes down which triangles are its own
    one("Ua=geo.attributes.uv,I=geo.index,o=b.p.length/3;nm.getNormalMatrix(mt);","Ua=geo.attributes.uv,I=geo.index,o=b.p.length/3;if(Batcher.t)Batcher.t.push([b,b.i.length,I?I.count:Pa.count]);nm.getNormalMatrix(mt);")
    one("trees.forEach(t=>{const fir=t.hand?t.kind!==2:RT()<.55,","trees.forEach(t=>{Batcher.t=t.tri=[];const fir=t.hand?t.kind!==2:RT()<.55,")
    one("{const maples=trees.filter(t=>t.maple);const n=SEASON.litter;","Batcher.t=null;{const maples=trees.filter(t=>t.maple);const n=SEASON.litter;")
    # white twigs on every bare tree, in the snow batch that is there anyway
    one("add('snow',G[1],'#E6EDFA',0,0,0,k,y,k,a)}","add('snow',G[1],'#E6EDFA',0,0,0,k,y,k,a);add('snow',lkFar(v),'#E6EDFA',0,0,0,k,y,k,a)}")
    one("G=pxMapleG(Math.floor(r()*5)),a=r()*6.2832","v=Math.floor(r()*5),G=pxMapleG(v),a=r()*6.2832")
    # the shell under the leaves: rounder, its points no longer stick out
    one("skirt(o,.6,.54,.5,1.12,-.5,.93,-.1,.76,.7)","(LKOLD?skirt(o,.6,.54,.5,1.12,-.5,.93,-.1,.76,.7):skirt(o,.6,.54,.5,1.05,-.46,.95,-.16,.80,.7))")
    one("K.put('vc',P,N,C,null,I,null)}}\n // the bark path along the walking ring","{const q=toWorld(p,cr[0],cr[2]);LKV.W={cr:[q.x,cr[1],q.z],lc}}}}\n // the bark path along the walking ring")
    # crowns and boughs take no shadow map (their own shell threw blots on them): the soft normals and the clouds shade them
    one("m.receiveShadow=b.key!=='glas';","m.receiveShadow=b.key!=='glas'&&(LKOLD||SEASON.bare||b.key!=='leaf');")
    # the wind reads where a thing stands in the town, so a shape that is used for many trees (the frost) swings with each trunk
    one("sh.vertexShader.replace('/*SWAY*/','transformed.x+=sin(bendP.w*.9+transformed.x*.035+transformed.z*.045)*.03*max(0.,transformed.y-1.5);\\n/*WIND*/')","sh.vertexShader.replace('/*SWAY*/','vec3 lkA=transformed;mat3 lkM=mat3(modelMatrix);transformed=vec3(dot(vec3(lkM[0].x,lkM[1].x,lkM[2].x),lkA)+modelMatrix[3].x,lkA.y*length(lkM[1]),dot(vec3(lkM[0].z,lkM[1].z,lkM[2].z),lkA)+modelMatrix[3].z);vec3 lkB=transformed;transformed.x+=sin(bendP.w*.9+transformed.x*.035+transformed.z*.045)*.03*max(0.,transformed.y-1.5);\\n/*WIND*/\\n{vec3 lkD=transformed-lkB;transformed=lkA+vec3(dot(lkM[0],lkD)/dot(lkM[0],lkM[0]),dot(lkM[1],lkD)/dot(lkM[1],lkM[1]),dot(lkM[2],lkD)/dot(lkM[2],lkM[2]));}')")
    # every leaf trembles a little for itself
    one(".03*uWind*wy;}\\n/*WIND*/')",".03*uWind*wy;}\\n'+(LKOLD?'':'{float lf=(.008+.045*uWind)*smoothstep(1.4,3.4,transformed.y);vec3 lp=transformed*3.1;transformed+=vec3(sin(bendP.w*2.7+lp.y+lp.z),.7*sin(bendP.w*3.3+lp.x+lp.z*.7),sin(bendP.w*2.3+lp.x+lp.y*.6))*lf;}\\n')+'/*WIND*/')")
    one("LM.later('eyepath',function*(){","LM.later('leaves',LKV.build);\nLM.later('eyepath',function*(){")
if 'B' in PARTS or 'C' in PARTS:
    L=rd('late.js')
    for k,f in (('TREE','tree.js'),('WINTER','winter.js'),('GRASS','grass.js'),('SHORE','shore.js'),('FINE','fine.js'),('DOWN','down.js')):
        assert L.count('//@%s@'%k)==1;L=L.replace('//@%s@'%k,rd(f))
    import base64;assert L.count('//@LAWN@')==1;L=L.replace('//@LAWN@',base64.b64encode(open(os.path.join(H,'lawn.png'),'rb').read()).decode())
    one("BOOT.done();// V20 speed: all is built, the clock may run",L+"\nBOOT.done();// V20 speed: all is built, the clock may run")
if 'C' in PARTS:
    one("// wet streets: whatever shines on the screen",rd('light.js')+"\n// wet streets: whatever shines on the screen")
# D the sky: a third, bigger and nearer fleet of clouds higher up (in a portrait picture the upper half was plain blue). One small read, same material
if 'D' in PARTS:
    a="{float v=(e-.052)/.27;if(v>0.&&v<1.&&cK<.85){t=texture2D(cT,vec2(u*3.+sT*.0006,v));c=cloud(c,t,.5-.10*cK,.05+.16*cK,.96*(1.-smoothstep(.35,.85,cK)*.94),sg);}}"
    one(a,"${LKOLD?'':`{float v=(e-.175)/.41;if(v>0.&&v<1.&&cK<.6){t=texture2D(cT,vec2(u*2.+.13+sT*.0010,v));c=cloud(c,t,.52,.06,.93*(1.-1.6*cK)*(1.-.75*min(1.,sN)),sg);}}`}\n   "+a)
# (sixth round) the soft track of his hem in the snow began and ended with a straight cut: a grey rectangle with boot prints in it, like a piece of carpet. It comes out of nothing over a metre and runs out into nothing over a metre now, also when the last steps were a turn on the spot
# (the shader throws corners weaker than .004 out of the picture; a ribbon would become a slanted flap by that, and it is counted out beforehand by wxAlive anyway)
one("if(k<.004)gl_Position=vec4(2.,2.,2.,1.);","if(k<.004&&aS.z<7.5)gl_Position=vec4(2.,2.,2.,1.);")
one("function wxRibs(A,n,ring,q){","function wxTail(A,j,cnt,start,cap){let s=0;for(let i=j;i+1<cnt&&s<1;i++){const a=((start+i)%cap)*10,b=((start+i+1)%cap)*10,d=Math.hypot(A[b]-A[a],A[b+2]-A[a+2]);if(A[b+7]>0||A[b+6]!==A[a+6]||d>3)break;s+=d}return s<1?s:1}\nfunction wxRibs(A,n,ring,q){let f0=0;")
one("if(fr){lx0=px+nx;lz0=pz+nz;rx0=px-nx;rz0=pz-nz;fr=0}const u1=u+d/K[3];","if(fr){lx0=px+nx;lz0=pz+nz;rx0=px-nx;rz0=pz-nz;fr=0;f0=0}const u1=u+d/K[3],f1=near?Math.min(1,u1*K[3])*wxTail(A,j,cnt,start,cap):1;")
one("if(near&&q>0){const U=wxT.geo.attributes.uv.array,v=(q-1)*4;","if(near&&q>0){const U=wxT.geo.attributes.uv.array,v=(q-1)*4,Y=wxT.geo.attributes.aS.array;Y[v*3+1]=Y[v*3+10]=K[1]*f0;Y[v*3+4]=Y[v*3+7]=K[1]*f1;")
one("rx0=x-mx;rz0=z-mz;px=x;py=y;pz=z;u=u1}return q}","rx0=x-mx;rz0=z-mz;px=x;py=y;pz=z;u=u1;f0=f1}return q}")
# (seventh round) the nine firs of the little wood write down where they stand (late.js puts them on the list of trees)
one("LM.fir(x,z,K.rr(.9,1.25));V21.circ.push([x,z,.4,'lmfir'])","const s=K.rr(.9,1.25);(LM.firs||(LM.firs=[])).push([x,z,s]);LM.fir(x,z,s);V21.circ.push([x,z,.4,'lmfir'])")
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 look ok')
