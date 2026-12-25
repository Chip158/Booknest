K.tag='H';K.n=0;K.files=[];const S0=K.load(K.S14);S0.xm={y:2026,o:65535,u:1};S0.lmp=[3,1];const now=new Date('2026-12-29T18:12:00-08:00').getTime();S0.lastSeen=now-5*36e5;
await K.open({dir:'fin',date:'2026-12-29',hour:18.2,save:S0,prof:'H',fresh:1,dsf:1,phone:1});await ev("KR.metNow&&KR.metNow();1");
const st=()=>ev("JSON.stringify([__LMP.arr,HG.ph,__LMP.on,+(__LMP.t||0).toFixed(1),CAM.cur&&CAM.cur.owner,S.lmp,__LMP.err,visitor.userData.al&&visitor.userData.al.hb,__LMP.hug,FL.err||0])");
await K.until("__LMP.arr>1?1:0",240,60);for(let i=0;i<4;i++){await K.shot();log(await st());await K.W(500)}
log(await K.tap('Light the first lamp',40));for(const t of [.5,1.6,2,2.4,2.9,4,7,9]){await K.until("__LMP.t>="+t+"||!__LMP.on?1:0",60,40);await K.shot();log(await st())}await K.until("__LMP.on?0:1",60);await K.W(1500);await K.shot();await K.W(4000);await K.shot();log(await st());
K.sheet(7,260);await K.close();
