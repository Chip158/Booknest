const D0='/tmp/claude-0/s/506499491324/scratchpad/v23/j5/test';K.tag='stk';K.n=0;K.files=[];K.sn=0;K.dn=0;await K.open({dir:D0,date:'2026-12-27',hour:14.5,save:K.s14(),dsf:1.5});await K.adv(2);await K.drag(90,300,300,420,.6);await K.start();await K.until('__LMP.arr>1&&!BOOT.el?1:0',90);await K.adv(8);
log(await K.ev(`(()=>{const o=[];for(let z=50;z<=58;z+=.5){let s='';for(let x=20;x<=30;x+=.5)s+=!walkable(x,z)?'w':COL.hit(x,z,.36)?'#':'.';o.push(z+' '+s)}return o.join('\\n')})()`));
log(await K.ev(`(()=>{const o=[];for(const [X,Z] of [[53.1,33],[133,61.2],[-60.2,-6]]){for(let z=Z-3;z<=Z+3;z+=.5){let s='';for(let x=X-4;x<=X+4;x+=.5)s+=!walkable(x,z)?'w':COL.hit(x,z,.36)?'#':'.';o.push(z.toFixed(1)+' '+s)}o.push('')}return o.join('\\n')})()`));
await K.walk(26,52.6,{max:60,near:.8});await K.look();await K.shot();for(let i=0;i<6;i++){await K.stick(-1,0,.5)}await K.up();await K.look();await K.shot();
// his own finger: does he slide along what blocks him?
const q=async(x,z)=>JSON.parse(await K.ev(`(()=>{const x=${x}-YOU.x,z=${z}-YOU.z,s=Math.sin(camS.yaw),c=Math.cos(camS.yaw),l=Math.hypot(x,z)||1;return JSON.stringify([(x*c-z*s)/l,-(x*s+z*c)/l,YOU.x,YOU.z])})()`));
for(let i=0;i<12;i++){const d=await q(-10,52.4);await K.stick(d[0],d[1],.4);if(i%2)log(d[2].toFixed(1),d[3].toFixed(1))}await K.up();await K.shot();K.sheet(3,390);await K.close();
