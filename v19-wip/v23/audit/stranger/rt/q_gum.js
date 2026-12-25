// goes on in the same game: to the gum wall where Mocha stood, gum with him in front, then the cabin
K.tag='gum';K.keep=1;K.jump=async(x,z,h)=>{await ev(`YOU.x=${x};YOU.z=${z};${h!=null?`camS.yaw=CTL.h=${h};`:''}1`)};
log(await ev(`(()=>{if(HH.on)hhDrop('far');G.x=-42;G.z=-24.4;return 1})()`));await K.jump(-41.9,-23.1,0);await K.W(1500);await ev(`G.x=-42;G.z=-24.4;1`);await K.shot();
await ev(`GUM.open();1`);await K.W(3500);await K.shot('gum');log(await ev(`JSON.stringify([GUM.U.w,GUM.U.s,G.x,G.z,GUM.view])`));
await K.tapAt(195,330);await K.W(900);await K.shot();await ev(`G.x=-42;G.z=-24.4;1`);await K.W(3500);await K.shot('two');log(await ev(`JSON.stringify(S.you.gum)`));await K.ui();
await ev(`GUM.close();1`);await K.jump(40,64.4,3.14);await K.W(1200);let ok=false;for(let i=0;i<5&&!ok;i++){ok=await K.tap('Go in',2);if(!ok)await K.drag(300,450,190,450,300)}
await K.W(5000);await K.shot('cabin');await K.W(3500);await K.shot();await K.tap('Decorate',5);await K.W(3000);await K.shot('deco');await K.ui();log(await ev(`JSON.stringify([S.you.store,S.you.bx1])`));await K.said();K.sheet(7);
