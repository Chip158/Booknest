const T={tag:'dd',dir:'s2',o:{date:'2026-12-28',hour:10.5},n:14};
K.tag=T.tag;K.keep=1;
await K.open(Object.assign({dir:T.dir||'s1',prof:'d'+T.tag,fresh:1,dsf:T.dsf||1},T.o,{save:T.save}));
await K.until(`BOOT.shown?1:0`,40);
for(const x of [.5,2.5,4,5.5]){await K.until(`__LMP.at>=${x}||__LMP.arr>1?1:0`,20,60);await K.shot()}
await K.until(`__LMP.arr>1?1:0`,30);
for(let i=0;i<(T.n||10);i++){await K.shot();log(await ev(`JSON.stringify([__LMP.arr,__LMP.err,HH.on,HH.inv?1:0,G.act&&G.act.fx,G.act&&G.act.doing,G.mode,+YOU.x.toFixed(0),+YOU.z.toFixed(0),+G.x.toFixed(0),+G.z.toFixed(0)])`));const q=await K.find('Take his hand');if(!T.th&&Array.isArray(q)){T.th=1;await K.tap('Take his hand',1)}await K.W(3000)}
await K.ui();await K.said();K.sheet(T.cols||7);
