await boot({hour:14.5,date:'2027-01-09',dsf:1.5,wait:1500});
const W_=[];for(const [a,b,c,d] of [[62.5,82,62.5,79.5],[59.5,79.5,62.5,79.5],[66,79.5,62.5,79.5],[60.4,77.4,63.4,80]]){await go(a,b,0);await sim(1);await walkTo(c,d,{near:.3,max:3});W_.push(JSON.parse(await ev('JSON.stringify([+YOU.x.toFixed(2),+YOU.z.toFixed(2),STICK.id,camS.mode,youFree(YOU.x,YOU.z)])')));await fgrab()}log('bed',W_);
await go(91,28.6,-1.9);await sim(1.5);await fgrab();await go(88.5,30.5,1.9);await sim(1.5);await fgrab();
await go(62,61.5,1.57);await sim(2);await sim(.5);log('maple',await ev("(()=>{window.__dr=1;const r=polMeasure();window.__dr=0;return JSON.stringify([r.draws,Math.round(r.tris/1000),LKR.T.filter(e=>e.m&&e.m.visible).length,LKR.sum])})()"));
await ev("tierSet('low');1");await sim(1.5);log('low',await ev("JSON.stringify([TIER.n,SET.saver,LKR.T.filter(e=>e.m&&e.m.visible).length,scene.children.filter(o=>/^lk/.test(o.name)&&o.visible).map(o=>o.name).join()])"));await fgrab();await ev("tierSet('auto');1");await sim(1.5);log('back',await ev("JSON.stringify([TIER.n,SET.saver,LKR.T.filter(e=>e.m&&e.m.visible).length])"));
await fend('c2',7);await shut_();
