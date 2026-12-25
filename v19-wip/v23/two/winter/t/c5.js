// a tree folded near, then a jump far away, and back: every list of triangles must be as it was
await boot({hour:14.5,date:'2027-01-09',dsf:1,wait:1500});await sim(12);
await ev(`window.hsh=a=>{let h=7;for(let i=0;i<a.length;i++)h=(h*31+a[i])|0;return h};window.deg=a=>{let n=0;for(let i=0;i+2<a.length;i+=3)if(a[i]===a[i+1]||a[i+1]===a[i+2])n++;return n};1`);
const t=JSON.parse(await ev("(()=>{const t=trees.filter(t=>!t.maple).sort((a,b)=>Math.hypot(a.x-51,a.z-75)-Math.hypot(b.x-51,b.z-75))[0];window.tt=t;return JSON.stringify([t.x,t.z])})()"));
await go(56,66,2.4);await sim(2);const near=()=>ev("JSON.stringify((()=>{const P=tt.flPl;if(!P)return 0;return[P.on,P.k,P.parts.map(r=>[r.o.name||r.o.userData.batch,r.hit.length,r.o.geometry.drawRange.count<1e9?'short':'full',deg(r.o.geometry.index.array)])]})())");
await go(t[0]+.9,t[1]+.9,1);await sim(2);log('in the tree',await near());
await ev("window.gs=tt.flPl?tt.flPl.parts.map(r=>r.o.geometry):[];1");
await go(-90,14,1.57);for(let i=0;i<6;i++){await sim(.4);log('far',i,await near())}await sim(6);log('later',await near(),'lists',await ev("JSON.stringify(gs.map(g=>[g.index.count,deg(g.index.array)]))"),await ev("JSON.stringify([LKX.err,LKX.fine.n,LKX.fine.on,LKX.fine.saved,SNW.err,FL.err])"));
await go(56,66,2.4);await sim(3);await fgrab();log('back',await near());await go(t[0]-6,t[1]-5,-2.4);await sim(3);await fgrab();
// and the willow and the frost close by
await fend('c5',2);
