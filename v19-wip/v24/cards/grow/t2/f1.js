for(const [n,x,z,y] of [[0,20,60,Math.PI/2],[1,20,60,Math.PI/2],[3,2,50,Math.PI*.9],[5,-30,24,0],[7,20,60,-Math.PI/2]]){
await GO('f1_'+n,{date:'2026-12-30',hour:n===7?18.2:12.3});
await K.ev(`${n?`GRW.set(${n});`:''}__LMP.un=0;if(HAP.au)HAP.au.on=0;YOU.x=${x};YOU.z=${z};CTL.h=camS.yaw=${y};if(CAM.base)CAM.base.yaw=${y};FL.snap=1;HAP.nBig=0;1`);await K.adv(1.5);
log(n,await K.ev("JSON.stringify([GRW.due(),GRW.step(),GRW.fetch(),GRW.err,HAP.on,[GRW.FT.x,GRW.FT.z],[G.x,G.z],mocha.visible,G.mode,G.sleep])"));
for(let i=0;i<9;i++){await K.adv(i<5?.5:1);await K.shot()}
log(await K.ev("JSON.stringify([GRW.FT.ph,GRW.FT.t,GRW.err,CAM.cur&&CAM.cur.owner])"));K.sheet(9,220);await END();await K.close()}
