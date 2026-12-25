const st="JSON.stringify([S.hc&&S.hc.i,S.lmp,LWV.k[__LMP.i],__LMP.un,FL.err||0,__LMP.err,HRT.err])";const fs=require('fs');(0,eval)(fs.readFileSync('pre.js','utf8'));await place(ev,step);log(await ev(st));await ev("__LMP.start();1");for(const t of [1.9,2.5,3.0,3.4,3.8]){for(let i=0;i<500;i++){const n=await ev("__LMP.on?__LMP.t:99");if(n>=t-.02)break;await step(Math.max(1,Math.min(20,Math.floor((t-n)*30))))}log(await shot('a'),await cost())}


