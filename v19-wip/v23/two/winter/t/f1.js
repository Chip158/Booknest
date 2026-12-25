await boot({hour:14.2,date:'2027-01-09',dsf:1.5,wait:1500});
log(await roll([[55.1,67.4],[56,71],[58,75],[60,77.2],[57,79]],{max:1}));await go(53.5,63.6,3.4);await sim(.6);log(await roll([[55.1,67.4],[56,71],[58,75],[60,77.2],[57,76]]));await sim(1.2);await fgrab();
log(await ev("(()=>{const pr=m=>{const q=renderer.properties.get(m),p=q.currentProgram||q.program;return p?renderer.info.programs.indexOf(p)+' x'+p.usedTimes:'?'};return JSON.stringify([renderer.info.programs.length,'trail',pr(SNW.fm.material),'frost',LKR.M&&pr(LKR.M),'veg',pr(vegM),'pool',pr(POOLS.m),scene.fog.near,scene.fog.far])})()"));
await ev("window.zf=setInterval(()=>{WEATHER.kind='fog'},200);1");await wt(500);await sim(20);await fgrab();log(await ev("JSON.stringify([WEATHER.kind,scene.fog.near,scene.fog.far,renderer.info.programs.length])"));

await fend('f1',4);
