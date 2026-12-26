# python3 -I edits.py IN OUT : V23 card "body". Every old line is replaced exactly once; the own block goes directly before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('body: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
rd=lambda *p:open(os.path.join(H,*p),encoding='utf8').read().strip()
END="BOOT.done();// V20 speed: all is built, the clock may run"
# people keep the colour of their clothes at night
one("${m.userData.ghost?'.25':'.6'}*smoothstep(.12,.7,tl.r)","${m.userData.ghost?'.25':m.userData.wk||m.userData.ppl?'.10':'.6'}*smoothstep(.12,.7,tl.r)")
one("m.userData.ghost?'.42':m.userData.wk?'.6':","m.userData.ghost?'.42':m.userData.wk||m.userData.ppl?'.33':")
# his own lantern hangs half a step beside him: on people it counts a third, and lamp light tints their clothes less than the street (a blue jacket stays blue)
one("tl+=tlC[i]/(1.+dot(d,d)*tlM[i].w)","tl+=tlC[i]*${m.userData.wk||m.userData.ppl?'(i==1?.26:1.)':'1.'}/(1.+dot(d,d)*tlM[i].w)")
# and nobody is lit brighter by lamps than by day: under two lamps a blue jacket went pale (only after dark: tlK.x)
CAP="tl=mix(vec3(dot(tl,vec3(.36,.46,.18))),tl,.5);{const vec3 L=vec3(.3,.5,.2);vec3 pd=max(diffuseColor.rgb,vec3(.012)),pa=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/pd,pe=pa+tl*.33;float pl=dot(pe,L),pw=smoothstep(.05,.5,(pe.r-pe.b)/max(pl,.05))*.55*min(1.,tlK.x),pk=pl>.54?mix(1.,(.54+.26*(1.-exp((.54-pl)/.26)))/pl,min(1.,tlK.x)):1.;reflectedLight.indirectDiffuse=mix(pa,vec3(dot(pa,L)),pw)*pk*pd;reflectedLight.directDiffuse=vec3(0.);tl=mix(tl,vec3(dot(tl,L)),pw)*pk;}"
one("// (what is lit stays a little under the lamps themselves","${m.userData.wk||m.userData.ppl?'"+CAP+"':''}// (what is lit stays a little under the lamps themselves")
# the soft halo of a lamp that hangs between the lens and him lay over him like fog (his jacket went white on the market): such a halo fades where he stands, and any halo fades right before the lens
one("gl_PointSize=vA<.003?0.:min(uMax,gsize*uScale/d);if(uRoomH.z>.5){vec2 rq=position.xz","vA*=smoothstep(.5,2.1,d);for(int i=0;i<2;i++)if(uYou[i].w>0.){vec4 y=viewMatrix*vec4(uYou[i].xyz,1.);float e=-y.z;if(d<e-.25){vec2 q=(mvPosition.xy/d*e-y.xy)*vec2(1.,.62);vA*=mix(1.,smoothstep(.35,.7+.5*gsize*e/d,length(q)),uYou[i].w);}}gl_PointSize=vA<.003?0.:min(uMax,gsize*uScale/d);if(uRoomH.z>.5){vec2 rq=position.xz")
one("const u={bendP:BEND,uNight:{value:0},uScale:{value:600},uMax:{value:mx},","const u={bendP:BEND,uYou:{value:[new THREE.Vector4(0,-99,0,0),new THREE.Vector4(0,-99,0,0)]},uNight:{value:0},uScale:{value:600},uMax:{value:mx},")
one("vertexShader:'uniform vec4 bendP;uniform float uNight;uniform float uScale;uniform float uMax;uniform vec2 uFog;uniform vec4 uRoomC;uniform vec3 uRoomH;attribute vec3 gcol;","vertexShader:'uniform vec4 uYou[2];uniform vec4 bendP;uniform float uNight;uniform float uScale;uniform float uMax;uniform vec2 uFog;uniform vec4 uRoomC;uniform vec3 uRoomH;attribute vec3 gcol;")
# they turn at the pace of a body: a quarter turn took one picture before
one("const turn=(p,y,dt,k=8)=>{p.ry+=norm(y-p.ry)*Math.min(1,dt*k)};","const turn=(p,y,dt,k=8)=>{const m=6*dt;p.ry+=Math.max(-m,Math.min(m,norm(y-p.ry)*Math.min(1,dt*k)))};")
one("n.x+=dx/d*sp;n.z+=dz/d*sp;const ty=Math.atan2(dx,dz);n.ry+=Math.atan2(Math.sin(ty-n.ry),Math.cos(ty-n.ry))*Math.min(1,dt*8)}}","n.x+=dx/d*sp;n.z+=dz/d*sp;const ty=Math.atan2(dx,dz);n.ry+=Math.max(-6.5*dt,Math.min(6.5*dt,Math.atan2(Math.sin(ty-n.ry),Math.cos(ty-n.ry))*Math.min(1,dt*8)))}}")
# (old town) a fir stood over the chair of the cafe's back yard: who sat there had branches in his face
one("[-31,22,2,.9,1],[-36,20.8,0,.75,0]","[-31,22,2,.9,1],[-38.1,20.9,0,.75,0]")
# (old town) a talk that puts him beside somebody looks for a free place all round first: in the kitchen of number eleven he stood in the counter
one("for(const da of [0,.6,-.6,1.2,-1.2,Math.PI]){const x=TKW.x+Math.sin(ry+off+da)*1.8,z=TKW.z+Math.cos(ry+off+da)*1.8;if(da===Math.PI||youFree(x,z)){YOU.x=x;YOU.z=z;break}}","for(let i=0;i<31;i++){const da=i<30?[0,.6,-.6,1.2,-1.2,1.9,-1.9,2.5,-2.5,Math.PI][i%10]:Math.PI,r=[1.8,1.45,2.3,1.8][i/10|0],x=TKW.x+Math.sin(ry+off+da)*r,z=TKW.z+Math.cos(ry+off+da)*r;if(i===30||youFree(x,z)){YOU.x=x;YOU.z=z;break}}")
# a post of a stall stood before a face: when every place of the lens sees something in the way, eighteen between them are tried
one("  TK.mb=best.mb;TK.shot=best;return best}","  const NX=[.15,.3,.53,.7,.9,1.05,-.12,-.28,-.6],nx=(D,q)=>{for(const [b,e] of [[a,-1],[a+Math.PI,1]])for(const o of NX)tryC(b+e*o,p?.4:.25,D,q+Math.abs(o-.6)*.6)};if(best.hit)nx(dist,.4);if(best.hit>1.2)nx(Math.max(3.9,dist*.76),1.2);if(p&&best.fc>1.6){TK.yl=1.5;nx(dist,.2);nx(Math.max(3.9,dist*.8),.8);TK.yl=0}\n  TK.mb=best.mb;TK.shot=best;return best}")
# somebody else stood right before the two of them: a person in the way counts like a post. And in a room the lens may go farther round when one would see only a back
one("const s=hit*10+bad*30+off*8+pen+fc+flTalk()+Math.abs(","const ft=flTalk(),s=hit*10+bad*30+off*8+pen+fc+ft*2+Math.abs(")
one("hit:hit+bad+off,off,mb:k}","hit:hit+bad+off+(ft>.9?1:0),off,mb:k,fc,ft}")
one("yw=p.ry+clamp(d,-1.1,1.1)}k=k||.5;","yw=p.ry+clamp(d,-(TK.yl||1.1),TK.yl||1.1)}k=k||.5;")
# (old town) the picture of a talk is moved up so that the card has room below: the near plane did not know it and cut the ground away, a dark bar lay along the lower edge. Also where the ground rises before the lens
one("const h=Y-navFloor(X,Z),hf=camera.fov*Math.PI/360,dn=Math.asin(-fy)+hf;","const lq=Math.hypot(fx,fz)||1,h=Y-Math.max(navFloor(X,Z),navFloor(X+fx/lq*2.2,Z+fz/lq*2.2)),hf=Math.atan(Math.tan(camera.fov*Math.PI/360)*(1+2*Math.max(0,VO.y)/innerHeight)),dn=Math.asin(-fy)+hf;")
# (old town) a green lamp of the alley hung before the letters THE GHOSTLIGHT: it hangs on the other side of the lane now
one("lamp(-43.2,4.4,-25.5,2.3,.80)","lamp(-43.2,4.4,-23.3,2.3,.80)")
# (old town) the garlands over the streets were a flat green zigzag when one stood under them: a thin core with fir needles all round
one("if(X)rope(c,at,L,o.r||.09,.25);else","if(X)fir(c,at,L);else")
one("const bow=(c,x,y,z,s,ry)=>{const C=Math.cos(ry)","const fir=(c,at,L)=>{rope(c,at,L,.062,.55,4);const m=Math.round(L*50),P=at(0),Q=at(1),l=Math.hypot(Q[0]-P[0],Q[2]-P[2])||1,ax=(Q[0]-P[0])/l,az=(Q[2]-P[2])/l;for(let j=4;j<m-4;j++){const p=at(j/m),h=Math.sin(j*12.99)*43758.5,k=h-Math.floor(h),a=j*2.39996+k,C=Math.cos(a),S=Math.sin(a),e=.12+.08*k,g=GR[j%3],b=c.P.length/3,X=-az*C,Z=ax*C,tx=az*S,tz=-ax*S,w=.045,d=j%4?1:-.8;for(const [f,s,t,q] of [[.02,w,0,.6],[.02,-w,0,.6],[.02,0,-.05*d,.7],[e,0,(.07+.06*k)*d,1.15+.4*(k>.7)]]){c.P.push(p[0]+X*f+tx*s*d+ax*t,p[1]+S*f+C*s*d,p[2]+Z*f+tz*s*d+az*t);c.N.push(X,S*.7,Z);c.C.push(g[0]*q,g[1]*q,g[2]*q);c.U.push(0,0)}c.I.push(b,b+1,b+3,b+1,b+2,b+3,b+2,b,b+3)}};\nconst bow=(c,x,y,z,s,ry)=>{const C=Math.cos(ry)")
# (old town) the drops from the edge of the long roof fell in snow too, and before the lens each was a pale stick
one("g.visible=WEATHER.wet>.25;if(g.visible)g.position.y=5.15","g.visible=WEATHER.wet>.25&&WEATHER.kind!=='snow'&&Math.min(Math.abs(c.x+35.22),Math.abs(c.x+44.76))>3.6;if(g.visible)g.position.y=5.15")
# (old town) the light of a hand lantern was a ball of haze as wide as its bearer: his coat and legs went half transparent. It stays round the lantern
one("t.gl=glowPt(0,-60,0,'#FFB866',2.5,0,0,'px')","t.gl=glowPt(0,-60,0,'#FFB866',1.15,0,0,'px')")
# (old town) of a folded bicycle rack thorns stayed in the pavement: its legs begin at the pavement now
one("[[s,.0,-.34],[s,.56,-.34],[s,.74,-.22],[s,.80,0],[s,.74,.22],[s,.56,.34],[s,.0,.34]]","[[s,.0,-.34],[s,.18,-.34],[s,.56,-.34],[s,.74,-.22],[s,.80,0],[s,.74,.22],[s,.56,.34],[s,.18,.34],[s,.0,.34]]")
# (old town) cups on a counter before somebody's chin: a whole corner of the counter was taken out of the picture with them. Now only what stands on it
one("y0:Math.max(.12,p.y-1.1),y1:p.y+1.5,op:0,root,lamp:1}","y0:Math.max(.12,p.y-1.1,IN.on&&TK.c&&TK.c.k&&typeof ksTop==='function'&&Math.hypot(p.x-TKH[1].x,p.z-TKH[1].z)<1.9?floorAt(TKH[1].x,TKH[1].z)+ksTop(TK.c.k)+.04:0),y1:p.y+1.5,op:0,root,lamp:1}")
# (old town) from under the roof of the market one saw a flat brown slab and the blank backs of the signs: boards in a warmer light, and the names stand on both sides
one("K.lit(ARC,(a+b)/2,3.0,-8.2,2.6,.40*lampk,()=>K.face('vc',K.jit(j%2?'#D9CBAA':'#D2C29E',.03),[[a,ySof(u),u],[b,ySof(u),u],[b,ySof(v),v],[a,ySof(v),v]]))}","for(let q=0;q<4;q++){const s=u+(v-u)*q/4,t=u+(v-u)*(q+1)/4;K.glow(PN,.30,()=>K.face('vc',K.jit(q%2?'#DCCEAE':'#C9B78F',.05),[[a,ySof(s),s],[b,ySof(s),s],[b,ySof(t),t],[a,ySof(t),t]]))}}")
one("K.box(K.dim(bg,.8),cx,y+.01,z-.03,w-.04,.59,.05,{e:.01});","K.box(K.dim(bg,.8),cx,y+.01,z-.03,w-.04,.59,.05,{e:.01});K.sub(cx,0,z-.058,Math.PI,0,0,()=>K.sign('gold',t,0,y,.004,.262,{pw:w,ph:.63,w:w-.28,sub,bg,slot,px:44}));")
# (old town) a street lamp two steps before him stood right in the middle of him: only those less than a step away stay
one("if(t<.02||t>(own==='walk'||own==='follow'?.8:1.02))return;","if(t<.02||t>(own==='walk'||own==='follow'?Math.max(.8,1-.9/Math.sqrt(L2)):1.02))return;")
# (old town) the bend of the ground lifted the cobbles through the paint of a crossing: a black speckled patch on the stripes at Maple Row
one("const L0=3.2,L1=5.3,y=.104,P=(t,u)","const L0=3.2,L1=5.3,y=.115,P=(t,u)")
# (old town and card look) a street tree grew through the table of the trivia night, its white twigs lay over the clock of PUBLIC MARKET; and the back of the question board stood as a dark green slab before the lens at the best corner of the town (Tuesday evenings)
one("V21.treeNo.push([132.5,25.3,1.5]);","V21.treeNo.push([132.5,25.3,1.5],[-38.8,7.8,.8]);")
one("box(.9,1.1,.06,'#2F3F3A',-41.6,1.1,8.2,g,false);box(.06,1.3,.4,'#6E412E',-41.6,.65,8.4,g,false)","box(.9,1.1,.06,'#2F3F3A',-36.7,1.1,8.1,g,false);box(.06,1.3,.4,'#6E412E',-36.7,.65,8.3,g,false)")
# (old town) the new street trees carry a mark `st` of their own: the preparing of folds took them for finished folds, threw an error in every picture and never came to the next tree
one("if(eyPr.st===undefined)eyPr=eyTree1(eyPr)}","if(!eyPr.parts)eyPr=eyTree1(eyPr)}")
# (fourth round, old town) hand in hand a post, a sign or a bin before Mocha counts like one before him
one("const inWay=(x,z,r,m)=>{const dx=x-V[0]","const inWay=(x,z,r,m)=>inWay1(x,z,r,m)||!!window.__hnd&&__hnd.way(x,z,r+.1,m),inWay1=(x,z,r,m)=>{const dx=x-V[0]")
# under the front roof of the market one looks up through the edge that thins out near the lens: the flower boxes above it were cleared away only from their middle up, their dark sides and undersides stood in the sky like cut blades
one("hw:10.4,hd:.46,y0:3.98,y1:4.95,op:0,","hw:10.4,hd:.46,y0:3.83,y1:4.95,op:0,")
# the chalk board of a shop right before the lens hid half of him: it steps aside like a bench
one("for(const i of d.chalk)diShow(i,n40);","for(const i of d.chalk)diShow(i,n40&&!(window.__cbN&&__cbN(d)));")
# hand in hand the leaf of a gate between the lens and the two is not drawn either
one("show=d.kind==='gate'||!!d.s.glass||op>.35;","show=d.kind==='gate'?!(window.__gtN&&__gtN(d)):!!d.s.glass||op>.35;")
# Krampus on the road stood before the two of them with fence and all: hand in hand he gives way like everybody else
one("id==='mocha'||id==='krampus'&&(()=>","id==='mocha'||id==='krampus'&&!(hand()&&CAM.cur&&/^hhi?$/.test(CAM.cur.owner))&&(()=>")
# the sign before the cabin has letters of its own: a thing like the others
one("thing(-23.65,-29.1,.95,","if(SEASON.snowy)for(const q of LKV.B){const r=Math.max(q.sx,q.sz);if(r>.4&&!TH.some(t=>Math.hypot(t.x-q.x,t.z-q.z)<.5))thing(q.x,q.z,r*.8,{hw:r*1.25,hd:r*1.25,f:0,y0:q.y-q.sy-.1,y1:q.y+q.sy*1.35,low:1})}thing(57.2,13.2,1.1,{hw:1.45,hd:1,y0:.1,y1:2.95});for(const x of [13.4,17.6])thing(x,31.4,1.1,{hw:1.6,hd:1.6,y0:.05,y1:7});thing(41,29.3,1.1,{hw:1.75,hd:1.5,y0:.1,y1:3.7});if(LKV.W&&SEASON.snowy)thing(LKV.W.cr[0],LKV.W.cr[2],1.1,{hw:3.6,hd:3.6,y0:.2,y1:8});thing(24.75,10.7,.3,{hw:5.95,hd:.4,y0:.08,y1:2.6,seg:5.6});thing(36.5,66.43,.9,{hw:1.6,hd:.3,y0:.05,y1:2.6});thing(-23.65,-29.1,.95,")
# in Mocha's own room (and in every other) the umbrella is closed
one("return(k==='rain'||k==='drizzle')&&!placeOf(YOU.x,YOU.z)","return(k==='rain'||k==='drizzle')&&!IN.on&&!placeOf(YOU.x,YOU.z)")
# the ends of four logs stuck through the snow on the roof of his cabin, four brown triangles
one("len=2*5*(CBR-y)/(CBR-CBH)-.2;if(len>.4)add(sx,y,0,len,","len=2*5*(CBR-y)/(CBR-CBH)-.72;if(len>.4)add(sx,y,0,len,")
# (what he carries himself never opens: the snowball in his hands was half smeared, half solid)
one("smoothstep(v2N+.05,v2N+.5,pd))',null,m)}},{id:'W'","smoothstep(v2N+.05,v2N+.5,pd))',m&&m.userData.v2s||null,m)}},{id:'W'")
# hand in hand: what is thin and stands between melts now, so the lens need not run from it. More weight on the two standing free of each other (he was gone behind Mocha for seconds)
one("-hhBlk(X,Z)*.42-cr*.5;if(G.mode==='travel'","-hhBlk(X,Z)*.15-cr*.3;if(G.mode==='travel'")
one("if(e<1)s-=(1-e)*(lb<la-.1?.95:.5);","if(e<1.2)s-=(1.2-e)*(lb<la-.1?1.15:.6);")
# a street lamp before Mocha is put away like one before him (hand in hand)
one("if(own==='talk'&&typeof TKW==='object'&&TKW)S.push([TKW.x,TKW.z,1.2]);","if(own==='talk'&&typeof TKW==='object'&&TKW)S.push([TKW.x,TKW.z,1.2]);if(own==='walk'&&window.__hnd&&__hnd.on)S.push([G.x,G.z,1.2]);")
# (bushes under snow lay as dark boulders between the lens and the two, for minutes: near the lens they go as a whole)
one("q.on=inWay(x,q.z,q.r,q.on?.3:0)?1:0;","q.on=inWay(x,q.z,q.r,q.on?.3:0)&&(!q.low||(x-V[0])*V[2]+(q.z-V[1])*V[3]<V[4]*.62+(q.on?.4:0)||Math.abs((x-V[0])*V[3]-(q.z-V[1])*V[2])<q.r*.95+.2+(q.on?.3:0))?1:0;")
# the big tree on Main Street filled half the picture while he passed behind it, he looked out of a round hole: it goes already when its branches hang before him
one("a>0&&a<L.h-1.2+m&&l<1.5+m}});eyThin.push(TT.P)","a>0&&a<L.h-1.2+m&&l<2.25+m}});eyThin.push(TT.P)")
# in the cafe he leaned against the wall and the door of the bakery behind it said that it is closed, again and again
one("if(a.kind==='you'){if(!walk)continue;if(doorLocked(d))","if(a.kind==='you'){if(!walk||IN.on&&(d.pid!==IN.pid||doorLocked(d)))continue;if(doorLocked(d))")
# two neighbours chat and he joins them: the second one stood right before him in the picture of the talk, because only what is nearer than the one he talks with counted
one("V[4]=h;V[5]=Math.tan","V[4]=V[6]=h;V[5]=Math.tan")
one("h=V[4];if(a<-1.2-m)return false;","h=V[4];if(a<-1.2-m)return false;if(V[6]>h+.1&&a>0&&a<V[6]-.55+m&&l<.42+.3*a/V[6]+m)return true;")
# (a long wall counts where the line from the lens to him goes through it, not halfway: he stood behind the garden wall of the library and one saw only the wall)
one("if(q.seg)x=clamp((V[0]+YOU.x)/2,q.x-q.seg,q.x+q.seg);","if(q.seg){const u=(q.z-V[1])/(YOU.z-V[1]||1e-3);x=clamp(V[0]+(YOU.x-V[0])*(u>0&&u<1?u:.5),q.x-q.seg,q.x+q.seg)}")
# whenever Mocha was away on a journey nothing at all stepped aside for him who walks alone: street lamps, posts, walls, neighbours stood before him (the lens asked for Mocha's journey also on foot)
one("P21R.on||G.mode==='trip'||eyScene())return 0;const o=CAM.cur&&CAM.cur.owner;","P21R.on||G.mode==='trip'&&camS.mode!=='walk'||eyScene())return 0;const o=CAM.cur&&CAM.cur.owner;")
one("function flLamp(){return FL.off||CAM.cur||IN.on||G.mode==='trip'?null:","function flLamp(){return FL.off||CAM.cur||IN.on||G.mode==='trip'&&camS.mode!=='walk'?null:")
# one could walk into the round tower at the back of Mocha's house, and the lens saw only its inside; and through the two firs in Wendell's garden
one("V21.treeNo.push([132.5,25.3,1.5],[-38.8,7.8,.8]);","V21.treeNo.push([132.5,25.3,1.5],[-38.8,7.8,.8]);V21.circ.push([56.6,36.5,3,'mk'],[13.4,31.4,.32,'mk'],[17.6,31.4,.32,'mk']);")
# snow in the light of a lamp was orange, at the lake one believed in a sand beach: what is white keeps its white, only a little of the lamp's gold
one("// (what is lit stays a little under the lamps themselves: a soft ceiling","${SEASON.snowy&&!m.userData.wk&&!m.userData.ppl&&!m.userData.ghost?'{float sw=smoothstep(.60,.80,min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)));tl=mix(tl,dot(tl,vec3(.38,.44,.18))*vec3(1.14,1.,.82),sw*.75);}':''}// (what is lit stays a little under the lamps themselves: a soft ceiling")
# where a lamp stood at his left and one at his right, a hard grey stripe ran down over his face: the steps of his own light ramp are wide and soft now, and its shade is lighter
one("A=new THREE.Color('#B796B2'),B=new THREE.Color('#E6CCD2')","A=new THREE.Color('#C6ABC2'),B=new THREE.Color('#EEDFE3')")
one("C.copy(A).lerp(B,e(.26,.42,u)).lerp(D,e(.44,.62,u))","C.copy(A).lerp(B,e(.08,.52,u)).lerp(D,e(.40,.92,u))")
# his knitted pullover was a barrel from chin to hem, his hands stuck out above it: a short knitted cape now, his hands come through it and half of the sheet is free
one("if(item==='sweater'){add(new THREE.LatheGeometry([V(.69,-.27),V(.68,-.1),V(.645,.12),V(.615,.34)],28),m,0,0,0);add(new THREE.TorusGeometry(.6,.055,8,28),m2,0,.34,0).rotation.x=Math.PI/2;add(new THREE.TorusGeometry(.68,.04,8,28),m2,0,-.27,0).rotation.x=Math.PI/2}","if(item==='sweater'){/* a small knitted shawl that lies ON his sheet (it stood off all round like a lampshade): ribs in the wool, a hem that hangs a little unevenly */const kn=(q,k)=>{const p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),u=Math.max(0,Math.min(1,(.4-y)/.3)),r=1+k*Math.cos(a*26)*(.35+.65*u);p.setX(i,x*r);p.setZ(i,z*r);p.setY(i,y+u*(.020*Math.sin(a*5+.6)+.012*Math.sin(a*3)))}q.computeVertexNormals();return q};add(kn(new THREE.LatheGeometry([V(.663,.085),V(.661,.12),V(.646,.19),V(.624,.28),V(.600,.37),V(.586,.41)],78),.011),m,0,0,0);add(kn(new THREE.TorusGeometry(.592,.034,8,40).rotateX(Math.PI/2),0),m2,0,.395,0,1,1.15,1);add(kn(new THREE.TorusGeometry(.662,.017,6,78).rotateX(Math.PI/2).translate(0,.09,0),.011),m2,0,0,0)}")
# things step aside also on the ice and while a snow person is built, and a bush under snow (a black boulder with a cap) and the paper lanterns round the lake also when they stand before Mocha only; bushes that touch each other go together, else half of one stays with cut edges
one("return !o||FLLAY[o]||SEATO.test(o)?1:0;","return !o||FLLAY[o]||SEATO.test(o)||/^(skate|snw[pmf]?)$/.test(o)?1:0;")
one("q.r*.95+.2+(q.on?.3:0))?1:0;","q.r*.95+.2+(q.on?.3:0))||window.__moW&&__moW(x,q.z,q.r,q.on?.35:0,q.low||q.gl!=null&&q.r===.3)?1:0;")
one("else if((!q.P||q.P.st<2)&&d<bd){bd=d;b=q}}if(!pr","else if((!q.P||q.P.st<2)&&d<bd){bd=d;b=q}}for(const q of TH)if(q.low&&q.on)for(const n of TH)if(n.low&&!n.on&&Math.hypot(n.x-q.x,n.z-q.z)<q.r+n.r+.7){n.on=1;if(!n.P)peel(n);THT.add(n)}if(!pr")
# smoke of a chimney right before the lens stood there as round grey discs
one("float d=max(.5,-mvPosition.z);vC=fcol;gl_PointSize=fcol.a<.003?0.:min(uMax,fsize*uScale/d);","float d=max(.5,-mvPosition.z);vC=fcol;if(fsize>.4)vC.a*=smoothstep(7.,17.,d);gl_PointSize=vC.a<.003?0.:min(uMax,fsize*uScale/d);")
# in the plane his hood went on and off in the rain: over every roof he counted as standing under it. Up there only the weather counts, and an umbrella would stick through the wing
one("const rn=youRainy(),ub=rn&&typeof youUmb==='function'&&!!youUmb();","let fl=0;try{fl=OTR.F.on?1:0}catch(e){}const rn=fl?/^(rain|drizzle)$/.test(WEATHER.kind):youRainy(),ub=!fl&&rn&&typeof youUmb==='function'&&!!youUmb();")
# the apron: a flat board stood off his belly like a blackboard. Now a cloth that lies round him, with round corners, a hem, a pocket and a loop round the neck
one("   case'apron':add(new THREE.BoxGeometry(.7,.72,.03),m,0,.02,.63).rotation.x=-.08;add(new THREE.TorusGeometry(.6,.025,6,28),m,0,.3,0).rotation.x=Math.PI/2;break;",
"""   case'apron':{const c=ds(color),c2=ds('#'+new THREE.Color(color).lerp(new THREE.Color('#fff4e0'),.34).getHexString()),cloth=(L,mt,n=12)=>{const P=[],I=[];L.forEach(([y,r,w],j)=>{for(let i=0;i<=n;i++){const a=(i/n*2-1)*w;P.push(Math.sin(a)*r,y,Math.cos(a)*r)}if(j)for(let i=0;i<n;i++){const o=(j-1)*(n+1)+i,q=o+n+1;I.push(o,o+1,q,o+1,q+1,q)}});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.setIndex(I);g.computeVertexNormals();return add(g,mt,0,0,0)};
    cloth([[-.37,.735,.40],[-.355,.735,.55],[-.31,.73,.65],[-.22,.718,.70],[-.02,.692,.70],[.07,.676,.66],[.13,.667,.52],[.17,.661,.42],[.34,.634,.37],[.37,.63,.33]],c);cloth([[-.385,.733,.38],[-.372,.741,.41],[-.355,.741,.56],[-.31,.736,.665],[-.27,.73,.69]],c2);cloth([[-.17,.722,.24],[-.15,.722,.28],[-.03,.706,.28],[-.015,.704,.28]],c2,5);
    {const t=add(new THREE.TorusGeometry(.612,.013,5,30),c,0,.355,0);t.rotation.x=Math.PI/2}break}""")
one(END,"// ==== V23 CARD BODY ====\n"+"\n".join(rd(*f.split('/')) for f in ['src/body.js', 'src/game.js', 'src/hands.js', 'src/say.js', 'src/seen.js', 'src/walk4.js', 'src/town5.js', 'src/town.js'])+"\n// ==== V23 CARD BODY END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 body ok')
