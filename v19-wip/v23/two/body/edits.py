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
one("  TK.mb=best.mb;TK.shot=best;return best}","  if(best.hit)for(const [b,e] of [[a,-1],[a+Math.PI,1]])for(const o of [.15,.3,.53,.7,.9,1.05,-.12,-.28,-.6])tryC(b+e*o,p?.4:.25,dist,.4+Math.abs(o-.6)*.6);\n  TK.mb=best.mb;TK.shot=best;return best}")
one(END,"// ==== V23 CARD BODY ====\n"+"\n".join(rd(*f.split('/')) for f in ['src/body.js', 'src/game.js', 'src/hands.js', 'src/say.js', 'src/seen.js', 'src/town.js'])+"\n// ==== V23 CARD BODY END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 body ok')
