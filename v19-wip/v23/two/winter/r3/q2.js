// the same by day at the shop side and "Roll it" with a fence behind (new game date), stones, market roof
await boot({hour:15.7,date:'2026-12-27',dsf:1,wait:1500,save:'new'});await sim(3);
log(await ev('JSON.stringify([SNW.L.map(b=>[+b.x.toFixed(1),+b.z.toFixed(1),b.r]),S.you.snw1||0])'));
await go(57.5,67.6,1.57);await sim(2);await fgrab();const t=await tag('Roll it',5);for(let i=0;i<5;i++){await sim(.7);await fgrab();log(await ev('JSON.stringify([+YOU.x.toFixed(1),+YOU.z.toFixed(1),!!SNW.cur,SNW.L.map(b=>[+b.x.toFixed(1),+b.z.toFixed(1),+b.r.toFixed(2)])])'))}
log('roll',await roll([[57,70],[58,74]],{film:10}));await fgrab();await go(-47.5,-10.8,0);await sim(3.5);await fgrab();log(await ev('LKX.at(-47.5,-10.8)'),JSON.stringify(await tags()));
await go(51,66.5,1.57);await sim(1);await fgrab();
log(await ev(`(()=>{const R=new THREE.Raycaster(),o=[];for(const [x,z] of [[49.6,65.9],[48.6,66.1],[49,65.5],[50.5,65.5],[47.5,65.6],[46.5,65.6]]){R.set(new THREE.Vector3(x,3,z),new THREE.Vector3(0,-1,0));const h=R.intersectObjects(scene.children,true).filter(h=>h.object.visible).slice(0,2);o.push([x,z,h.map(h=>[h.object.name,h.object.userData.batch,h.object.material&&h.object.material.name,h.object.material&&h.object.material.color&&h.object.material.color.getHexString(),+h.point.y.toFixed(3),h.object.parent&&h.object.parent.name].join('/'))])}return JSON.stringify(o)})()`));
log(await ev(`JSON.stringify([ACTS.filter(a=>/Reed/.test(a.doing||'')).map(a=>[a.p,a.s,a.at,a.doing]),(HOL&&0),FSH.RODS.map(r=>r.slice(0,2))])`));await fend('q2',6);
