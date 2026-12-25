const outd=async()=>{for(let i=0;i<30;i++){const r=await ev("IN.on?(IN.lock=0,inStart(null,'you',null,'out',{fade:false}),0):1");if(r==='1')return;await W(400)}log('still in',await ev('IN.pid'))};
const where=async(x,z,y)=>{await outd();await K.put(x,z,y);await W(700)};
K.tag='s';await K.open({dir:'mine',date:'2026-12-26',hour:13.2,save:K.load(K.S14),prof:'s',fresh:1,wait:5000});await K.free();await ev("window.zz=setInterval(()=>{EYE.rest.idle=0;f6Due=()=>false;try{KR.dn=1}catch(e){}},300);1");
K.files=[];const J=()=>ev(`JSON.stringify([+YOU.x.toFixed(1),+YOU.z.toFixed(1),SNW.cur&&+SNW.cur.r.toFixed(2),+SNW.d.toFixed(1),SNW.err])`);
await where(94.0,44.5,0);await W(1000);await K.shot();
await K.go(0.05,1,1.2,1);await K.shot();await K.go(1,.1,2.2,1);await K.shot();log(await J());
await K.go(.8,-.6,2,1);await K.shot();log(await J());await K.go(.1,-1,2,1);await K.shot();log(await J());await K.go(-1,-.5,2,1);await K.shot();log(await J());await K.go(-1,.3,2,1);await K.shot();log(await J());await K.up();await W(600);await K.shot();
log(K.errs.slice(0,3));K.sheet(4,340);
