await K.close();K.tag='v';K.keep=1;
const sv=K.load(K.S14);sv.lmp=[30,20270110];
await K.open({dir:'s1',prof:'v',fresh:1,dsf:1,date:'2027-01-10',hour:18.5,save:sv});await K.until(`BOOT.shown?1:0`,40);
await ev(`KR.busy=()=>true;window.__v=(x,y,z,d,p,yw)=>{CAM.push('lmpv',{prio:80,target:null,tx:x,ty:y,tz:z,dist:d,pitch:p,yaw:yw,lock:true,ease:60,range:[2,200]});camS.tx=x;camS.ty=y;camS.tz=z;camS.dist=d;camS.pitch=p;camS.yaw=yw};document.body.classList.add('krcine');setCamMode('walk');1`);await K.W(3000);
for(const v of V){await ev(`__v(${v.join()});1`);await K.W(1500);await K.shot();}
log(await ev(`JSON.stringify([skyMat.uniforms.sH.value,__LMP.far.m&&__LMP.far.m.visible,nightAmt,__LMP.err,camera.position])`));K.sheet(8);
