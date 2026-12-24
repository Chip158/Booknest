#!/usr/bin/env python3 -I
# apply.py: before.html + tests/lm-a.js (block A) + tests/lm-b.js (block B) + owned-line edits -> index.html
import sys,re
import os
D='/tmp/v21/landmarks5/'
BASE='/tmp/v21/base/index.html'
OUT=sys.argv[1] if len(sys.argv)>1 else D+'index.html'
s=open(BASE,encoding='utf8').read()
A=open(D+'tests/lm-a.js',encoding='utf8').read().strip('\n')
B=open(D+'tests/lm-b.js',encoding='utf8').read().strip('\n')
def put(mark,body):
    global s
    a='// ==== V21 LANDMARKS %s ===='%mark
    i=s.index(a);j=s.index('\n',i)
    e='// ==== V21 LANDMARKS %s END ===='%mark
    k=s.index(e)
    assert k>j
    s=s[:j+1]+body+'\n'+s[k:]
put('A',A);put('B',B)
n_edits=0
def rep(old,new,cnt=1):
    global s,n_edits
    c=s.count(old)
    assert c==cnt,('count',c,old[:80])
    s=s.replace(old,new);n_edits+=1
# --- owned lines ---
# ferry and sails: the old four-block ferry goes; the new boat is built in block A (LM.ferry) and the dock stops at the ramp
rep("const ferry=new THREE.Group();{box(5,1.6,16,'#f4f1ea',0,.8,0,ferry);box(4.6,1.6,10,'#3f7f5a',0,2.4,0,ferry);box(4.2,1.4,7,'#f4f1ea',0,3.9,0,ferry);cyl(.5,.5,2,'#3f7f5a',0,5.4,0,ferry,8);const fl=glow('#fff3c8',6,.4);fl.position.y=4;ferry.add(fl)}",
    "const ferry=new THREE.Group();try{LM.boat(ferry)}catch(e){console.error('LM boat',e)}// v21 landmarks: the boat is LM.boat")
rep("const FERRY={dockX:-92,dockZ:46,farX:-300,period:90};","const FERRY={dockX:-104.5,dockZ:46,farX:-300,period:90};")
# old quay benches (box planks) go: kit benches along the promenade instead
rep("for(let z=-60;z<=50;z+=14){box(2.6,.25,.9,'#8a6a4a',-55.5,1,z);box(2.6,.9,.2,'#8a6a4a',-55.1,1.5,z)}\n","")
# rail posts: the promenade rail is drawn by LM (posts, two bars, a wooden top)
rep("for(let i=0;i<N;i++){d.position.set(-60.3,1.2,-95+i*3);d.updateMatrix();im.setMatrixAt(i,d.matrix)}im.castShadow","for(let i=0;i<N;i++){d.position.set(-60.3,-9,-95+i*3);d.scale.setScalar(.001);d.updateMatrix();im.setMatrixAt(i,d.matrix)}im.visible=false;im.castShadow")
# promenade benches, Needle deck seats and the lift rail (b11Props): LM adds its own seats in block B
rep("  for(const z of [-96,-66,-55,-45,-6,1,24,31,37]){B(W,-59.6,z,-Math.PI/2);seatAdd('promenade',-59.6,z,-Math.PI/2,'water')}\n","  LM.seats1();\n")
rep("  for(const sx of [-1,1]){const q=toWorld(nd,sx*2.9,3.6),ry=Math.atan2(sx*2.9,3.6),g=pbG(q.x,q.z,ry);g.position.y=nd.deckY+1.45;W.add(g);B(g,0,0,0);seatAdd('needle',q.x,q.z,ry,'sky',{tag:'deck',y0:nd.deckY+1.45,b:0})}\n","")
rep("  {const q=toWorld(nd,.92,1.6),g=pbG(q.x,q.z,Math.atan2(.5,.866));W.add(g);box(.22,nd.deckY,.12,'#c8c2b6',0,nd.deckY/2+.5,0,g,false)}\n","")
# camera boxes of the landmarks
rep("    if(k==='needle'){flBox(F.x,F.z,0,2.3,2.3,0,38,p);flBox(F.x,F.z,.785,4.9,4.9,38.6,44,p);flBox(F.x,F.z,0,4.9,4.9,38.6,44,p);continue}",
    "    if(k==='needle'){LM.camNeedle(p,F);continue}")
rep("    if(k==='lighthouse'){flBox(F.x,F.z,0,2.9,2.9,0,20.2,p);flBox(F.x,F.z,0,1.7,1.7,20.2,24.8,p);continue}",
    "    if(k==='lighthouse'){LM.camLight(p,F);continue}")
rep("    if(k==='conservatory'){flBox(F.x,F.z,a,F.hw,F.hd,0,4.6,p);flBox(F.x,F.z,a,F.hw*.72,F.hd*.72,4.6,9,p);continue}",
    "    if(k==='conservatory'){LM.camCons(p,F);continue}")
rep("  flBox(-69,46,0,2.05,2.55,0,4.45);// the ferry ticket booth","  LM.camDock();// the ferry ticket hut")
rep("  flBox(122,-46,0,4,8,4.9,6.1);flBox(122,-53.3,0,4,.85,0,6);flBox(122,-38.7,0,4,.85,0,6);flBox(122,-46,0,2.3,2.8,0,4.6);// the troll and his bridge","  LM.camTroll();// the troll and his bridge")
rep(" flPeel({id:'booth',x:-69,z:46,hw:2.7,hd:2.9,y0:.75,y1:6,op:.16,want:(x,y,z)=>Math.abs(x+69)<2.6&&Math.abs(z-46)<3.1&&y<6});",
    " flPeel({id:'booth',x:LM.HUT[0],z:LM.HUT[1],hw:2.95,hd:2.6,y0:.75,y1:6,op:.16,want:(x,y,z)=>Math.abs(x-LM.HUT[0])<2.6&&Math.abs(z-LM.HUT[1])<2.4&&y<6||LM.mid(x,z,LM.HUT[0],LM.HUT[1],2.9,2.35,4.2)});")
# fsWheel / fsFerry / fsBeacons
rep("function fsWheel(dt){const wl=byId.wheel;wl.wheel.rotation.x+=dt*.08;wl.gond.forEach(g=>{const a=g.userData.a;g.position.set(.6,Math.sin(a)*13,Math.cos(a)*13);g.rotation.x=-wl.wheel.rotation.x})}",
    "function fsWheel(dt){const wl=byId.wheel;wl.wheel.rotation.x+=dt*.08;const R=wl.R0||13;wl.gond.forEach(g=>{const a=g.userData.a;g.position.set(.6,Math.sin(a)*R,Math.cos(a)*R);g.rotation.x=-wl.wheel.rotation.x})}")
rep("function fsBeacons(){byId.needle.tip.material.opacity=(.5+Math.sin(T*3)*.5)*(.3+nightAmt*.7);\n  byId.lighthouse.beam.material.opacity=(.4+Math.sin(T*2)*.3)*(.3+nightAmt*.7)}",
    "function fsBeacons(){byId.needle.tip.material.opacity=(Math.sin(T*3)>.55?1:.12)*(.3+nightAmt*.7);\n  byId.lighthouse.beam.material.opacity=(.55+Math.sin(T*2)*.2)*(.15+nightAmt*.85);try{LM.beat()}catch(e){}}")
# the Fogwell: condoB keeps only the table of units and their light slots (FOGWELL.cells / .light, B16, B39); its face is LM.fog
i=s.index("function condoB(p,grp){");j=s.index("FOGWELL.light=(unit,on)")
s=s[:i]+"function condoB(p){const F=FOGWELL,FH=4.4,ug=p.w/4,rr=seeded(4242);F.p=p;F.c=F;F.lit={};F.cells.length=0;for(let f=1;f<5;f++)for(let u=0;u<4;u++)for(let k=0;k<2;k++)F.cells.push({unit:(f+1)+'ABCD'[u],floor:f+1,k,lx:-p.w/2+ug*u+ug*(k?.72:.28),ly:f*FH+FH*.5});for(const q of F.cells){if(!q.k)F.lit[q.unit]=rr()<.5;q.slot=wltSlot('fogwell:'+q.unit+(q.k?'b':'a'))}wltSlot('fogwell:lobby')}// v21 landmarks: the face is LM.fog; this keeps the units and their slots\n"+s[j:]
n_edits+=1
# wheel ride camera: the plane is turned by LM.WT (approved)
rep("g.y=Math.atan2(Math.cos(w.ry),-Math.sin(w.ry))-.4;","g.y=Math.atan2(Math.cos(w.ry),-Math.sin(w.ry))-.4+LM.WT;")
# boarding the ferry through the tunnel (approved): only the way there changes
rep("else if(r==='ferryq'){if(ferryPh()<.08){const fx=ferry.position.x,fz=ferry.position.z+3,dx=fx-G.x,dz=fz-G.z,d=Math.hypot(dx,dz);G.vx=dx/Math.max(d,.01)*Math.min(6,d*3);G.vz=dz/Math.max(d,.01)*Math.min(6,d*3);if(d<1.4)G.ride='ferry'}",
    "else if(r==='ferryq'){const q=LM.board(),ph=ferryPh();if(ph<.05||q.in||ph<.09&&G.x<FERRY.dockX+28){G.vx=(q.x-G.x)/Math.max(q.d,.01)*q.v;G.vz=(q.z-G.z)/Math.max(q.d,.01)*q.v;if(q.in&&(q.d<1||ph>.095))G.ride='ferry'}")
rep("else if(a.bd){const fx=ferry.position.x,fz=ferry.position.z+3,k=Math.min(1,dt*2.5);G.x+=(fx-G.x)*k;G.z+=(fz-G.z)*k;a.face={x:fx-10,z:fz};if(Math.hypot(fx-G.x,fz-G.z)<1.6||ph>.1)",
    "else if(a.bd){const q=LM.board(),k=Math.min(1,q.v*dt/Math.max(q.d,.01));G.x+=(q.x-G.x)*k;G.z+=(q.z-G.z)*k;a.face={x:q.x-10,z:q.z};if(q.in&&q.d<1||ph>.1)")
# the old ticket hut (PLAN 9: owned here, "the hut moves to z +5"): it was never taken away and stood inside the new one, on the spot where Mocha waits
i=s.index("// the ferry's waiting room was one bare box");e="}}catch(e){PXL.err='ferry:'+e.message}\n";j=s.index(e,i)+len(e)
assert 2400<j-i<4500,j-i
s=s[:i]+s[j:];n_edits+=1
# the station's fading canopy took a strip of the brick wall with it (approved line)
rep("hw:15.3,hd:2.8,y0:4.3,y1:5.3,op:.13","hw:15.3,hd:2.45,y0:4.3,y1:5.3,op:.13")
# the Needle's deck lid: only what is over the glass, so benches and posts stay whole
rep("flPeel({id:'deck',x:6,z:-72,hw:7.3,hd:7.3,y0:41.55,","flPeel({id:'deck',x:6,z:-72,hw:7.3,hd:7.3,y0:43.5,")
open(OUT,'w',encoding='utf8').write(s)
print('ok edits',n_edits,'A',len(A),'B',len(B))
