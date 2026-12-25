const q=()=>ev("JSON.stringify(FLX.L.filter(p=>p.tree&&Math.hypot(p.x+54.8,p.z-21.1)<1).map(p=>[p.st,p.on,p.k,p.op,p.parts.length,p.g&&p.g.visible])).concat(' W'+FLX.tw.length)");
await boot({hour:21,date:'2026-12-31',dsf:1,wait:2000});await go(-57.2,20.6,2.0);for(const t of [1,1,1,1,2,4]){await sim(t);await fgrab();log(t,await q())}
// and walked there like a player: from 8 units away
await go(-57.2,29,2.0);await sim(4);await walkTo(-57.2,20.8,{near:.7,max:8});await sim(.5);await fgrab();log('walk',await q());await sim(1);await fgrab();log('walk+1',await q());await fend('v3',8);
