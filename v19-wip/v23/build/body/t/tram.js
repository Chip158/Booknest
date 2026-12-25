// node tram.js DIR OUT : the tram comes past people on the pavement; then somebody is brushed
const {run}=require('./rig');const [dir,out]=process.argv.slice(2);
run({dir,hour:14.5,date:'2026-12-28',w:390,h:300,dsf:1.2},async R=>{
console.log(await R.ev(`WEATHER.kind='cloudy';WEATHER.t=9999;try{KR.metNow&&KR.metNow()}catch(e){};YOU.x=13;YOU.z=7.2;YOU.yaw=Math.PI;stp(500);window.TR_=()=>__PX.TR;JSON.stringify([TR_().x,TR_().dir,TR_().st,TR_().s])`));
console.log(await R.ev(`(()=>{/* three stand at the kerb: put there by hand, they look over the road */const F=__PX.P.filter(p=>!p.on).slice(0,4);F.forEach((p,i)=>{__PX.put(p,10.4+i*1.5,4.35+(i%2)*.35,Math.PI);p.t=90;p.st='view';p.poi={k:'view',x:p.x,z:p.z,ry:Math.PI,by:p};p.ry1=Math.PI});window.ZF=F;stp(60);let n=0;while(n++<4000&&!(TR_().v>.5&&(TR_().x-13)*TR_().dir<-9&&(TR_().x-13)*TR_().dir>-13)){stp(5);for(const p of F)p.t=90}return JSON.stringify([n,TR_().x,TR_().dir,TR_().v,F.map(p=>p.on)])})()`));
await R.film(out+'-tram.jpg',`FC=()=>[12.6,1.75,-3.4,12.6,1.3,4.4,48];1`,{n:8,k:14,cw:390,ch:300,cols:4});
console.log(await R.ev(`JSON.stringify([BDY.W.hey,BDY.L.filter(b=>ZF.includes(b.u.px)).map(b=>[b.gk,+b.hx[0].toFixed(2)])])`));
await R.film(out+'-bump.jpg',`{const o=ZF[1];o.t=90;FC=()=>[o.x+1.2,1.6,o.z-3.4,o.x,1.1,o.z,36];stp(200)};1`,{n:8,k:9,cw:200,ch:290,cols:8,each:'i=>{if(i===12)BDY.bump(ZF[1].g,ZF[1].x+.6,ZF[1].z)}'});
console.log(await R.ev('BDY.err+BDY.last'))});
