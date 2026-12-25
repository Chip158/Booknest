module.exports=async({ev,p,shot})=>{await ev("setCamMode('walk');YOU.x=-57;YOU.z=-2;__mocha.you(-57,-2);CTL.h=camS.yaw=1.57;1");await p.waitForTimeout(4000);
await ev("YR.fw.hold=1;document.body.classList.add('krcine');1");
for(const k of (process.env.K||'chrys,willow,ring,double,palm,crackle,heart,umbrella,ghost').split(',')){const T=(process.env.TT||'.15,.6,1.4').split(',').map(Number);
 await ev(`YR.fw.clear();YR.fw.shot({k:'${k}',a:0,e:.62,d:90,up:0,s:1.1,p:${k==='willow'||k==='palm'||k==='chrys'?"'gold'":k==='heart'?"'rose'":k==='ghost'?"'white'":'undefined'}});1`);let t0=0;
 for(const t of T){await ev(`YR.fw.T+=${t-t0};YR.fw.step(0,0);if(${t}<.3)YR.c[3]=.9;else YR.c[3]=0;1`);t0=t;await p.waitForTimeout(500);await shot(k+'-'+t)}}
console.log(await ev("[YR.fw.err||0,YR.fw.used,YRU.err||0,camera.position.toArray().map(v=>+v.toFixed(1)),camera.fov,renderer.info.programs.length,WEATHER.kind]"))};
