const fs=require('fs');(0,eval)(fs.readFileSync('pre.js','utf8'));if(process.env.PRE)log('pre',await ev(process.env.PRE+';1'));
await ev("KR.busy=()=>true;setCamMode('walk');YOU.x=52;YOU.z=61;1");await step(30);
if(process.env.MO!=='0')await ev("{const c={p:'home',at:[44.3,62.4],doing:'waiting by the first lamp',tags:['cozy'],need:{social:22},fx:'lmpw',hw:5,face:{obj:visitor}};G.path=null;G.route=null;G.x=44.3;G.z=62.4;G.act=c;G.mode='activity';G.timer=80;}1");
for(const k of (process.env.KIND||'lamp').split(',')){await ev("__LMP.s0=0;__LMP.un=__LMP.dark()?1:0;__LMP.arrive('"+k+"');1");
for(const t of (process.env.TT||'.1,1.5,2.8,3.8,4.6,5.4,6.2,6.6').split(',').map(Number)){for(let i=0;i<300;i++){const n=await ev("__LMP.arr===1?__LMP.ot:99");if(n>=t-.02)break;await step(Math.max(1,Math.min(15,Math.floor((t-n)*30))))}log(await shot(k+t),await ev("[__LMP.ot.toFixed(2),__LMP.arr,__LMP.err,typeof __FAR=='object'&&__FAR.n]"),await cost())}
await step(40);log(await shot(k+'end'),await cost());await step(60);log(await shot(k+'end2'),await ev("[YOU.x,YOU.z,camS.yaw.toFixed(2),CTL.h.toFixed(2),camS.dist.toFixed(1),G.x.toFixed(1),G.z.toFixed(1)]"))}
