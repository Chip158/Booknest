// a whole snow person by touch at a place: P0 = first ball's way, from the ball that lies there
const face=async(film)=>{
const pos=async(k,i=0)=>JSON.parse(await ev(`(()=>{const t=SNW.ed.I.filter(t=>t.k==='${k}'&&!t.on)[${i}];if(!t)return 0;const p=t.g.position,q=project(p.x,p.y+.03,p.z);return [q.x,q.y]})()`));
const on=async(b,a,e)=>JSON.parse(await ev(`(()=>{const m=SNW.ed.m,Y=[m.b[0]*.86];for(let i=1;i<m.b.length;i++)Y.push(Y[i-1]+m.b[i-1]*.76+m.b[i]*(i>1?.80:.72));const r=m.b[${b}],A=${a}+m.ry,c=Math.cos(${e});const q=project(m.x+Math.sin(A)*c*r,m.g.position.y+Y[${b}]+Math.sin(${e})*r,m.z+Math.cos(A)*c*r);return [q.x,q.y]})()`));
const T1=async(ty,x,y)=>T(ty,ty==='touchEnd'?[]:[{x,y,id:3}]);
const drag=async(k,b,a,e,mid)=>{const f=await pos(k);if(!f){log('no',k);return}const t=await on(b,a,e);t[1]+=46;await T1('touchStart',f[0],f[1]);for(let i=1;i<=6;i++){await T1('touchMove',f[0]+(t[0]-f[0])*i/6,f[1]+(t[1]-f[1])*i/6);await sim(.07);if(mid&&film&&i===4)await fgrab()}await sim(.2);await T1('touchEnd');await sim(.45)};
const draw=async(b,P)=>{let q=await on(b,P[0][0],P[0][1]);await T1('touchStart',q[0],q[1]);for(let k=1;k<P.length;k++)for(let i=1;i<=3;i++){const p=P[k-1],r=P[k],u=i/3;q=await on(b,p[0]+(r[0]-p[0])*u,p[1]+(r[1]-p[1])*u);await T1('touchMove',q[0],q[1]);await sim(.035)}await T1('touchEnd');await sim(.2)};
const tops=JSON.parse(await ev('JSON.stringify(SNW.ed.I.map(t=>[t.k,!!SNW.IT[t.k].top]))'));log(tops.map(q=>q[0]).join());
await drag('coal',2,-.38,.22,1);await drag('coal',2,.38,.22);await draw(2,[[-.52,-.18],[-.3,-.36],[0,-.44],[.3,-.36],[.52,-.18]]);await drag('carrot',2,0,.02,1);if(film)await fgrab();
await drag('scarf',1,0,.7);await drag('stick',1,-1.45,.15);await drag('stick',1,1.45,.35);const tp=tops.find(q=>q[1]);if(tp)await drag(tp[0],2,.1,1.2,1);const o=tops.find(q=>!q[1]&&!/coal|carrot|stick|scarf/.test(q[0]));if(o)await drag(o[0],0,.35,.35);if(film)await fgrab()};
const done=async()=>{await sim(.3);await wt(400);await tap(330,38);await wt(300);await ev('window.__dr=1;1');await sim(1.4);await fgrab();await sim(1.8);await fgrab();await sim(2.4);await fgrab()};
const person=async(P1,P2,o={})=>{log('1',await roll(P1,{film:o.f||8}));await fgrab();await sim(.8);
 // the second one: scoop by the tag
 const b0=JSON.parse(await ev('JSON.stringify(SNW.L.filter(b=>b.r>.3).map(b=>[b.x,b.z,b.r])[0]||0)'));log('big',b0);if(P2.go)await walkTo(P2.go[0],P2.go[1],{near:.6});await sim(1.6);await fgrab();const t=await tag('snowball|One more',6);log(await J1());await sim(.3);if(!t)return;
 log('2',await roll(P2.p.concat([[b0[0],b0[1]]]),{film:o.f||8}));
 for(let i=0;i<30;i++){await sim(.6);if(i%2===0)await fgrab();if((await ev('!!SNW.ed'))==='true')break}log(await J1());await sim(2);await fgrab();if((await ev('!!SNW.ed'))!=='true')return;await face(1);await done();await says(1500);log(await J1())};
