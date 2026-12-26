const D0='/tmp/claude-0/s/506499491324/scratchpad/v23/j5/test';K.tag='yd';K.n=0;K.files=[];K.sn=0;K.dn=0;
const op=async(date,hour)=>{await K.open({dir:D0,date,hour,save:K.s14(),dsf:1.5});await K.adv(2);await K.drag(90,300,300,420,.6);await K.start();await K.until('__LMP.arr>1&&!BOOT.el?1:0',90);await K.adv(6)};
const q=async(x,z)=>JSON.parse(await K.ev(`(()=>{const x=${x}-YOU.x,z=${z}-YOU.z,s=Math.sin(camS.yaw),c=Math.cos(camS.yaw),l=Math.hypot(x,z)||1;return JSON.stringify([(x*c-z*s)/l,-(x*s+z*c)/l,l])})()`));
const to=async(x,z,n)=>{for(let i=0;i<n;i++){const d=await q(x,z);if(d[2]<.8)break;await K.stick(d[0],d[1],.25);if((await K.ev('TK.open?1:0'))==='1'){await K.up();log('a talk opened by itself with',await K.ev('TK.id'));await K.shot('talk');await K.ev('talkClose()');await K.adv(1)}}await K.up()};
await op('2026-12-29',13);await to(40,57,60);await to(40,50,40);await to(26,50.5,60);await K.look();await K.shot('yard');
let r='';for(let i=0;i<40&&!Array.isArray(r);i++){r=await K.find('Go to Mocha');if(!Array.isArray(r))await K.adv(.5)}log('go tag',r);if(Array.isArray(r)){await K.tapAt(r[0],r[1]);for(let i=0;i<8;i++){await K.adv(3);await K.look();if(i%2)await K.shot('go')}}
await K.close();await op('2026-12-30',18.3);await K.tap('Light',3);await K.adv(26);
await K.walk(100,30,{max:90});await K.look();for(let i=0;i<14;i++){const d=await q(108,22);await K.stick(d[0],d[1],.4)}await K.up();await K.adv(1);await K.look();await K.shot('ice');
for(let i=0;i<30;i++){const d=await q(100,36);if(d[2]<1)break;await K.stick(d[0],d[1],.4);if(i%6===5)await K.look()}await K.up();await K.adv(1.5);await K.look();await K.shot('off');await K.asks();K.sheet(9,280);await K.close();
