K.tag='U';K.n=0;K.files=[];const S0=K.load(K.S14);S0.xm={y:2026,o:65535,u:1};S0.lmp=[6,1];
const T3=(t,x,y)=>K.cdp.send('Input.dispatchTouchEvent',{type:t,touchPoints:t==='touchEnd'?[]:[{x,y}]});
await K.open({dir:'fin',date:'2026-12-29',hour:18.2,save:S0,prof:'U',fresh:1,dsf:1,phone:1});await ev("KR.busy=()=>true;1");
const st=()=>ev("JSON.stringify([__LMP.arr,__LMP.on,+(__LMP.t||0).toFixed(1),camS.yaw.toFixed(2),+YOU.x.toFixed(1),+YOU.z.toFixed(1),CAM.cur&&CAM.cur.owner,S.lmp,__LMP.un,__LMP.err,LWV.k[__LMP.i],__FAR.on,GLOWPTS.u.uPo.value,wdO.mv])");
await K.until("__LMP.arr>1?1:0",240,60);await K.shot('a');log(await st());log(await K.tap('Light the first lamp',30));await K.until("__LMP.t>5.5?1:0",120,60);await K.shot('e');log(await st());await T3('touchStart',80,730);await T3('touchMove',84,690);await K.W(80);await T3('touchMove',84,660);await T3('touchEnd');await K.shot('f');log(await st());await K.W(1500);await K.shot('g');log(await st());await K.W(1500);await K.shot('h');
// once more: skipped by a tap, evening 8 (short)
await ev("S.lmp=[7,1];1");await K.W(2500);log(await K.tap('Light the first lamp',30));await K.until("__LMP.t>3.4?1:0",90,60);await K.shot('i');await K.tapAt(200,400);const t0=Date.now();await K.until("__LMP.on?0:1",120,60);log('tap to end s',(Date.now()-t0)/1000,await st());await K.W(1200);await K.shot('j');
K.sheet(7,260);await K.close();
