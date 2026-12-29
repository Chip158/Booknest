#!/usr/bin/env python3
# V23 people in pieces, the town's half: python3 -I edits.py IN OUT (kit.py is the half inside the people kit)
import sys
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
# behind the black of a door: more pieces, as much work as before
one("for(let i=0;i<3&&WKIT.WKQ.length&&performance.now()-t0<45;i++)WKIT.wkTick(true);return}","for(let i=0;i<14&&WKIT.WKQ.length&&performance.now()-t0<45;i++)WKIT.wkTick(true);return}")
# he walks and nobody is waited for: a body that was begun is finished in small pieces, a new one is begun every three seconds as before
one("&&!need()){if(t<3)return;","&&!need()){if(t<3&&!(WKIT['WKJ']&&WKIT['WKJ'].j))return;")
# the passers-by are cut from the same bodies: their first cut in pieces too
one("const keep=Q.splice(0);try{q.bn=0;q.bf=0;q.L.qf=d;Q.push(u);WKIT.wkTick(1);const G=u.lod1.geometry","const J=WKIT['wkJobG'],keep=J?[]:Q.splice(0);try{q.bn=J?1:0;q.bf=0;q.L.qf=d;if(J)yield*J(u,0);else{Q.push(u);WKIT.wkTick(1)}const G=u.lod1.geometry")
one("lv.push({b,n,ix,F:q.Ff,aF:o.aF})}finally{Q.length=0;","lv.push({b,n,ix,F:q.Ff,aF:o.aF})}finally{if(!J)Q.length=0;")
# the snow's height map: one triangle of the lawn covers the whole town (920,000 squares), that alone was a stop of 30 to 80 ms. Now it may pause after every eighth row and after 64 triangles, and goes on in the same triangle; the finished map is the same
one("for(let c=0;c<1800&&G.j<n;c++,G.j+=3){","for(let c=0;c<1800&&G.j<n&&((c&63)||performance.now()-t0<3);c++,G.j+=3){")
one("for(let zi=z0;zi<=z1;zi++)for(let xi=x0;xi<=x1;xi++){const px=(xi+.5)*G.C-G.O-V[0]","const zs=G.zi||z0;G.zi=0;for(let zi=zs;zi<=z1;zi++){if(x1-x0>60&&zi>zs&&!(zi&7)&&performance.now()-t0>3){G.zi=zi;G.ms+=performance.now()-t0;return false}for(let xi=x0;xi<=x1;xi++){const px=(xi+.5)*G.C-G.O-V[0]")
one("if(A[k]<q){A[k]=q;K[k]=cd}}}\n    if(G.j>=n)","if(A[k]<q){A[k]=q;K[k]=cd}}}}\n    if(G.j>=n)")
# Tamarack is copied once to make his colours ready; three.js wrote everything he carries (his whole body) out as text for that: 30 to 50 ms for nothing
one("const q=TAM.obj.clone();","const U=[];TAM.obj.traverse(o=>{U.push([o,o.userData]);o.userData={}});let q;try{q=TAM.obj.clone()}finally{for(const [o,u] of U)o.userData=u}")
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 people ok')
