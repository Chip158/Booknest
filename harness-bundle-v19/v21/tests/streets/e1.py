p='/tmp/v21/streets/src/a.js';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
rep(""" const pr=[[0,0],[.27,0],[.27,.12],[.2,.22],[.17,.42],[.12,.58],[.105,.9],[.085,3.55],[.12,3.6],[.12,3.68],[.08,3.76],[.07,4.3],[.11,4.36],[.11,4.42],[.05,4.44],[0,4.45]].map(([r,y])=>new THREE.Vector2(r,y));
 const post=new THREE.LatheGeometry(pr,8),arm=new THREE.CylinderGeometry(.045,.045,1.12,6);arm.rotateZ(Math.PI/2);arm.translate(0,3.86,0);const parts=[post,arm];
 for(const s of [-1,1]){const c=new THREE.CylinderGeometry(.1,.06,.09,8);c.translate(s*.56,3.95,0);parts.push(c);const k=new THREE.CylinderGeometry(.03,.045,.32,6);k.rotateZ(s*.9);k.translate(s*.28,3.72,0);parts.push(k)}
 const gl=[];for(const [x,y] of [[0,4.66],[-.56,4.2],[.56,4.2]]){const g=new THREE.SphereGeometry(.21,8,6);g.translate(x,y,0);gl.push(g);const t=new THREE.CylinderGeometry(.035,.035,.06,6);t.translate(x,y+.22,0);gl.push(t)}""",
""" // critic: 688 -> about 330 triangles a lamp (11 lamps, all drawn in every view, posts also in the shadow pass); the globes are unlit, so 7 x 4 still reads round
 const pr=[[.27,0],[.27,.12],[.17,.3],[.12,.58],[.1,.9],[.085,3.55],[.12,3.62],[.08,3.76],[.07,4.3],[.11,4.38],[.04,4.44],[0,4.45]].map(([r,y])=>new THREE.Vector2(r,y));
 const post=new THREE.LatheGeometry(pr,6),arm=new THREE.CylinderGeometry(.045,.045,1.12,5,1,true);arm.rotateZ(Math.PI/2);arm.translate(0,3.86,0);const parts=[post,arm];
 for(const s of [-1,1]){const c=new THREE.CylinderGeometry(.1,.06,.09,6,1,true);c.translate(s*.56,3.95,0);parts.push(c);const k=new THREE.CylinderGeometry(.03,.045,.32,4,1,true);k.rotateZ(s*.9);k.translate(s*.28,3.72,0);parts.push(k)}
 const gl=[];for(const [x,y] of [[0,4.66],[-.56,4.2],[.56,4.2]]){const g=new THREE.SphereGeometry(.21,7,4);g.translate(x,y,0);gl.push(g);const t=new THREE.CylinderGeometry(.035,.035,.06,4,1,true);t.translate(x,y+.22,0);gl.push(t)}""")
rep("""  const nb=rain?6:7,step=5.4/nb;for(let i=0;i<nb;i++){const u0=-2.7+i*step+(rain?.04:.14),u1=-2.7+(i+1)*step-(rain?.04:.14);q4(rain?J(RB[i],.04):J('#EAD9B8',.04),L0+.12,L1-.12,u0,u1,y+.0015)}}""",
"""  // critic: the rainbow's six bands run kerb to kerb, the way you walk (as on Capitol Hill), not stacked like a zebra
  if(rain){const st=(L1-L0-.1)/6;for(let i=0;i<6;i++)for(const [u0,u1] of [[-2.75,-.92],[-.92,.92],[.92,2.75]])q4(J(RB[i],.04),L0+.05+i*st,L0+.05+(i+1)*st,u0,u1,y+.0015)}
  else{const nb=7,step=5.4/nb;for(let i=0;i<nb;i++){const u0=-2.7+i*step+.14,u1=-2.7+(i+1)*step-.14;q4(J('#EAD9B8',.04),L0+.12,L1-.12,u0,u1,y+.0015)}}}""")
rep("['petstore',2,1]","['petstore',2,0]")
open(p,'w',encoding='utf8').write(s)
print('ok')
