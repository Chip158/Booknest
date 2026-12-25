# python3 -I edits.py IN OUT : V23 sample "room light": the light of the street in every room. Two small edits of shared lines + one block
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
H=os.path.dirname(os.path.abspath(__file__))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('roomlight: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
# 1 five more shared numbers of the light patch 'T' (no new program: every toon material has this patch already)
one("tlS:{value:new THREE.Vector4(0,0,-1,0)},tlH:{value:new THREE.Color()}},","tlS:{value:new THREE.Vector4(0,0,-1,0)},tlH:{value:new THREE.Color()},\n  // V23 room light: the picture in the window plane | the frame of that plane (x, z, cos, sin) | the way of the light, the plane | the piece of the plane in the picture | colour, strength\n  tlP:{value:null},tlR:{value:new THREE.Vector4(0,0,1,0)},tlD:{value:new THREE.Vector4(.3,-.3,-1,5)},tlN:{value:new THREE.Vector4(-5,.1,0,.14)},tlF:{value:new THREE.Vector4(1,1,1,0)}},")
one("LUM.U.tlT.value=t;LUM.P.lmB.value=t;LUM.t0=t}","LUM.U.tlT.value=t;LUM.U.tlP.value=t;LUM.P.lmB.value=t;LUM.t0=t}")
# 2 the light itself: each point looks back along the light to the window and reads there how much comes in; the sun's own shadow map keeps out what stands in the way
one("uniform vec4 tlS;uniform vec3 tlH;varying vec3 vTl;\\n'+sh.fragmentShader.replace(a,a+`\n","uniform vec4 tlS;uniform vec3 tlH;uniform sampler2D tlP;uniform vec4 tlR;uniform vec4 tlD;uniform vec4 tlN;uniform vec4 tlF;varying vec3 vTl;\\n'+sh.fragmentShader.replace(a,a+`\n"+open(os.path.join(H,'light.glsl'),encoding='utf8').read().strip().replace('\\','\\\\')+"\n")
# 2b A FAULT OF v22: the lights that walk (Mocha's glow, the lantern on his pack, the tram) lit nothing: height and depth were swapped in the distance
one("vec3 d=vec3(vTl.x-tlM[i].x,vTl.z-tlM[i].y,vTl.y-tlM[i].z);","vec3 d=vTl-tlM[i].xyz;")
# 3 the old three glass wedges by the front wall rest while the real light is on
one("beamOn=!lowQ&&bp&&RIG.cut","beamOn=!lowQ&&!F.nb&&bp&&RIG.cut")
one("BOOT.done();// V20 speed",open(os.path.join(H,'block.js'),encoding='utf8').read().rstrip()+"\nBOOT.done();// V20 speed")
open(sys.argv[2],'w',encoding='utf8').write(s)
