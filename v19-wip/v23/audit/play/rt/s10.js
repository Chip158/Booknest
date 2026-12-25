const opn=async(h=13.2,date='2026-12-26',o={})=>{await K.open(Object.assign({dir:'mine',date,hour:h,save:K.load(K.S14),prof:'s',fresh:1,wait:4500},o));await K.free();await ev("krlCoal=()=>0;window.zz=setInterval(()=>{EYE.rest.idle=0;f6Due=()=>false},300);1")};
const outd=async()=>{for(let i=0;i<30;i++){const r=await ev("IN.on?(IN.lock=0,inStart(null,'you',null,'out',{fade:false}),0):1");if(r==='1')return;await W(400)}log('still in',await ev('IN.pid'))};
const where=async(x,z,y)=>{await outd();await K.put(x,z,y);await W(700)};
const J=()=>ev(`JSON.stringify([+YOU.x.toFixed(1),+YOU.z.toFixed(1),SNW.cur&&+SNW.cur.r.toFixed(2),+SNW.d.toFixed(1),SNW.err,SNW.men.map(m=>[m.b.map(v=>+v.toFixed(2)),m.d]),SNW.mo&&SNW.mo.ph,!!SNW.ed])`);
K.tag='s';await opn();K.files=[];await where(91.2,41.4,-1.0);await W(1200);
for(const [x,z] of [[97,41],[104,42]]){log(await K.walk(x,z,1.2,12),await J());await K.shot()}
await K.go(-1,.2,.8,1);await K.shot();for(const [x,z] of [[98,45.5],[93,44]]){log(await K.walk(x,z,1.2,12),await J());await K.shot()}
await W(900);await K.shot();log(K.errs.slice(0,3));K.sheet(3,380);
