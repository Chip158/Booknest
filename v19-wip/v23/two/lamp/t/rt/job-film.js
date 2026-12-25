K.tag='F';K.n=0;K.files=[];const S0=K.load(K.S14);S0.xm={y:2026,o:65535,u:1};const now=new Date('2026-12-28T17:10:00-08:00').getTime();S0.lastSeen=now-5*36e5;
const T3=(t,x,y)=>K.cdp.send('Input.dispatchTouchEvent',{type:t,touchPoints:t==='touchEnd'?[]:[{x,y}]});
await K.open({dir:'fin',date:'2026-12-28',hour:17.17,save:S0,prof:'F',fresh:1,dsf:1,phone:1,fog:async p=>{await K.W(1500);await K.shot('fog0');await T3('touchStart',90,300);for(let i=0;i<26;i++){await T3('touchMove',90+(i%2?210:0)*((i%13)/13+.1),300+i*13);await K.W(25)}await T3('touchEnd');await K.shot('fog1')}});
await ev("WX.at=()=>'snow';WEATHER.kind='snow';WEATHER.t=1e9;KR.metNow&&KR.metNow();1");
const st="JSON.stringify([BOOT.shown||0,__LMP.arr,+(__LMP.ot||0).toFixed(1),__LMP.un,wdL.on,wdL.arm,G.act&&G.act.fx,G.mode,+G.x.toFixed(0),+G.z.toFixed(0),__LMP.err,navigator.webdriver,document.body.className])";
await K.until("BOOT.shown?1:0",200,60);log('shown',await ev(st));
for(let i=0;i<9;i++){await K.shot();log(await ev(st));await K.W(100)}
await K.until("__LMP.arr>1?1:0",60);await K.shot('street');log(await ev(st));log('tap',await K.tap('Light the first lamp',30));
const E0=Date.now()+240000;let nx=0;while(Date.now()<E0){const r=JSON.parse(await ev("JSON.stringify([__LMP.on,+__LMP.t.toFixed(1),__LMP.err])"));if(!r[0])break;if(r[1]>=nx){nx=r[1]+1.1;await K.shot()}else await K.W(50)}
await K.W(1500);await K.shot('end');log(await ev("JSON.stringify([S.lmp,HH.inv?1:0,G.act&&G.act.doing,G.mode,FL.err||0,__LMP.err])"));await K.W(6000);await K.shot('end2');await K.said();await K.ui();log(await ev("JSON.stringify([S.lmp,HH.inv?1:0,G.act&&G.act.doing,G.mode,TAG.L.filter(t=>t.on).map(t=>t.c&&t.c[1])])"));K.keep=1;K.sheet(9,215);await K.close();
