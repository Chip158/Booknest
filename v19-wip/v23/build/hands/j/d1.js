await boot();await go(67,87,1.57);await sim(1);
await ev(`SNW.L.slice().forEach(b=>{b.m.visible=false});SNW.L.length=0;SNW.mk(60,87.2,.62);SNW.mk(65,87,.40);1`);await bring(3.4);await ev('G.x=69;G.z=89.5;1');await sim(.3);await fgrab();
log(await roll([[60,87.2]],{film:6}));log(await J1());await sim(.3);await fgrab();for(let i=0;i<14;i++){await sim(.7);await fgrab();const s=await J1();log(s);if((await ev('!!SNW.ed'))==='true')break}
await sim(1.6);await fgrab();log(await ev('[SNW.ed&&SNW.ed.H,camS.dist,YOU.x,YOU.z,G.x,G.z,SNW.men[0]&&SNW.men[0].ry]'));await fend('d1-stack',7);await says();
