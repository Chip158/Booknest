await load({hour:14.2,date:'2027-01-05'});await ev('IN.on?(IN.lock=0,inStart(null,"you",null,"out",{fade:false}),0):1');await sim(1);await ev('S.trip=null;G.mode="idle";krlCoal=()=>0;1');
await go(99,46,0);await sim(1);await ev(`SNW.L.slice().forEach(b=>{b.m.visible=false});SNW.L.length=0;window.mm={x:98,z:43.5,ry:0,b:[.62,.46,.32],it:[],dr:[],n:'',d:0,fr:1};SNW.men.push(mm);SNW.build(mm,1);YOU.x=99.4;YOU.z=44.4;1`);await bring(2.4);await sim(.5);log(await ev('SNW.open(mm)'));await sim(2);await fgrab();
const pos=async(k,i=0)=>JSON.parse(await ev(`(()=>{const t=SNW.ed.I.filter(t=>t.k==='${k}'&&!t.on)[${i}];const p=t.g.position,q=project(p.x,p.y+.03,p.z);return [q.x,q.y]})()`));
// where on the screen is ball b at (a,e)?
const on=async(b,a,e)=>JSON.parse(await ev(`(()=>{const m=mm,Y=[m.b[0]*.86];for(let i=1;i<m.b.length;i++)Y.push(Y[i-1]+m.b[i-1]*.74+m.b[i]*.72);const r=m.b[${b}],A=${a}+m.ry,c=Math.cos(${e});const q=project(m.x+Math.sin(A)*c*r,m.g.position.y+Y[${b}]+Math.sin(${e})*r,m.z+Math.cos(A)*c*r);return [q.x,q.y]})()`));
const T1=async(ty,x,y)=>T(ty,ty==='touchEnd'?[]:[{x,y,id:3}]);
const drag=async(k,b,a,e,mid)=>{const f=await pos(k),t=await on(b,a,e);t[1]+=46;await T1('touchStart',f[0],f[1]);for(let i=1;i<=6;i++){await T1('touchMove',f[0]+(t[0]-f[0])*i/6,f[1]+(t[1]-f[1])*i/6);await sim(.07);if(mid&&i===4)await fgrab()}await sim(.2);await T1('touchEnd');await sim(.45)};
const draw=async(b,P)=>{let q=await on(b,P[0][0],P[0][1]);await T1('touchStart',q[0],q[1]);for(let k=1;k<P.length;k++)for(let i=1;i<=3;i++){const p=P[k-1],r=P[k],u=i/3;q=await on(b,p[0]+(r[0]-p[0])*u,p[1]+(r[1]-p[1])*u);await T1('touchMove',q[0],q[1]);await sim(.035)}await T1('touchEnd');await sim(.2)};
log(await ev(`SNW.ed.I.map(t=>[t.k,...(p=>[p.x|0,p.y|0])(project(t.g.position.x,t.g.position.y,t.g.position.z))])`));
await drag('coal',2,-.38,.22,1);await drag('coal',2,.38,.22);await drag('carrot',2,0,.02,1);await fgrab();
await draw(2,[[-.45,-.22],[-.3,-.36],[0,-.44],[.3,-.36],[.45,-.22]]);await fgrab();
await drag('scarf',1,0,.7);await drag('stick',1,-1.45,.15);await fgrab();await drag('stick',1,1.45,.35);await drag('crown',2,.1,1.2,1);await drag('coal',1,0,.35);await drag('coal',1,0,-.05);await drag('donut',0,.35,.35);await fgrab();
await tag('done');await sim(1.4);await fgrab();await sim(1.8);await fgrab();await sim(2.4);await fgrab();await fend('ed2',6);await says();log(await ev('JSON.stringify(S.you.snw)'));log(await ev('renderer.info.render.triangles'));
