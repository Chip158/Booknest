await go(88,40,.9);await sim(2);await fgrab();await go(86,28,1.4);await sim(1.5);await fgrab();
await ev("window.zf=setInterval(()=>{WEATHER.kind='fog'},200);1");await wt(600);await sim(14);await go(55,64,3.0);await sim(1.5);await fgrab();await go(10,3.6,1.57);await sim(1.5);await fgrab();log('fog',await ev('JSON.stringify([WEATHER.kind,LKR.k,LKR.sum])'));
await ev("clearInterval(zf);WEATHER.kind='clear';1");await wt(300);await sim(1);
log('before',await ev("JSON.stringify([TIER.n,LKR.T.filter(e=>e.m&&e.m.visible).length,LKR.sum])"));await ev("SET.saver=true;try{applySet&&applySet()}catch(e){};try{fsAdapt&&TIER.pick&&TIER.pick()}catch(e){}1");await sim(2);log('saver',await ev("JSON.stringify([TIER.n,SET.saver,LKR.T.filter(e=>e.m&&e.m.visible).length,LKR.sum])"));
await fend('c1',4);
// the raised bed: he walks at it from four sides
await go(62.5,76.8,0);await sim(1);const W_=[];for(const [a,b,c,d] of [[62.5,82,62.5,79.5],[59.5,79.5,62.5,79.5],[66,79.5,62.5,79.5],[60.4,77.4,63.4,80]]){await go(a,b,0);await sim(.6);await walkTo(c,d,{near:.3,max:3});W_.push(JSON.parse(await ev('JSON.stringify([+YOU.x.toFixed(2),+YOU.z.toFixed(2)])')))}log('bed',W_);
