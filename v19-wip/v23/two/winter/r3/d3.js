await boot({hour:13,date:'2026-12-28',dsf:1,wait:2500});await sim(4);
const U=()=>ev(`(()=>{const L=PF.L.filter(g=>g.idn);const alive=new Set(L.flatMap(g=>g.on&&!g.dead?g.S.map(s=>s.o):[]));let loose=0,n=0;const by={};for(const o of WORLD.children)if(o.isMesh&&o.material===vegM&&o.userData.cell){n++;if(!alive.has(o))loose++;by[o.userData.batch]=(by[o.userData.batch]||0)+1}return JSON.stringify({units:L.length,on:L.filter(g=>g.on&&!g.dead).length,dead:L.filter(g=>g.dead).length,pieces:n,loose,by,live:PF.live.size,fine:LKX.fine.n,saved:LKX.fine.saved})})()`);
log(await U());log(await ev('JSON.stringify(polMeasure())'));
for(const [x,z,y] of [[36,3.6,1.57],[-34,44,.2],[-57,-2,1.57],[62,61.5,1.57],[36,3.6,1.57]]){await go(x,z,y);await sim(3);await wt(300);log(x,z,await U(),await ev('(()=>{const r=polMeasure();return [r.draws,Math.round(r.tris/1000)].join("/")})()'))}
await shut_();
