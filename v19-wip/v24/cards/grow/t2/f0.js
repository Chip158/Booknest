await GO('f0',{date:'2026-12-30',hour:12.3});
const T_=async(n,x,z,y,g)=>{await K.ev(`${n?`GRW.set(${n});`:''}__LMP.un=0;if(HAP.au)HAP.au.on=0;GRW.fetchOff('x');YOU.x=${x};YOU.z=${z};${g?`G.x=${g[0]};G.z=${g[1]};`:''}CTL.h=camS.yaw=${y};if(CAM.base)CAM.base.yaw=${y};FL.snap=1;HAP.nBig=0;1`);await K.adv(1.2);
log(n,await K.ev("JSON.stringify([GRW.due(),GRW.fetch(),GRW.err,HAP.on.slice(0,20),HAP.why,[GRW.FT.x,GRW.FT.z],[G.x,G.z],G.mode,G.sleep,G.ride,GRW.dbg.free(1),mocha.visible])"));
for(let i=0;i<8;i++){await K.adv(1);log(await K.ev("JSON.stringify([GRW.FT.on,GRW.FT.ph,+GRW.FT.t.toFixed(1),+G.x.toFixed(1),+G.z.toFixed(1),+G.vx.toFixed(1),+G.vz.toFixed(1),+YOU.x.toFixed(1),+YOU.z.toFixed(1),GRW.err])"));}await K.shot()};
await T_(0,20,60,Math.PI/2,[5.8,64.8]);await T_(1,20,60,Math.PI/2,[80,64.8]);await T_(3,2,50,Math.PI*.9);await T_(5,-30,24,0);await T_(5,-30,24,2);await T_(7,-20,2,1);await T_(1,46,60,3.1);await T_(1,60,3,1);
K.sheet(8,240);await K.close();
