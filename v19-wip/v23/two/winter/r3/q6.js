await boot({hour:15.7,date:'2026-12-27',dsf:1,wait:1500,save:'new'});await sim(3);
await go(57.5,67.6,1.57);await sim(2);const t=await tag('Roll it',5);await sim(2.2);await fgrab();log(await ev('JSON.stringify([!!SNW.cur,SNW.cur&&SNW.cur.nw])'));log('roll',await roll([[57,70],[58,74]],{film:6,keep:1}));await fgrab();await thumb.up();
const PP=async()=>{await go(57.5,67.6,1.57);await sim(2.5);await wt(400);await fgrab();await go(60,72,2.4);await sim(2.5);await wt(400);await fgrab();log(await ev('(()=>{const r=polMeasure();return [r.draws,Math.round(r.tris/1000)].join("/")})()'))};
await PP();log(await ev('(()=>{let n=0;for(const o of WORLD.children)if(o.userData.batch==="tree"){delete o.userData.pfs;o.castShadow=true;n++}shcDirty("landmarks");return n})()'));await sim(1);await wt(500);await PP();
await fend('q6',7);
