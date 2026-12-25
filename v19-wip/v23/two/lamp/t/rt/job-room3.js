K.tag='rm3';K.n=0;K.files=[];const S0=K.load(K.S14);S0.xm={y:2026,o:65535,u:1};S0.lmp=[4,20261231];
await K.open({dir:'mine',date:'2026-12-31',hour:23+57.6/60,save:S0,prof:'rm3',fresh:1,dsf:1,phone:1});
const st=()=>ev("JSON.stringify([new Date().toTimeString().slice(0,8),YR.ny.s&&+YR.ny.s.toFixed(1),IN.on&&IN.pid,YR.ny.cam&&YR.ny.cam.k,YR.ny.sn,YR.ny.z,YR.ny.log.join('/'),+YOU.x.toFixed(1),+YOU.z.toFixed(1),G.act&&(G.act.hx||G.act.fx||G.act.doing),Math.round(Math.hypot(G.x-YOU.x,G.z-YOU.z)),YLE.ny.length,S.yr&&S.yr.y,YR.ny.again?1:0,YR.ny.err])");
await K.until("__LMP.arr>1?1:0",300,200);await ev("window.__in=setInterval(()=>{try{window.__ev(`if(IN.on&&IN.pid==='cabin'){const w=toWorld(byId.cabin,0,0);YOU.x=w.x;YOU.z=w.z;clearInterval(window.__in)}1`)}catch(e){}},30);1");await ev("inStart('cabin','you',DOORS.find(d=>d.pid==='cabin'),'in');1");await K.until("IN.on&&IN.ph==='idle'?1:0",40);await K.W(2500);await K.shot('in');log(await st());await ev("youGesture('nap');1");await K.W(1500);await K.shot('bed');
await K.until("YR.ny.s>-88?1:0",200,400);await K.W(1500);await K.shot('call');log(await st());await K.ui();
await K.until("YR.ny.s>-10.6?1:0",200,100);while(+await ev("YR.ny.s")<2){await K.shot();log(await st());await K.W(300)}await K.W(1500);await K.shot('zero');await K.ui();log(await st(),await K.tap('Look outside',20));await K.W(2500);await K.shot('out');log(await st());
for(let i=0;i<34;i++){await K.shot();if(i%3===0)log(await st());await K.W(900);if(+await ev("YR.ny.again&&YR.ny.s>12?1:0"))break}
await K.said();K.sheet(12,190);await K.close();
