# python3 -I edits.py IN OUT : V23 card "rooms". Every old line is replaced exactly once; the own block goes directly before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('rooms: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
rd=lambda *p:open(os.path.join(H,*p),encoding='utf8').read().strip()
END="BOOT.done();// V20 speed: all is built, the clock may run"
# 1 five more shared numbers of the light patch 'T' (no new program: every toon material has this patch already)
one("tlS:{value:new THREE.Vector4(0,0,-1,0)},tlH:{value:new THREE.Color()}},","tlS:{value:new THREE.Vector4(0,0,-1,0)},tlH:{value:new THREE.Color()},\n  // V23 room light: the picture in the window plane | the frame of that plane (x, z, cos, sin) | the way of the light, the plane | the piece of the plane in the picture | colour, strength | after dark: people in a room keep their faces\n  tlP:{value:null},tlR:{value:new THREE.Vector4(0,0,1,0)},tlD:{value:new THREE.Vector4(.3,-.3,-1,5)},tlN:{value:new THREE.Vector4(-5,.1,0,.14)},tlF:{value:new THREE.Vector4(1,1,1,0)},tlE:{value:new THREE.Vector3(1,1,1)}},")
one("LUM.U.tlT.value=t;LUM.P.lmB.value=t;LUM.t0=t}","LUM.U.tlT.value=t;LUM.U.tlP.value=t;LUM.P.lmB.value=t;LUM.t0=t}")
# 2 the light itself: each point looks back along the light to the window and reads there how much comes in; the sun's own shadow map keeps out what stands in the way
one("uniform vec4 tlS;uniform vec3 tlH;varying vec3 vTl;\\n'+sh.fragmentShader.replace(a,a+`\n","uniform vec4 tlS;uniform vec3 tlH;uniform sampler2D tlP;uniform vec4 tlR;uniform vec4 tlD;uniform vec4 tlN;uniform vec4 tlF;uniform vec3 tlE;varying vec3 vTl;\\n'+sh.fragmentShader.replace(a,a+`\n"+rd('light.glsl').replace('\\','\\\\')+"\n")
# 2b A FAULT OF v22: the lights that walk (Mocha's glow, the lantern on his pack, the tram) lit nothing: height and depth were swapped in the distance
one("vec3 d=vec3(vTl.x-tlM[i].x,vTl.z-tlM[i].y,vTl.y-tlM[i].z);","vec3 d=vTl-tlM[i].xyz;")
# the town hall has its runner: the old rug under it and the doormat lay over each other
one("function inRug(p,R,L){if(!L.rug)return;","function inRug(p,R,L){if(!L.rug||p.id==='townhall')return;")
# 3 the old three glass wedges by the front wall are gone: the real light does it
a=s.index("  // sunbeams: day, a cutaway open, not heavy weather\n");b=s.index("col.fill(0,bo,bo+54);\n",a)+len("col.fill(0,bo,bo+54);\n")
if b-a>2200:raise SystemExit('rooms: beams')
s=s[:a]+s[b:]
a=s.index("for(let k=0;k<20;k++){const i=66+k;if(F.beam<.02||!bp)");b=s.index("Z[i]=.06;pany=true}",a)+len("Z[i]=.06;pany=true}")
if b-a>700:raise SystemExit('rooms: beam dust')
s=s[:a]+"for(let i=66;i<86;i++)C[i*4+3]=0;"+s[b:]
# behind the shelf of the cafe one saw a tuft of his hair for a minute: when he has settled and one of the three looks at him is blocked, the room is seen from the other side (before: two of three)
one("if(flRays(P,s,y,yo+F.a,F.p0+F.p)<2){R.i=-1;return null}","if(flRays(P,s,y,yo+F.a,F.p0+F.p)<(IN.who==='mocha'?2:1)){R.i=-1;return null}")
one(END,"// ==== V23 CARD ROOMS ====\n"+"\n".join(rd(*f.split('/')) for f in ['1-light.js', '2-rooms.js', '3-more.js', '4-home.js', '5-lens.js'])+"\n// ==== V23 CARD ROOMS END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 rooms ok')
