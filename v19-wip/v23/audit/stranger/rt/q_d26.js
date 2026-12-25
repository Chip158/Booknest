const T={tag:'d26',o:{date:'2026-12-26',hour:18.6},w:[[36,57,1.57],[4,3.6,1.57],[-38,3.6,-1.57],[-30,42,.2],[-57,-2,1.57],[100,22,1.2]]};
// a stroll in the shipped town: opens, waits, walks, looks at what is offered
K.tag=T.tag;K.keep=1;await K.open(Object.assign({dir:'v23',prof:'s'+T.tag,fresh:1},T.o,{save:K.load(K.S14)}));await K.until(`BOOT.shown?1:0`,40);
K.jump=async(x,z,h)=>{await ev(`YOU.x=${x};YOU.z=${z};${h!=null?`camS.yaw=CTL.h=${h};`:''}1`)};
for(let i=0;i<4;i++){await K.shot();await K.W(5000)}await K.ui();await K.look();if(await K.find('walk around')){await K.tap('walk around',4)}await K.W(3500);await K.shot();
for(const [x,z,h,d] of T.w){const c=await K.find('Later');if(Array.isArray(c)){log('CARD in the way');await K.tap('Later',1)}await K.jump(x,z,h);await K.W(3500);await K.shot();await K.go(0,1,d||6);await K.shot();const u=await K.ui()}
await K.look();await K.said();K.sheet(8);
