log(await ev("[G.mode,G.act&&G.act.doing,G.x,G.z,G.sleep,G.target,hourAt(Date.now()),nightAmt,wdO.on,drKr(),mocha.visible,WEATHER.kind,asleepAt(hourAt(Date.now()),Date.now())]"));
log(await ev("(()=>{const a=hrCand(Date.now());return [a&&a.doing,a&&a.at,G.mode]})()"));
log(await ev("(()=>{const a=hrCand(Date.now());G.act=null;startAct(a);return [G.mode,G.act&&G.act.doing,G.target]})()"));
for(let i=0;i<6;i++){await sim(.5);log(await ev("[G.mode,G.act&&G.act.doing,+G.x.toFixed(1),+G.z.toFixed(1),G.biking,G.timer]"))}
log(await ev("[LUM.L.length,LUM.L.filter(l=>Math.hypot(l.x-44,l.z-63)<3).map(l=>[l.r,l.i,l.i0,l.q,+(l.k()).toFixed(2)])]"));
