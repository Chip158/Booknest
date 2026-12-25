// July, an old save of another town: does it begin, are they there, evening 7 in a light summer night
await load({wx:'clear',save:'b12',shift:1,SX:{lmp:[5,20270709]},date:'2027-07-10',dsf:1.5,hour:21.45});await outdoors();log(await st(),await ev("JSON.stringify([SUN.set,nightAmt,__LMP.dark(),hourAt(Date.now()),asleepAt(hourAt(Date.now()),Date.now()),sched(),S.born,S.hc])"));await mochaAt(44.3,62.4);await put(46.6,61.9,1.2);await sec(2);log(await tag('Light|Strike'));
const to=async t=>{for(let i=0;i<900;i++){const n=await ev("V2D.on?V2D.t:999");if(n>=t-.02)break;await step(Math.max(1,Math.min(20,Math.floor((t-n)*30))))}};
for(const t of [2.7,7,17,29.4,33]){await to(t);await shot('t'+t)}await to(52);await sec(1);log(await st());
await setEve(7,2,0);await sec(2);await corner();await put(45.4,60.2,3.3);await sec(1);log(await ev("JSON.stringify([hrWho(drDay()),hrAll(),hrTag()&&hrTag()[1]])"));log(await tag('Stand with'));for(const t of [3,12,38,49,55]){await to(t);await shot('t'+t)}sheet('j1',5);await sec(3);log(await st());
await setEve(8,2,1);await ev("TPC.clear();1");await sec(1);log(await ev("JSON.stringify([hrWho(drDay()),!!HRT.S,hrCold()])"));
