await boot({hour:18.6,date:'2026-12-28',dsf:1,wait:1500});await sim(3);
for(const [x,z,y] of [[-54,-104,1.57],[-56,-103,1.57],[-50,-108,.6],[-43.5,3.6,.3]]){await go(x,z,y);await sim(2.5);await wt(200);await fgrab()}
log(await ev('JSON.stringify([SNW.err,FSH.err,LKX.err,FL.err||0,V21R.err||0,EYE.err,renderer.info.programs.length])'));await fend('q33',4);await shut_();
