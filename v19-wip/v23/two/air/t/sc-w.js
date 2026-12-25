module.exports=async C=>{const{X,p,ev,step,stick,film,shot,list,at,go,to,log,find}=C;
const calm="G.act=null;G.mode='idle';G.ride=G.lift=G.lh=null;G.biking&&parkBike();G.vx=G.vz=0;G.timer=90;mocha.visible=true;G.sleep=0;S.needs.energy=70;HG.seen=Date.now()+1e7;HG.ph='';";
for(let k=0;k<4;k++){await X.put(-84,63.2,1.57);await ev(calm+"HH.inv=null;HH.on=0;G.x=-85.3;G.z=62.8;1");await step(6);await ev("startAct(holCands(Date.now()).find(a=>/seaplane/.test(a.doing)));1");await step(5);const r=await ev("[hhTake(),HH.on]");if(r[1])break}
let on=1;for(let i=0;i<50;i++){await step(15);const q=await ev("[HH.on,+YOU.x.toFixed(1)]");if(on&&!q[0]){log('let go',q);let t0=0;for(let j=0;j<9;j++){await step(9);const f=await find('(Climb into|Fly) the seaplane');log(((j+1)*.3).toFixed(1),'s',f,await ev("+camS.yaw.toFixed(2)"));if(j%2===0)await shot('tag');if(f&&f[4]>.5&&j>6){await X.tapAt(f[0],f[1]);await step(4);log('tapped',await ev('[OTR.F.on,OTR.F.why,OTR.F.mo]'));await step(34);await shot('in');break}}break}}
if(!(await ev('OTR.F.on')))await go();await step(330);log(await C.st());
// two fingers for real: left steers, right looks, right lifts, left goes on
const S=()=>ev("[+OTR.F.r.toFixed(2),+OTR.F.h.toFixed(2),+JOY.x.toFixed(2),+JOY.y.toFixed(2),+(OTR.F.ux||0).toFixed(2),STICK.id!==null,ptrs.size]"),hz=n=>p.evaluate(n=>{window.__draw=0;for(let i=0;i<n;i++)window.__step(1,1000/60)},n);
await at(-150,24,-20,3.14);await X.touch('touchStart',[[90,700,1]]);await hz(3);await X.touch('touchMove',[[130,700,1]]);await hz(20);await X.touch('touchStart',[[130,700,1],[300,400,2]]);await hz(2);for(let i=1;i<=10;i++){await X.touch('touchMove',[[130,700,1],[300-i*9,400,2]]);await hz(1)}log('two fingers',await S());await X.touch('touchMove',[[130,700,1]]);await p.waitForTimeout(90);await hz(4);log('second lifted, first still steers',await S());await X.touch('touchMove',[[60,700,1]]);await hz(20);log('first goes left',await S());await X.touch('touchEnd',[]);await hz(60);log('all up +1 s',await S());
// the line by his own choice, and the thank-you
await at(-110,5,52,-1.57,.1);await ev("OTR.F.y=4.5;1");for(let i=0;i<9;i++){await step(13);await shot('line');if(i>3)await p.waitForTimeout(500)}
// the edge, the wheel close by, the lighthouse
await at(-110,12,30,2.2,.2);await stick(.2,0);await film(4,.7,'wheel');await stick(0,0);await at(-95,9,-85,2.7,.2);await stick(-.5,0);await film(4,.8,'light');await stick(0,0);
await ev("OTR.F.end();1");await step(20);
await X.put(-69.2,61.9,3.14);await ev(calm+'G.x=-50;G.z=20;1');await step(20);let k=null;for(let i=0;i<14&&!k;i++){await step(10);const f=await find('Knock on the red door');if(f&&f[4]>.5)k=f}log('door',k);if(k){await X.tapAt(k[0],k[1]);for(let i=0;i<4;i++){await p.waitForTimeout(700);await step(14);await shot('knock')}}
log('far rule after everything',await ev("[__FAR.on,__FAR.fly,OTR.F.on]"));
await X.put(-59,-4,.6);await ev("CTL.h=camS.yaw=2.95;1");await step(30);await ev("CTL.h=camS.yaw=2.95;1");await step(4);await shot('row-far');await X.put(-30,61,1.57);await step(40);await shot('row-maple');
};
