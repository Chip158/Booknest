const outd=async()=>{for(let i=0;i<30;i++){const r=await ev("IN.on?(IN.lock=0,inStart(null,'you',null,'out',{fade:false}),0):1");if(r==='1')return;await W(400)}log('still in',await ev('IN.pid'))};
const where=async(x,z,y)=>{await outd();await K.put(x,z,y);await W(700)};
K.files=[];await ev("try{for(const b of document.querySelectorAll('button'))if(/Later/.test(b.textContent))b.click()}catch(e){};KR.busy&&0;1");
await where(92,43,0);await W(1500);await K.tap('Roll a snowball',4);await W(500);await K.shot();
await K.go(1,.2,1.8,1);await K.shot();await K.go(1,.1,2.5,1);await K.shot();log(await ev(`JSON.stringify([YOU.x,YOU.z,SNW.cur&&SNW.cur.r,SNW.d,SNW.err,ps=0])`));
await K.go(.2,-1,2.5,1);await K.shot();await K.go(-1,-.1,3,1);await K.shot();log(await ev(`JSON.stringify([YOU.x,YOU.z,SNW.cur&&SNW.cur.r,SNW.d,SNW.err])`));await K.up();await K.shot();
await K.go(0,1,2.5,1);await K.shot();await K.go(0,-1,1.6,1);await K.up();await W(1500);await K.shot();log(await ev(`JSON.stringify([YOU.x,YOU.z,SNW.cur&&SNW.cur.r,SNW.d,SNW.err,SNW.L.map(b=>[b.x,b.z,b.r])])`));
await K.tap('Roll a snowball',4);await W(400);await K.shot();
log(K.errs.slice(0,3));K.sheet(5,300);
