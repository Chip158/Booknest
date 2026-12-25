module.exports=async C=>{const{X,p,ev,step,stick,film,shot,list,at,go,to,log,find}=C;
const calm="G.act=null;G.mode='idle';G.ride=G.lift=G.lh=null;G.biking&&parkBike();G.vx=G.vz=0;G.timer=90;mocha.visible=true;G.sleep=0;S.needs.energy=70;HG.seen=Date.now()+1e7;HG.ph='';";
// the red door
await X.put(-69.2,62.9,3.14);await ev(calm+'G.x=-66.8;G.z=63.4;1');await step(14);let k=null;for(let i=0;i<16&&!k;i++){await step(8);const f=await find('Knock on the red door');if(f&&f[4]>.5)k=f}log('door',k,await ev('[YOU.x,YOU.z]'));if(k){await X.tapAt(k[0],k[1]);for(let i=0;i<5;i++){await p.waitForTimeout(650);await step(10);await shot('knock')}}
await go();await step(330);{const q=await ev("(()=>{const v=mocha.position.clone();v.y+=.2;v.project(camera);return [(v.x*.5+.5)*innerWidth,(.5-v.y*.5)*innerHeight]})()");await X.tapAt(q[0],q[1]);await step(20);log('tapped Mocha in the air',q,await ev('[OTR.F.on,camS.mode,OTR.F.bk]'));await shot('boop');await X.tapAt(200,600);await step(6);log('tapped the air',await ev('[OTR.F.on,camS.mode]'))}
// low over the bay: the orca, text after the jump
await at(-190,5,-70,.9,.1);await ev("OTR.F.y=4.2;OTR.F.said={ctl:1,town:1};OTR.F.lo=0;SEA.ev=null;SEA.pend=null;1");for(let i=0;i<40;i++){await step(6);if(await ev("!!OTR.F.said.orca"))break}for(let i=0;i<9;i++){await step(10);await shot('orca');await p.waitForTimeout(200)}
// like a person who wants to the market steps: from the bay, thumb down, then let go
await at(-150,9,2,1.65,.1);await stick(0,.85);await film(3,.8,'land');await stick(.1,.85);await film(2,.8,'land');await stick(0,0);for(let i=0;i<12&&await ev('OTR.F.on');i++)await film(1,1.2,'land');log(await ev('[OTR.F.on,OTR.F.m.id]'));await step(30);await shot('steps');for(let i=0;i<10;i++){await step(12);const f=await find('(Climb into|Fly) the seaplane');if(f&&f[4]>.5){log('tag at the market',f);await shot('tag');await X.tapAt(f[0],f[1]);await step(30);log('off again',await ev('[OTR.F.on,OTR.F.ph,OTR.F.m.id,OTR.F.mo]'));break}}
await film(9,1.3,'off');await ev("P21R.el.click();1");for(let i=0;i<45&&await ev('OTR.F.on');i++)await step(30);await step(30);await shot('home');log(await ev('[OTR.F.on,OTR.F.m.id,YOU.x,YOU.z]'));
};
