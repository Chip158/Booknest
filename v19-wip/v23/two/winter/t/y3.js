await boot({hour:18.4,date:'2027-01-03',dsf:1.5,wait:1500});await go(55.8,69.5,3.0);await sim(3);await fgrab();await go(56,69.5,3.3);await sim(3);await fgrab();
await boot({hour:13,date:'2027-01-03',dsf:1.5,wait:1500});await go(55.8,69.5,3.0);await sim(3);await fgrab();
await ev("SNW.L.slice().forEach(b=>{b.m.visible=false});SNW.L.length=0;window.mm={x:55.83,z:68.81,ry:-.23,b:[.7,.46,.38],it:[],dr:[],n:'',d:20270103};SNW.men.push(mm);SNW.build(mm,1);SNW.open(mm);1");await sim(4);await fgrab();log(await ev("JSON.stringify([!!SNW.ed,FLX.L.filter(p=>p.tree&&p.on).map(p=>[+p.x.toFixed(1),+p.z.toFixed(1),p.k,p.parts.length]),SNW.err,FL.err||0])"));
await fend('y3',4);
