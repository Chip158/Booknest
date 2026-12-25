// with the thumb through the door
await K.go(0,1,.1,1);let i=0;while(i++<40&&(await ev('IN.on?1:0'))!=='1')await K.go(0,1,.6,1);await K.shot('door');await K.go(0,1,.8,0);await K.look();await K.shot('in0');await W(1500);await K.shot('in1');log(await ev("JSON.stringify([document.body.className,RDX.wk,RDX.err,RLT.err,FL.err||0,camS.yaw])"));
await K.go(-.5,1,2.0);await K.shot('walk');await K.go(-.4,1,2.0);await K.shot('window');log(await ev("(()=>{inLocal(byId.home,YOU.x,YOU.z,INL);return JSON.stringify([INL.x,INL.z,document.body.className])})()"));await W(3500);await K.shot('window2');await K.ui();
await K.go(.3,-1,4.5);await K.shot('back');await K.said();
