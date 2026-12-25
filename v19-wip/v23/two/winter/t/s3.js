const quick=async(x,z,yaw)=>{await ev(`SNW.L.slice().forEach(b=>{b.m.visible=false});SNW.L.length=0;SNW.mk(${x},${z},.62);SNW.mk(${x}-2.4,${z}+.3,.42);1`);await go(x-3.9,z+.5,yaw);await sim(1);log(await roll([[x,z]],{max:4}));for(let i=0;i<30;i++){await sim(.5);if(i===2)await fgrab();if((await ev('!!SNW.ed'))==='true')break}await sim(2.2);await fgrab();if((await ev('!!SNW.ed'))!=='true'){log('no face',await J1());return}await face(0);await fgrab();await done();log(await J1())};
await boot({hour:19.2,date:'2027-01-09',dsf:1,wait:1500});log(await ev("JSON.stringify([byId.fogwell.x,byId.fogwell.z,byId.fogwell.w,byId.fogwell.d,byId.fogwell.ry])"));
await quick(58,71.5,3.3);await quick(100,30,.6);
await fend('s3',6);
