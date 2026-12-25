for(const hr of [13.4,18.4]){await boot({hour:hr,date:'2027-01-03',dsf:1,wait:1500});await go(57.5,68.5,3.3);await sim(1);
await ev("SNW.L.slice().forEach(b=>{b.m.visible=false});SNW.L.length=0;window.mm={x:55.83,z:68.81,ry:-.23,b:[.7,.46,.38],it:[],dr:[],n:'',d:20270103};SNW.men.push(mm);SNW.build(mm,1);SNW.open(mm);1");await sim(4);await fgrab();
log(await ev("JSON.stringify([!!SNW.ed,FLX.L.filter(p=>p.tree&&p.on).map(p=>[+p.x.toFixed(1),+p.z.toFixed(1),p.parts.filter(r=>r.yl).map(r=>r.hit.length),p.ylh&&p.ylh.length]),SNW.err])"));await ev("SNW.close(1);1");await go(55.8,69.5,3.0);await sim(3);await fgrab();await go(60,68,-.4);await sim(3);await fgrab()}
await fend('y2',6);log(await ev("JSON.stringify([FLX.L.filter(p=>p.tree&&p.on).length,SNW.err,FL.err||0])"));
