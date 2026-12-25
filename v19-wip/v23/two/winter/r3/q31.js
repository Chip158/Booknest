await boot({hour:18.6,date:'2026-12-28',dsf:1,wait:1500});await sim(3);log(await ev(ALL));const ER=()=>ev('JSON.stringify([SNW.err,FSH.err,LKX.err,FL.err||0,V21R.err||0,EYE.err,renderer.info.programs.length])');
for(const [x,z,y] of [[-43.5,3.6,.3],[52,64.8,1.57],[-54,-104,1.57],[10,3.5,1.57],[-33,23.4,-2.18]]){await go(x,z,y);await sim(2.5);await wt(200);await fgrab();log(await ER())}
await go(40,62,1.57);await walkTo(10,62.5,{near:1,max:9});log(await ER());await fgrab();
await fend('q31',6);await shut_();
