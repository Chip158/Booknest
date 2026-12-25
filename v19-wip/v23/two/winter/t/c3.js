await boot({hour:14.5,date:'2027-01-09',dsf:2,wait:1500});
await go(92,30,-.70);await sim(1.5);await fgrab();await go(53.5,63.6,3.4);await sim(1.5);await fgrab();await go(88,61.5,1.3);await sim(1.5);await fgrab();
await go(62,61.5,1.57);await sim(2.5);for(let i=0;i<3;i++){await sim(1);log('maple',await ev("(()=>{window.__dr=1;const r=polMeasure();window.__dr=0;return JSON.stringify([r.draws,Math.round(r.tris/1000),LKR.T.filter(e=>e.m&&e.m.visible).length,LKR.sum])})()"))}
await ev("tierSet('low');1");await wt(2500);await sim(1.5);await wt(500);await sim(1);log('low',await ev("JSON.stringify([TIER.n,SET.saver,LKR.T.filter(e=>e.m&&e.m.visible).length,scene.children.filter(o=>/^lk/.test(o.name)&&o.visible).map(o=>o.name).join()])"));await fgrab();await ev("tierSet('auto');1");await wt(2500);await sim(1.5);log('back',await ev("JSON.stringify([TIER.n,SET.saver,LKR.T.filter(e=>e.m&&e.m.visible).length])"));
await fend('c3',4);await shut_();
