const fs=require('fs');(0,eval)(fs.readFileSync('pre.js','utf8'));await place(ev,step);
if(process.env.PRE)log('pre',await ev(process.env.PRE+';1'));
await ev("__LMP.start();1");const TT=(process.env.TT||'.4,1.6,2.1,2.8,3.4,3.8,4.4,5.2').split(',').map(Number);
for(const t of TT){for(let i=0;i<400;i++){const n=await ev("__LMP.on?__LMP.t:99");if(n>=t-.02)break;await step(Math.max(1,Math.min(20,Math.floor((t-n)*30))))}log(await shot('t'+t),await ev("[__LMP.t.toFixed(2),__LMP.on,__LMP.err,__LMP.hug]"),await cost())}
