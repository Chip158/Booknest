K.tag='pl';K.keep=0;
await K.open({dir:'/dev/shm/rooms/j3/test',date:'2026-12-28',hour:17.5,save:K.load(K.S14),prof:'r1',fresh:1,wait:4000,dsf:1.5});
await ev("try{__LMP.arr=3;for(const e of CAM.S.slice())CAM.pop(e.owner);document.body.classList.remove('krcine')}catch(e){};try{KR.metNow&&KR.metNow()}catch(e){}try{drS().y=2026}catch(e){};F6.on&&f6Close();F6.pend=0;f6Due=()=>false;setCamMode('walk');(()=>{const d=inDoorOf('home');YOU.x=d.wx+d.nx*4;YOU.z=d.wz+d.nz*4;__mocha.you(YOU.x,YOU.z);YOU.yaw=Math.atan2(-d.nx,-d.nz);CTL.h=ctlN(YOU.yaw+Math.PI);camS.yaw=CTL.h;FL.snap=1})();1");await W(2500);await K.shot('street');
// with the thumb through the door
await K.go(0,1,.1,1);let i=0;while(i++<40&&(await ev('IN.on?1:0'))!=='1')await K.go(0,1,.6,1);await K.shot('door');await K.go(0,1,.8,0);await K.look();await K.shot('in0');await W(1500);await K.shot('in1');log(await ev("JSON.stringify([document.body.className,RDX.wk,RDX.err,RLT.err,FL.err||0,camS.yaw])"));
await K.go(-.5,1,2.0);await K.shot('walk');await K.go(-.4,1,2.0);await K.shot('window');log(await ev("(()=>{inLocal(byId.home,YOU.x,YOU.z,INL);return JSON.stringify([INL.x,INL.z,document.body.className])})()"));await W(3500);await K.shot('window2');await K.ui();
await K.go(.3,-1,4.5);await K.shot('back');await K.said();
