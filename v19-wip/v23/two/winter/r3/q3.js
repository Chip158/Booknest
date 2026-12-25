await boot({hour:19.05,date:'2026-12-28',dsf:1,wait:1500});
log(await ev(`(()=>{const o=[];for(let x=-60;x>=-78;x-=1){let a=null,b=null;for(let z=0;z<34;z+=.2){const w=walkable(x,z)&&!COL.hit(x,z,.3);if(w&&a===null)a=z;if(w)b=z}o.push([x,a&&+a.toFixed(1),b&&+b.toFixed(1),+navFloor(x,b||0).toFixed(2)].join(' '))}return o.join(' | ')})()`));
log(await ev(`JSON.stringify([CAST.filter(c=>c.id==='reed').map(c=>c.obj&&[+c.obj.position.x.toFixed(1),+c.obj.position.z.toFixed(1),c.obj.visible]),TOWN.set.filter(N=>N.c.id==='reed').map(N=>[+N.n.x.toFixed(1),+N.n.z.toFixed(1),N.n.hide,N.n.inP]),FSH.RODS.map(r=>r.slice(0,4))])`));
await go(-63.2,18,3.14);await sim(3);await fgrab();await go(-66,20,2.6);await sim(2);await fgrab();await go(-66,20,1.57);await sim(2);await fgrab();log(JSON.stringify(await tags()));
// loose twigs, evening walk along Maple Row and the promenade: nothing white in the air without a tree
await go(-43.5,3.6,.3);await sim(3);await fgrab();await go(62,61.5,1.57);await sim(3);await fgrab();await go(-33,23.4,-2.18);await sim(3);await fgrab();await go(56,63.6,3.1);await sim(3);await fgrab();await go(-57.2,20.6,1.57);await sim(.4);await fgrab();await fend('q3',9);
