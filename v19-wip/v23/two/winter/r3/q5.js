await boot({hour:15.7,date:'2026-12-27',dsf:1,wait:1500,save:'new'});await sim(3);
await go(57.5,67.6,1.57);await sim(2);
const Q=()=>ev('JSON.stringify([!!SNW.cur,SNW.cur&&SNW.cur.nw,+YOU.x.toFixed(2),+YOU.z.toFixed(2),STICK.id,HH.on,eyScene(),YOU.moving,camS.mode,IN.on,!!YOU.seat,SNW.L.map(b=>[+b.x.toFixed(1),+b.z.toFixed(1),b.tg||0,b.id||0])[0]])');log(await Q());
const t=await tag('Roll it',5);log(await Q());for(let i=0;i<6;i++){await sim(.1);log(await Q())}await sim(1.2);await fgrab();log(await Q());
log('roll',await roll([[57,70],[58,74]],{film:6,keep:1}));log(await Q());await fgrab();await thumb.up();await go(-54,-104,1.57);await sim(3);await fgrab();
await go(-65,16.9,3.14);await sim(3);await fgrab();log(JSON.stringify(await tags()));const f=await tag('Borrow|Fish here',4);await sim(2);await fgrab();await sim(1);log(await ev('JSON.stringify([FSH.on,FSH.err])'));await fend('q5',6);
