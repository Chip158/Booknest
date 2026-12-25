// one evening: N=how many before, TT=times, H=1 also the seconds after it
const fs=require('fs');(0,eval)(fs.readFileSync('pre.js','utf8'));if(process.env.PRE)log('pre',await ev(process.env.PRE+';1'));await place(ev,step);
const to=async t=>{for(let i=0;i<500;i++){const n=await ev("__LMP.on?__LMP.t:99");if(n>=t-.02)break;await step(Math.max(1,Math.min(20,Math.floor((t-n)*30))))}};
await ev("S.lmp=["+(+process.env.N||0)+",1];__LMP.lit=0;__LMP.b=0;1");await step(40);if(process.env.S0)log(await shot('s'),await cost());await ev("YOU.x=46.6;YOU.z=61.9;__LMP.start();1");
for(const t of (process.env.TT||'.8,1.9,2.4,3').split(',').map(Number)){await to(t);log(await shot('t'+t),await cost())}
for(let i=0;i<80&&await ev("__LMP.on");i++)await step(8);await step(4);for(const q of (process.env.AF||'').split(',').filter(Boolean).map(Number)){await step(Math.round(q*30));log(await shot('after'+q),await cost(),await ev("JSON.stringify([YOU.x.toFixed(1),YOU.z.toFixed(1),G.x.toFixed(1),G.z.toFixed(1),G.mode,G.act&&G.act.fx,camS.yaw.toFixed(2)])"))}
log(await ev("JSON.stringify([S.lmp,__LMP.on,__LMP.err])"));
