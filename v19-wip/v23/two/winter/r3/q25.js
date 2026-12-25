// a walk along places with trees in the snow; is there any glass or any twig without its tree?
await boot({hour:17.3,date:'2027-01-02',dsf:1,wait:1500});await sim(3);
const X=()=>ev('JSON.stringify(FLX.tw.map(t=>[+t.x.toFixed(0),+t.z.toFixed(0),t.maple?1:0,t.flPl.on,+t.flPl.k.toFixed(1),t.flPl.op,t.flPl.g?t.flPl.g.visible:0,(LKR.T.find(e=>e.t===t)||{n:-1}).n]))');
for(const [x,z,y] of [[52,64.8,1.57],[40,66.6,1.57],[-43.5,3.6,.3],[62,61.5,1.57],[-34,44,.2],[-40.1,27.1,2.0],[-33,23.4,-2.18],[-57,20,1.57],[10,3.5,-1.57],[60,77,2.6],[88,43,0],[-31,46,-2.4],[-38,8.6,1.4],[56.6,64.2,1.57],[-20.4,26.6,3.1]]){await go(x,z,y);await sim(2.5);await wt(200);await fgrab();log(x,z,await X())}
await fend('q25',6);
