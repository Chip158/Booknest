# python3 lead-edit.py IN OUT : lead's edits on Krampus's town (apply again on the final one if it is not in there)
import sys
s=open(sys.argv[1],encoding='utf8').read()
a="const r=t0.apply(this,arguments);if(r||camS.mode!=='walk'||TK.open||YOU.seat||KR.on||!KR.o||!tkVis(KRC))return r;const p=KR.pos(),d=KR.dist();"
b="const r=t0.apply(this,arguments);if(camS.mode!=='walk'||TK.open||YOU.seat||KR.on||!KR.o||!tkVis(KRC)||r&&r.id==='krampus')return r;const p=KR.pos(),d=KR.dist();if(r){const c=CAST.find(q=>q.id===r.id),w=r.id==='mocha'?{x:G.x,z:G.z}:c&&c.obj?c.obj.getWorldPosition(new THREE.Vector3()):null;if(!w)return r;const al=(x,z)=>((x-YOU.x)*Math.sin(YOU.yaw)+(z-YOU.z)*Math.cos(YOU.yaw))/(Math.hypot(x-YOU.x,z-YOU.z)||1);if(al(p.x,p.z)<Math.max(.8,al(w.x,w.z)+.06))return r}"
assert s.count(a)==1,s.count(a)
open(sys.argv[2],'w',encoding='utf8').write(s.replace(a,b))
