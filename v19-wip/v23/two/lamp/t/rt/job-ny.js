K.tag='ny';K.n=0;K.files=[];const S0=K.load(K.S14);S0.xm={y:2026,o:65535,u:1};S0.lmp=[4,1];
await K.open({dir:'mine',date:'2026-12-31',hour:23+53/60,save:S0,prof:'ny',fresh:1,dsf:1.5,phone:1});
const st=()=>ev("JSON.stringify([new Date().toTimeString().slice(0,8),YR.ny.s&&+YR.ny.s.toFixed(1),__LMP.arr,__LMP.un,YR.ny.cam&&YR.ny.cam.k,YR.ny.sn,YR.ny.z,YR.ny.log.join('/'),+YOU.x.toFixed(1),+YOU.z.toFixed(1),G.act&&(G.act.hx||G.act.fx||G.act.doing),G.mode,Math.round(Math.hypot(G.x-YOU.x,G.z-YOU.z)),YLE.ny.length,YLE.ny.filter(p=>p.yh).length,S.yr,YR.ny.err,YR.fw.err||0,bubble.className,bubble.textContent.slice(0,30),+getComputedStyle(bubble).opacity])");
await K.until("BOOT.shown?1:0",300,200);log('shown',await st());await K.shot('open');await K.until("__LMP.arr>1?1:0",90,200);await K.shot('street');log(await st());await K.ui();
await K.until("YR.ny.s>-240?1:0",400,500);await K.W(1500);await K.shot('call');await K.ui();log(await st(),await K.tap('Go down to the water',20));await K.W(2500);await K.shot('water');log(await st());
await K.until("YR.ny.s>-45?1:0",300,500);await K.shot('m45');log(await st());await K.until("YR.ny.s>-14?1:0",300,100);
const E0=Date.now()+75e3;while(Date.now()<E0){await K.shot();log(await st())}await K.until("YR.ny.s>82?1:0",90,200);for(let i=0;i<6;i++){await K.shot();log(await st());await K.W(1500)}
await K.tapAt(200,400);await K.W(1500);await K.shot('tap');log(await st());await K.go(0,1,2);await K.shot('walk');log(await st());await K.said();K.sheet(12,200);await K.close();
