await boot({hour:15.2});await go(67,87,1.57);await sim(4);
await ev(`SNW.L.slice().forEach(b=>{b.m.visible=false});SNW.L.length=0;SNW.mk(60,87.2,.7);SNW.mk(65,87,.40);1`);log(await ev('[G.mode,G.act&&G.act.doing,G.x,G.z,moS.on,mocha.visible,SNW.far()]'));await sim(.3);await fgrab();
log(await roll([[60,87.2]],{film:5}));for(let i=0;i<20;i++){await sim(.7);if(i%2||i<3)await fgrab();const s=await ev('[SNW.mo&&SNW.mo.ph,SNW.mo&&SNW.mo.far,+G.x.toFixed(1),+G.z.toFixed(1),mocha.visible,!!SNW.ed,SNW.err,document.body.className]');log(s);if((await ev('!!SNW.ed'))==='true')break}
await sim(2);await fgrab();await face(1);await done();await fend('d24-all',7);await says();log(await J1(),await ev('[renderer.info.programs.length,document.body.className]'));
