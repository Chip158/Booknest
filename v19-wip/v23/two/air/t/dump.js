JSON.stringify({P:PLACES.map(p=>({id:p.id,x:p.x,z:p.z,w:p.w,d:p.d,h:p.h,up:p.up,kind:p.kind})),pier:PIERS.map(p=>p.slice()),T:[TOWNTREE.x,TOWNTREE.z]})
