K.tag='T';K.n=0;K.files=[];const S0=K.load(K.S14);S0.xm={y:2026,o:65535,u:1};S0.lmp=[3,1];
const T3=(t,x,y)=>K.cdp.send('Input.dispatchTouchEvent',{type:t,touchPoints:t==='touchEnd'?[]:[{x,y}]});
await K.open({dir:'fin',date:'2026-12-29',hour:18.2,save:S0,prof:'T',fresh:1,dsf:1,phone:1});await ev("KR.busy=()=>true;1");
const st=()=>ev("JSON.stringify([__LMP.arr,+(__LMP.ot||0).toFixed(1),__LMP.on,+(__LMP.t||0).toFixed(1),camS.yaw.toFixed(2),+YOU.x.toFixed(1),+YOU.z.toFixed(1),CAM.cur&&CAM.cur.owner,S.lmp,__LMP.un,__LMP.err,document.body.className])");
await K.until("__LMP.ot>1.2?1:0",220,60);await K.shot('a');log(await st());
await T3('touchStart',80,730);await K.W(60);await T3('touchMove',85,690);await K.shot('b');log(await st());for(let i=0;i<14;i++){await T3('touchMove',84+(i%2),672);await K.W(120)}await K.shot('c');log(await st());await T3('touchEnd');await K.shot('d');log(await st());
log(await K.tap('Light the first lamp',20));await K.until("__LMP.t>5?1:0",90,60);await K.shot('e');log(await st());await T3('touchStart',80,730);await T3('touchMove',84,690);await K.W(100);await T3('touchMove',84,660);await K.W(300);await K.shot('f');log(await st());await K.W(1200);await K.shot('g');await T3('touchEnd');log(await st());await K.W(1500);await K.shot('h');log(await ev("JSON.stringify([GLOWPTS.u.uPo.value,wdX.po,wdO.mv,LWV.k[__LMP.i],__FAR.on,__FAR.k])"));
// the other opening: Mocha. Closed for some minutes, opened again
await ev("SET.open=1;saveSet();save();1");await K.p.reload({waitUntil:'load',timeout:120000});await K.until("BOOT.shown?1:0",220,200);await K.W(2500);await K.shot('m');log(await st());await K.tapAt(200,300);await K.W(1500);await K.shot('m2');log(await st());
await ev("SET.open=0;saveSet();save();1");await K.p.reload({waitUntil:'load',timeout:120000});await K.until("__LMP.ot>.3||__LMP.arr>1?1:0",220,60);await K.shot('s');log(await st(),await ev("[awayMs,__LMP.kind].join()"));await K.until("__LMP.arr>1?1:0",60,60);await K.W(700);await K.shot('s2');log(await st());
K.sheet(7,260);await K.close();
