module.exports=async C=>{const{X,p,ev,step,shot,at,go,to,log}=C;await go();await at(-150,24,-20,3.14);const S=()=>ev("[+OTR.F.r.toFixed(2),+OTR.F.h.toFixed(2),+OTR.F.vy.toFixed(1),+JOY.x.toFixed(2),+JOY.y.toFixed(2),+(OTR.F.ux||0).toFixed(2),STICK.id!==null,ptrs.size]");
const hz=async(n)=>{await p.evaluate(n=>{window.__draw=0;for(let i=0;i<n;i++)window.__step(1,1000/60)},n)};
log('rest',await S());
// right hand: starts at 300,650
await X.touch('touchStart',[[300,650,1]]);await p.waitForTimeout(30);await hz(3);for(let i=1;i<=6;i++){await X.touch('touchMove',[[300+i*9,650,1]]);await hz(1)}log('right thumb pushed 54 px in .1 s',await S());await hz(12);log('+.2 s',await S());await hz(18);log('+.5 s',await S());await shot('right-thumb');
// drifts far out, then comes back 30 px
for(let i=1;i<=8;i++){await X.touch('touchMove',[[354+i*4,650,1]]);await hz(1)}const a=await S();for(let i=1;i<=5;i++){await X.touch('touchMove',[[386-i*16,650,1]]);await hz(1)}log('drifted out',a,'80 px back',await S());await hz(20);log('+.33 s',await S());
await X.touch('touchEnd',[]);await hz(6);log('lifted +.1',await S());await hz(24);log('+.5',await S());await hz(30);log('+1.0',await S());
// two fingers: the left one steers, the right one looks
await X.touch('touchStart',[[90,700,1]]);await hz(3);await X.touch('touchMove',[[130,700,1]]);await hz(20);await X.touch('touchStart',[[130,700,1],[300,400,2]]);await hz(2);for(let i=1;i<=10;i++){await X.touch('touchMove',[[130,700,1],[300-i*9,400,2]]);await hz(1)}log('two fingers',await S());await shot('two-fingers');await X.touch('touchEnd',[[130,700,1]]);await p.waitForTimeout(80);await hz(4);log('second lifted, first still steers',await S());await X.touch('touchMove',[[60,700,1]]);await hz(20);log('first goes left',await S());await X.touch('touchEnd',[]);await hz(60);log('all up +1 s',await S());
// pinch, both at once
await X.touch('touchStart',[[150,500,1],[240,500,2]]);await hz(2);for(let i=1;i<=8;i++){await X.touch('touchMove',[[150-i*6,500,1],[240+i*6,500,2]]);await hz(1)}log('pinch',await S());await X.touch('touchEnd',[]);await p.waitForTimeout(100);await hz(40);log('after',await S(),await C.st());
// real thumb: small jittery corrections for 20 s, 60 Hz; how much does it swing?
let mx=0,px=0,L=[];await X.touch('touchStart',[[90,700,1]]);let x=90,y=700,sd=5;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};for(let i=0;i<120;i++){x=90+(R()-.5)*26;y=700+(R()-.5)*20;await X.touch('touchMove',[[x,y,1]]);await hz(6);const q=await S();mx=Math.max(mx,Math.abs(q[0]));L.push(q[0])}log('jitter 13 px for 12 s: biggest lean',mx,await C.st());await X.touch('touchEnd',[]);
};
