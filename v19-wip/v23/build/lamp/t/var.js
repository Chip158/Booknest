const fs=require('fs');(0,eval)(fs.readFileSync('pre.js','utf8'));await place(ev,step);
await ev("__LMP.start();1");const to=async t=>{for(let i=0;i<400;i++){const n=await ev("__LMP.on?__LMP.t:99");if(n>=t-.02)break;await step(Math.max(1,Math.min(20,Math.floor((t-n)*30))))}};
const VV=JSON.parse(process.env.VV||'[{}]'),T=(process.env.TT||'2.9').split(',').map(Number);
const A0=await ev("JSON.stringify(__LMP.A)");
for(const t of T){await to(t);if(VV.length<2){log(await shot('v'),t,await cost());continue}await ev("__LMP.sp=0;1");for(const v of VV){await ev("Object.assign(__LMP.A,"+A0+","+JSON.stringify(v)+");__LMP.hp="+(v.hp||0)+";__LMP.put();1");await step(14);log(await shot('v'),await cost(),JSON.stringify(v))}await ev("Object.assign(__LMP.A,"+A0+");__LMP.sp=1;1")}
