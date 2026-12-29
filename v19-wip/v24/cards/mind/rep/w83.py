from pl import P
p=P();r=p.r
r("nmesh_=(x,y,z,R)=>{const L=[];","nmesh_=(x,y,z,R)=>{const L=[],Cs=new Set(CAST.map(c=>c.obj));/* (people walk on, and HAP.clear knows them) */")
r("if(p===mocha||p===visitor)return;L.push(o)","if(p===mocha||p===visitor||Cs.has(p))return;L.push(o)")
r("L.push([sc(y)+k*.035,y])}L.sort((p,q)=>p[0]-q[0]);","L.push([sc(y)+k*.035,y,k])}L.sort((p,q)=>p[0]-q[0]);\n /* a heap of snow before the two of them: only seen by real rays (one test; all the others only when that one is not free) */if(!P&&full&&L[0])tr(()=>{const N=nmesh_(mx,0,mz,D*.7),gy=navFloor(mx,mz)||0;if(!N.length)return;const w=q=>{const y=q[1],X=mx+Math.sin(y)*D,Z=mz+Math.cos(y)*D,Y=gy+1.12+Math.sin(Math.min(.3,c.pitch||.2))*D;let v=0;for(const m of [mocha.position,YOU]){v+=.9*rays_(N,X,Y,Z,[[m.x,gy+1.15,m.z]])+.5*rays_(N,X,Y,Z,[[m.x,gy+.4,m.z]])}return v};if(!w(L[0]))return;const K=L.filter(q=>!(q[2]&1));for(const q of K)q[0]+=w(q);K.sort((p,q)=>p[0]-q[0]);L.length=0;L.push(...K)});")
p.w()
