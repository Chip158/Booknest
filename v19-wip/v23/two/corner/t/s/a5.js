await load({wx:"snow",SX:{lmp:[5,20270103]},dsf:1.5,hour:17.8});await outdoors();await mochaAt(44.3,62.4);await put(46.6,61.9,1.2);await sec(2);log(await tag('Light|Strike'));
const to=async t=>{for(let i=0;i<900;i++){const n=await ev("V2D.on?V2D.t:999");if(n>=t-.02)break;await step(Math.max(1,Math.min(20,Math.floor((t-n)*30))))}};
for(const t of [26,27.2,28,29.4]){await to(t);await shot('t'+t);log(t,await cost())}
for(const t of [31,33,35]){await to(t);const f=await shot('f'+t);fs.copyFileSync(f,'/dev/shm/corner/t/pic/far'+t+'.png');log(t,await cost(),await ev("JSON.stringify([H=HRT.m.nt,S.lmp,__LMP.far.k.slice?Array.from(__LMP.far.k).slice(0,7):0,Array.from(__LMP.far.a.array).slice(0,7).map(v=>+v.toFixed(2)),Array.from(__LMP.far.s.array).slice(0,7).map(v=>+v.toFixed(1)),(()=>{const f=__LMP.far.p.array,v=new THREE.Vector3(f[15],f[16],f[17]).project(camera);return [v.x,v.y]})()])"))}
await to(41);await shot('t41');sheet('a4',9);log(await st());
// evening 7 and 6 again with the halo behind him
const to7=async t=>{for(let i=0;i<1200;i++){const n=await ev("V2D.on?V2D.t:999");if(n>=t-.02)break;await step(Math.max(1,Math.min(20,Math.floor((t-n)*30))))}};await sec(16);
await setEve(7,2,1);await corner();await put(45.4,60.2,3.3);await sec(1);log(await tag('Stand with'));for(const t of [3,12,26,47.6,49,53]){await to7(t);await shot('t'+t)}sheet('a7',6);log(await st());
