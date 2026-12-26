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
# sixth round: the thing in the window that carries what is for sale was a bare white block on the floor (big in the picture of the cafe): it is a small wooden crate with a lid now, in every shop
one(" plinth(g,L,D,o,S){"," wstand(g,L,D,o,S){const h=o.h||.55,c=o.col||'#8E6344',d=o.col?o.col:'#6E4A32',H=h-.09;box(L-.09,H,D-.09,'#33231A',0,H/2+.03,0,g);for(const x of[-1,1])for(const z of[-1,1])box(.06,h-.04,.06,d,x*(L/2-.03),(h-.04)/2,z*(D/2-.03),g,false);for(let i=0;i<3;i++){const y=.115+i*.158;for(const x of[-1,1]){box(L-.1,.118,.03,c,0,y,x*(D/2-.02),g,false);box(.03,.118,D-.1,c,x*(L/2-.02),y,0,g,false)}}box(L+.07,.045,D+.07,o.col||'#A97B52',0,h-.0225,0,g);S.push([0,h,0,o.surf||'table',L*.9,D*.9])},\n plinth(g,L,D,o,S){")
one("lyPut(p,R,'plinth',x,zf-.28,Math.PI,.62,.46,{h:.55,col:L.winCol||'#e7d8c3',surf:'window'},{win:1})","lyPut(p,R,'wstand',x,zf-.28,Math.PI,.62,.46,{h:.55,col:L.winCol,surf:'window'},{win:1})")
# the words under the film ran out of the picture on both sides on a phone held upright: two short lines in the middle
one("g.fillStyle='rgba(0,0,0,.65)';g.fillRect(0,H-30,W,30);g.fillStyle='#fff';g.font='italic 13px Georgia,serif';g.textAlign='center';g.fillText(sc[si].slice(0,52),W/2,H-11)}","{const L=[''];for(const w of String(sc[si]).slice(0,80).split(' ')){const l=L.length-1;if(L[l]&&L[l].length+w.length>26&&l<2)L.push(w);else L[l]+=(L[l]?' ':'')+w}const h=12+L.length*15;g.fillStyle='rgba(0,0,0,.65)';g.fillRect(0,H-h,W,h);g.fillStyle='#fff';g.font='italic 13px Georgia,serif';g.textAlign='center';L.forEach((t,i)=>g.fillText(t,W/2,H-h+17+i*15))}}")
# and the projector hung on its rods in the middle of the screen: it hangs under the ceiling
one("inLate(p,0,1.7,0,()=>{const y=4.55;for(const s of [-1,1])K.cyl('#2A2A30',s*.3,y+2.3,.15,.025,4.0,{n:6});","inLate(p,0,2.6,0,()=>{const y=(p.h||8)-1.15;for(const s of [-1,1])K.cyl('#2A2A30',s*.3,y+.7,.15,.025,.9,{n:6});")
# (seventh round) the cinema: above the screen hung a black band up to the bare ceiling: a pleated curtain now. And who looks from the stage at the two of them saw a black hole behind them: there is a wall with the double door, seen from inside only (its faces look into the room)
one(" // popcorn\n inLate(p,-7.3,4.5,0,"," "+rd('6-cine.js')+"\n // popcorn\n inLate(p,-7.3,4.5,0,")
# the light of the projector still began where the projector hung before, and as a glassy cone with eight corners it lay right over the film: it comes from the lens of the projector, is round, and fades away when one looks along it
one("new THREE.ConeGeometry(3.0,1,16,1,true)","new THREE.ConeGeometry(2.5,1,40,1,true)")
one("{const a=V3(0,4.9,.95),b=V3(0,5.4,zb+.3),d=b.clone().sub(a),L=d.length();beam.scale.y=L;beam.position.copy(a).addScaledVector(d,.5);beam.quaternion.setFromUnitVectors(V3(0,-1,0),d.normalize())}","{const a=V3(0,(p.h||8)-.8,1.85),b=V3(0,5.4,zb+.3),d=b.clone().sub(a),L=d.length();beam.scale.y=L;beam.position.copy(a).addScaledVector(d,.5);beam.quaternion.setFromUnitVectors(V3(0,-1,0),d.normalize());const w=V3(0,0,0),v=V3(0,0,0);let o=0;beam.onBeforeRender=(r,s,c)=>{const m=beam.material;c.getWorldDirection(v);w.set(0,1,0).transformDirection(beam.matrixWorld);const k=Math.abs(w.x*v.x+w.z*v.z)/(Math.hypot(w.x,w.z)*Math.hypot(v.x,v.z)||1);o=m.opacity;m.opacity*=clamp((.85-k)/.3,0,1)};beam.onAfterRender=()=>{beam.material.opacity=o}}")
# "Decorate": "Nothing here yet" stood under a room with eight pieces in it, and not a word that one may take hold of them
one("${inv.length?'':'Nothing here yet. Evergreen Home &amp; Hearth and Second Story Thrift sell furniture; your buys wait in storage.'}","${inv.length?'':(D.L&&D.L.length?'Take hold of a piece to move it. ':'')+'Nothing waits in storage. What you buy at Evergreen Home &amp; Hearth or Second Story Thrift lies here, and you drag it into the room.'}")
one(END,"// ==== V23 CARD ROOMS ====\n"+"\n".join(rd(*f.split('/')) for f in ['1-light.js', '2-rooms.js', '3-more.js', '4-home.js', '5-lens.js'])+"\n// ==== V23 CARD ROOMS END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 rooms ok')
