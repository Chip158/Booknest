// the whole thing once more with the last files, in his yard at dusk, by touch
await boot({hour:16.6,date:'2026-12-29',dsf:1,wait:1500});
await go(53.5,63.6,3.4);await sim(1.5);await fgrab();
log('1',await roll([[55.1,67.4],[56,71],[58,75],[60,77.2],[57,79],[55,76],[56.5,70.5],[58,68.5]],{film:14}));await sim(.8);await walkTo(56,66.5,{near:.7,max:4});await sim(2);await fgrab();log('why',await ev(`(()=>{const a=V21.act.find(a=>a.id==='snwscoop');return JSON.stringify([a.near(YOU.x,YOU.z),SNW.sq,SNW.sc_,SNW.busy(),!!SNW.sc,!!SNW.mo,SK.on,IN.on,LKX.at(YOU.x,YOU.z),floorType(YOU.x,YOU.z),STICK.id,YOU.moving,TAG.L.map(t=>[t.on,t.c&&t.c[0],t.c&&t.c[2]&&(t.c[2].id||t.c[2])]),document.body.className,popBusy(),POP.busy,typeof HH!=='undefined'&&HH.on])})()`));const t=await tag('One more|snowball',6);await sim(.3);
if(t){log('2',await roll([[54,70.5],[55.5,74.5],[59,73.5]],{film:9,keep:1}));for(let k=0;k<3;k++){const b1=JSON.parse(await ev('JSON.stringify(SNW.L.filter(b=>b.r>.4&&b!==SNW.cur&&Math.hypot(b.x-YOU.x,b.z-YOU.z)<24).map(b=>[b.x,b.z])[0]||0)'));if(!b1)break;log('3',b1,await roll([b1],{near:.2,max:8}));if((await ev('SNW.sc||SNW.hop?1:0'))==='1')break}
for(let i=0;i<30;i++){await sim(.6);if(i%2===0)await fgrab();if((await ev('!!SNW.ed'))==='true')break}await sim(3);await fgrab();await face(1);await done()}log(await J1());await fend('p5',8);
await says(1200);
