// who stands before them after the lamp: puts two neighbours into the lane and looks
const fs=require('fs');(0,eval)(fs.readFileSync('pre.js','utf8'));await place(ev,step);
await ev("S.lmp=[3,1];__LMP.lit=0;__LMP.b=0;1");await step(30);await ev("YOU.x=46.6;YOU.z=61.9;__LMP.start();1");for(let i=0;i<120&&await ev("__LMP.on");i++)await step(8);await step(45);
const near="JSON.stringify([T.toFixed(1),(__LMP.qt||0).toFixed(1),__LMP.arr,CHARLOD.L.map(q=>{const o=q.obj,e=o.matrixWorld.elements;return [o.userData.castId||o.name,o.visible,q.lvl,+Math.hypot(e[12]-YOU.x,e[14]-YOU.z).toFixed(1),+e[12].toFixed(1),+e[14].toFixed(1)]}).filter(q=>q[3]<9),__PX.P.filter(p=>p.on&&Math.hypot(p.x-YOU.x,p.z-YOU.z)<9).map(p=>['px',p.g.visible,+p.x.toFixed(1),+p.z.toFixed(1),p.g===(p.q&&p.q.obj)])])";
log(await ev(near));log(await shot('a'));
await ev("{const A=TOWN.set.filter(t=>t.c.obj&&t.c.id!=='krampus').slice(0,2);A.forEach((t,i)=>{t.n.x=46.6+i;t.n.z=61.6;t.c.obj.position.x=46.6+i;t.c.obj.position.z=61.6;t.c.obj.visible=true});const p=__PX.P.find(p=>p.on);if(p){p.x=47.5;p.z=62.2;p.walk=null}window.__A=A.map(t=>t.c.id)}1");await step(3);
log(await ev(near),await ev("JSON.stringify(__A)"));log(await shot('b'));await step(20);log(await ev(near));log(await shot('c'));
