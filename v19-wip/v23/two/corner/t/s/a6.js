await load({wx:'snow',SX:{lmp:[5,20270103]},dsf:1.5,hour:17.8});await outdoors();await mochaAt(44.3,62.4);await put(46.6,61.9,1.2);await sec(2);log(await tag('Light|Strike'));
const to=async t=>{for(let i=0;i<900;i++){const n=await ev("V2D.on?V2D.t:999");if(n>=t-.02)break;await step(Math.max(1,Math.min(20,Math.floor((t-n)*30))))}};
for(const t of [25,27.4,28.4,29.4,31,32.4,33.4,35.6,38.4]){await to(t);await shot('t'+t)}sheet('a6',9);
// a push of the stick in the middle: the town is lit again, he has his hands back
await Xf().stick(0,-40);await sec(1);await Xf().up();await sec(1.5);await shot('');log(await st(),await ev("JSON.stringify([!!__LMP.D,__LMP.up,wdX.po,document.body.className,CAM.S.map(e=>e.owner)])"));
// and stand with him again
await put(46,60.6,2.6);await ev("HRT.did=0;1");await sec(1);log(await tag('Stand with'));await sec(2);await shot('');await to(28);await shot('');sheet('a6b',4);
