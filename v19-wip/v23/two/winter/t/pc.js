const okP=async P=>JSON.parse(await ev(`JSON.stringify(${JSON.stringify(P)}.filter(p=>!LKV.B.some(b=>Math.hypot(b.x-p[0],b.z-p[1])<2.6)&&!COL.hit(p[0],p[1],1.4)))`));
await boot({hour:15.0,date:'2027-01-12',dsf:1,wait:1500});
await go(29,-78,2.6);await sim(2.9);await fgrab();const t0=await tag('snowball',6);await sim(.2);log(await J1());
if(t0){log('1',await roll(await okP([[32,-82],[37,-86],[42,-84],[44,-79],[40,-76],[36,-79],[33,-82]]),{film:14}));await sim(.8);const b0=JSON.parse(await ev('JSON.stringify(SNW.L.filter(b=>b.r>.3&&Math.hypot(b.x-29,b.z+82)<14).map(b=>[b.x,b.z,b.r])[0]||0)'));log('big',b0);await walkTo(b0[0]-2.4,b0[1]-2,{near:.6});await sim(1.6);await fgrab();const t=await tag('One more|snowball',6);await sim(.3);if(t){log('2',await roll((await okP([[b0[0]-6,b0[1]-4],[b0[0]-4,b0[1]-8],[b0[0]+1,b0[1]-6]])),{film:12,keep:1}));const b1=JSON.parse(await ev('JSON.stringify(SNW.L.filter(b=>b.r>.4&&b!==SNW.cur&&Math.hypot(b.x-YOU.x,b.z-YOU.z)<24).map(b=>[b.x,b.z])[0]||0)'));log('3',b1,b1&&await roll([b1],{near:.2,max:10,film:6}));for(let i=0;i<30;i++){await sim(.6);if(i%2===0)await fgrab();if((await ev('!!SNW.ed'))==='true')break}await sim(2.5);await fgrab();await face(1);await done()}}
log(await J1());await fend('p3',8);
await go(88,40,.9);await sim(2);await fgrab();await go(86,28,1.4);await sim(1.5);await fgrab();
await ev("window.zf=setInterval(()=>{WEATHER.kind='fog'},200);1");await wt(600);await sim(14);await go(55,64,3.0);await sim(1.5);await fgrab();await go(10,3.6,1.57);await sim(1.5);await fgrab();log('fog',await ev('JSON.stringify([WEATHER.kind,LKR.k,LKR.sum])'));
await ev("clearInterval(zf);WEATHER.kind='clear';1");await wt(300);await sim(1);
log('before',await ev("JSON.stringify([TIER.n,LKR.T.filter(e=>e.m&&e.m.visible).length,LKR.sum])"));await ev("SET.saver=true;try{applySet&&applySet()}catch(e){};try{fsAdapt&&TIER.pick&&TIER.pick()}catch(e){}1");await sim(2);log('saver',await ev("JSON.stringify([TIER.n,SET.saver,LKR.T.filter(e=>e.m&&e.m.visible).length,LKR.sum])"));
await fend('c1',4);
// the raised bed: he walks at it from four sides
await go(62.5,76.8,0);await sim(1);const W_=[];for(const [a,b,c,d] of [[62.5,82,62.5,79.5],[59.5,79.5,62.5,79.5],[66,79.5,62.5,79.5],[60.4,77.4,63.4,80]]){await go(a,b,0);await sim(.6);await walkTo(c,d,{near:.3,max:3});W_.push(JSON.parse(await ev('JSON.stringify([+YOU.x.toFixed(2),+YOU.z.toFixed(2)])')))}log('bed',W_);
await shut_();
