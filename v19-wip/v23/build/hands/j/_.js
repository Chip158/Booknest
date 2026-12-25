const opn=async(h=13.2,date='2027-01-09',o={})=>{await K.open(Object.assign({dir:'h',date,hour:h,save:K.load(K.S14),prof:'s',fresh:1,wait:4000,dsf:1,you:{x:40,z:61.5,yaw:3.14}},o));for(let i=0;i<60;i++){await ev("try{__LMP.arr=3;1}catch(e){0}");if(await ev("LM.built&&(typeof LKV==='undefined'||LKV.done)?1:0")==='1')break;await W(500)}await K.free();await ev("krlCoal=()=>0;window.zz=setInterval(()=>{EYE.rest.idle=0;f6Due=()=>false},300);1")};
const outd=async()=>{for(let i=0;i<30;i++){const r=await ev("IN.on?(IN.lock=0,inStart(null,'you',null,'out',{fade:false}),0):1");if(r==='1')return;await W(400)}log('still in',await ev('IN.pid'))};
const where=async(x,z,y)=>{await outd();await K.put(x,z,y);await W(700)};
const J=()=>ev(`JSON.stringify([+YOU.x.toFixed(1),+YOU.z.toFixed(1),SNW.cur&&+SNW.cur.r.toFixed(2),+SNW.d.toFixed(1),SNW.err,SNW.men.map(m=>[m.b.map(v=>+v.toFixed(2)),m.d]),SNW.mo&&SNW.mo.ph,!!SNW.ed,CAM.cur&&CAM.cur.owner,FL.err,EYE.err])`);
K.tag='s1';await opn(14.2,'2027-01-09',{you:{x:55.4,z:62.2,yaw:0}});K.files=[];await K.put(55.4,62.0,3.14);await W(2500);log(await J(),await ev('WEATHER.kind'));await K.shot();

for(const [x,z] of [[55.6,66],[56,72],[57,78],[62,80]]){log(await K.walk(x,z,1.0,14));await K.shot()}log(await J());await K.up();await W(900);await K.shot('let');
// two steps away, stand still
log(await K.walk(65,76,.8,8));await W(1700);await K.shot('tag');await K.ui();log(await J());
log(K.errs.slice(0,3));K.sheet(4,300);
