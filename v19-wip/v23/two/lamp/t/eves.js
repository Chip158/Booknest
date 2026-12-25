// several evenings one after the other: only the end over the water, then the short way
const fs=require('fs');(0,eval)(fs.readFileSync('pre.js','utf8'));await place(ev,step);
const to=async t=>{for(let i=0;i<500;i++){const n=await ev("__LMP.on?__LMP.t:99");if(n>=t-.02)break;await step(Math.max(1,Math.min(20,Math.floor((t-n)*30))))}};
for(const [n,L] of JSON.parse(process.env.EV||'[[1,[18.9,20.2]],[7,[20.6]],[22,[20.6]],[30,[21,22]],[4,[2.4,3.4,4.6,5.6,6.6,7.4,8.4,9.6]]]')){await ev("S.lmp=["+(n-1)+",1];__LMP.lit=0;__LMP.b=0;1");await step(40);await ev("YOU.x=46.6;YOU.z=61.9;__LMP.start();1");for(const t of L){await to(t);log(await shot('e'+n+'t'+t),await cost())}await ev("__LMP.end(1);1");await step(20)}
await step(30);log(await shot('end'));log(await ev("JSON.stringify([S.lmp,__LMP.on,GLOWPTS.n])"));
