const outd=async()=>{for(let i=0;i<30;i++){const r=await ev("IN.on?(IN.lock=0,inStart(null,'you',null,'out',{fade:false}),0):1");if(r==='1')return;await W(400)}log('still in',await ev('IN.pid'))};
const where=async(x,z,y)=>{await outd();await K.put(x,z,y);await W(700)};
const J=()=>ev(`JSON.stringify([+YOU.x.toFixed(1),+YOU.z.toFixed(1),SNW.cur&&+SNW.cur.r.toFixed(2),+SNW.d.toFixed(1),SNW.err,SNW.men.map(m=>[m.b.map(v=>+v.toFixed(2)),m.d]),SNW.mo&&SNW.mo.ph,!!SNW.ed])`);
K.files=[];await where(91.2,41.4,-1.5);await W(1500);log(await ev(`JSON.stringify(SNW.L.map(b=>[b.x,b.z,b.r]))`));await K.shot();
for(const [x,z] of [[97,41],[104,42],[107,46.5],[100,47.5],[94,46]]){log(await K.walk(x,z,1.2,12),await J());await K.shot()}
await W(500);await K.shot();log(K.errs.slice(0,3));K.sheet(4,340);
