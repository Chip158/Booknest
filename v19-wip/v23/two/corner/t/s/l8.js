await load({wx:'snow',SX:{lmp:[11,20270111],hc:{i:8,d:20829,s:1,c:2,a:1}},date:'2027-01-12',dsf:1.5,hour:17.6});await outdoors();await mochaAt(44.3,62.4);await put(47.4,60.9,1.6);await sec(2);log(await tag('Light'));
const to=async t=>{for(let i=0;i<500;i++){const n=await ev("__LMP.on?__LMP.t:99");if(n>=t-.02)break;await step(Math.max(1,Math.min(20,Math.floor((t-n)*30))))}};
for(const t of [.6,1.6,2.2,2.6,2.9,3.4,4.2,5.4]){await to(t);await shot('t'+t)}for(let i=0;i<40&&await ev("__LMP.on");i++)await step(10);await step(60);await shot('');sheet('l8',9);await says();log(await st());
// a power cut on the corner: ours don't know
await setEve(8,2,1);await corner();await put(46.4,60.6,2.7);await ev("wdOn&&0;1").catch(()=>0);log(await ev("typeof wdStart+' '+typeof wdOutStart+' '+typeof wdGo+' '+Object.keys(wdO).join()"));
