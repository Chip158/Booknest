// A in the snow person scene, evening, whole by touch, Mocha stays; C colour; B the fir at the hop
await boot({hour:18.6,date:'2026-12-28',dsf:1,wait:1500});
await go(53.5,63.6,3.4);await sim(1.5);await fgrab();
log('1',await roll([[55.1,67.4],[56,71],[58,75],[60,77.2],[57,79],[55,76],[57,72]],{film:14}));await sim(.8);await walkTo(56.4,69.4,{near:.7,max:4});await sim(2);await fgrab();const t=await tag('One more|snowball',6);await sim(.3);
if(t){log('2',await roll([[54.5,71],[56,75],[59,74]],{film:12,keep:1}));for(let k=0;k<3;k++){const b1=JSON.parse(await ev('JSON.stringify(SNW.L.filter(b=>b.r>.4&&b!==SNW.cur&&Math.hypot(b.x-YOU.x,b.z-YOU.z)<24).map(b=>[b.x,b.z])[0]||0)'));if(!b1)break;for(let i=0;i<60;i++){const q=JSON.parse(await ev(`(()=>{const o=SNW.cur||YOU,y=camS.yaw,dx=${b1[0]}-o.x,dz=${b1[1]}-o.z,d=Math.hypot(dx,dz)||1,c=Math.cos(y),s=Math.sin(y);return JSON.stringify([(c*dx-s*dz)/d,(s*dx+c*dz)/d,SNW.sc||SNW.hop?1:0])})()`));if(q[2])break;await thumb.to(q[0]*46,q[1]*46);await sim(.15)}if((await ev('SNW.sc||SNW.hop?1:0'))==='1')break}await sim(.35);await fgrab();await sim(.35);await thumb.up();await fgrab();
for(let i=0;i<30;i++){await sim(.6);if(i%2===0)await fgrab();if((await ev('!!SNW.ed'))==='true')break}await sim(3.5);await fgrab();log('ed',await J1());
// he looks at it for a long while: Mocha stays
for(let i=0;i<2;i++){await sim(18);await fgrab();log('wait',i,await ev('[SNW.mo&&SNW.mo.ph,+Math.hypot(G.x-SNW.ed.m.x,G.z-SNW.ed.m.z).toFixed(1),mocha.visible]'))}
await face(1);await done();log('after',await ev('[SNW.mo&&SNW.mo.ph,SNW.ph,SNW.fin]'));for(let i=0;i<4;i++){await sim(.7);await fgrab()}}log(await J1());await fend('q30',8);
log(await ev(ALL));for(const [x,z,y] of [[-43.5,3.6,.3],[52,64.8,1.57],[-54,-104,1.57],[10,3.5,1.57]]){await go(x,z,y);await sim(2.5);await wt(200);await fgrab()}log(await ev('JSON.stringify([SNW.err,FSH.err,LKX.err,FL.err||0,V21R.err||0,EYE.err,renderer.info.programs.length])'));await fend('q30b',4);await shut_();
