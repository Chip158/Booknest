(()=>{const R={};for(const p of PLACES){if(!V21.front[p.id]&&p.id!=='library')continue;const D=DOORS.find(q=>q.pid===p.id&&!q.back),bad=[];let lane=0;
 // the way to the door, .45 round, from 5.5 out to the wall; how wide it is free 1 unit before the door
 for(let t=5.5;t>.3;t-=.25){const h=COL.hit(D.wx+D.nx*t,D.wz+D.nz*t,.42);if(h)bad.push([+t.toFixed(2),h])}
 for(const s of [-1,1])for(let k=0;k<4;k+=.1){if(COL.hit(D.wx+D.nx*1-D.nz*k*s,D.wz+D.nz*1+D.nx*k*s,.3)){lane+=k;break}}
 // racks reachable, and the crossing along the pavement in front of the front (3.4 out) is free
 const r=RACKS.find(q=>q.pid===p.id);let rk=null;if(r){const s=[];for(const R0 of RACKS)if(R0!==r&&Math.hypot(R0.x-r.x,R0.z-r.z)<1.2)s.push(R0.pid);rk=[+r.x.toFixed(1),+r.z.toFixed(1),COL.hit(r.px,r.pz,.3),s.join()]}
 let pav=0;for(let k=-p.w/2;k<=p.w/2;k+=.4){const q=toWorld(p,k,p.d/2+4.3);if(COL.hit(q.x,q.z,.35))pav++}
 R[p.id]={bad,lane:+lane.toFixed(1),rack:rk,pav}}return JSON.stringify(R).replace(/\},/g,'},\n')})()
