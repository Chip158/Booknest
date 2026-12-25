await load({wx:'snow',SX:{lmp:[5,20270103]},dsf:1.5});await outdoors();log(await st());await mochaAt(44.3,62.4);await put(46.6,61.9,1.2);await sec(2);log(await st());await shot('');log(await tag('Light|Strike'));
const to=async t=>{for(let i=0;i<900;i++){const n=await ev("V2D.on?V2D.t:999");if(n>=t-.02)break;await step(Math.max(1,Math.min(20,Math.floor((t-n)*30))))}};
for(const t of [.6,1.6,2.4,3.3,3.9,4.6,5,5.6,7,9,11.4,13.6,14.6,16,19,21.8,23]){await to(t);await shot('t'+t)}log(await st());sheet('a2a',6);
for(const t of [24.2,25,26,27,28,29.2,31,33.5,35.2,36.4,37.6,40,43,46.4,48.5,52]){await to(t);await shot('t'+t)}sheet('a2b',6);await says();log(await st());
