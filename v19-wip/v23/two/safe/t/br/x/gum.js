module.exports=async(k,{log,pic,SC})=>{for(let i=0;i<8&&await k.ev('__LMP.arr<2?1:0');i++){await k.sim(.6);await k.tap(200,300);await k.sim(1)}await k.ev('KR.metNow&&KR.metNow();KR.busy=()=>true;tapStop();1');await k.sim(1);
await k.ev("YOU.x=-40.6;YOU.z=-23.1;YOU.yaw=0;camS.tx=YOU.x;camS.tz=YOU.z;S.you.gum=[[GUM.WK?0:0,978,170,3,1,S.you.gumd?S.you.gumd[0]:20800,3]];1");await k.sim(1);await k.ev("GUM.redraw();GUM.open();1");await k.sim(2);log(await k.ev("[GUM.U.w,GUM.U.s,GUM.U.h,JSON.stringify(S.you.gum),__SAFE.err]"));await pic('open');
// touch in the middle of the pipe
const p=await k.ev("(()=>{const w=GUM.Z.s,a=w.at(9.78,1.7,.1),q=project(a[0],a[1],a[2]);return[q.x,q.y]})()");log('pipe on the screen',p);if(p[0]>5&&p[0]<385){await k.tap(p[0],p[1],.25);await k.sim(1.5)}log(await k.ev("[JSON.stringify(S.you.gum),S.you.gumd]"));await pic('stuck');
// people walk by
await k.ev("(()=>{let n=0;for(const p of __PX.P)if(p.on&&n<3){p.x=-40.6+n*.5;p.z=-24.6;p.g.position.set(p.x,p.g.position.y,p.z);n++}return n})()");await k.sim(.1);await pic('people');await k.ev("GUM.close();1");await k.sim(2);await pic('closed')};
