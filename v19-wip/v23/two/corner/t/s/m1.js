// evening 7: Wendell; evening 5: the hanging; evening 8+: light yours; first good night close
await load({wx:'snow',SX:{lmp:[10,20270110],hc:{i:7,d:1,s:0,c:2,a:1}},date:'2027-01-11',dsf:1.5,hour:17.5});await outdoors();await sec(2);await corner();await put(45.4,60.2,3.3);await sec(1);log(await tag('Stand with'));
const to=async t=>{for(let i=0;i<1200;i++){const n=await ev("V2D.on?V2D.t:999");if(n>=t-.02)break;await step(Math.max(1,Math.min(20,Math.floor((t-n)*30))))}};
for(const t of [2,6,17.5,22,28,41,46.2,47.6,49.4,52,54,56.5]){await to(t);await shot('t'+t);if(t>40&&t<50)log(await ev("JSON.stringify([W.x,W.z,W.inside,wObj.visible,HRT.wd])"))}sheet('m1a',6);await sec(2);await says();
await setEve(5,0,1);await corner();await put(45.4,60.4,3.1);await sec(3);log(await tag('Hang your'));await sec(.7);await shot('');log(await tag('blue lantern'));for(const t of [.9,2,4,5.5,7.4]){await to(t);await shot('')}sheet('m1b',6);await says();log(await st());
