K.tag='zz';K.files=[];await K.open({dir:'h',date:'2027-01-09',hour:15.3,save:K.load(K.S14),prof:'zz',fresh:1,wait:100,dsf:1});
const S_=()=>ev(`JSON.stringify([+T.toFixed(1),+YOU.x.toFixed(1),+YOU.z.toFixed(1),camera.position.toArray().map(v=>+v.toFixed(1)),CAM.cur&&CAM.cur.owner,window.__LMP&&__LMP.arr,SNW.cur&&+SNW.cur.r.toFixed(2),SNW.L.length,SNW.err,FL.err])`);
for(let i=0;i<14;i++){await W(2500);const r=await S_();log(i,r);if(i%3===2)await K.shot();if(+JSON.parse(r)[0]>9)break}
await K.tapAt(200,300);await W(400);log('touch 1',await S_());await K.shot();
log('walk',await path_([[43,58],[50,63.5]],1.2,60),await S_());await K.shot();
log('to the ball and on',await roll_([[55.1,67.4],[55.4,72],[57,77]],1.0,60,3),await S_());await K.shot();
K.sheet(6,240);
