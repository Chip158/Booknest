const D0='/tmp/claude-0/s/506499491324/scratchpad/v23/j5/test';
K.tag='caf';K.n=0;K.files=[];K.sn=0;K.dn=0;await K.open({dir:D0,date:'2027-01-01',hour:17.5,save:K.fs.readFileSync(K.D+'/v01.json','utf8'),dsf:1.5});await K.adv(2);await K.drag(90,300,300,420,.6);await K.start();await K.until('__LMP.arr>1&&!BOOT.el?1:0',90);
let inv=0;for(let i=0;i<110;i++){await K.adv(1);const q=JSON.parse(await K.ev('JSON.stringify([!!HH.inv,!!__LMP.bo,IN.on&&IN.pid])'));if(q[1]){await K.adv(2);await K.tap('Light',2);continue}if(q[0]&&!inv){inv=1;await K.adv(3);await K.tap('Take his hand',2)}if(!q[0])inv=0;if(q[2]){log('in',q[2]);break}}
await K.adv(8);await K.shot();const tags=async()=>log(JSON.stringify(JSON.parse(await K.ev('JSON.stringify([TAG.L.filter(t=>t.on).map(t=>[t.tx,!!t.full]),[+YOU.x.toFixed(1),+YOU.z.toFixed(1)],[+G.x.toFixed(1),+G.z.toFixed(1)],__FLW.who(),+camS.yaw.toFixed(2)])'))));
await tags();for(const [dx,dy,s] of [[-.5,.8,.6],[0,1,.6],[-.6,.6,.6],[.8,.3,.6],[.8,0,.6],[.5,1,.6],[0,-1,.8],[1,-.4,1],[1,0,1]]){await K.stick(dx,dy,s);await K.up();await K.adv(1.6);await tags();await K.shot()}
const r=await K.find('latte');log('play?',r);if(Array.isArray(r)){await K.tapAt(r[0],r[1]);await K.adv(3);await K.shot();await K.ui();await K.adv(8);await K.shot()}
await K.asks();K.sheet(12,230);await K.close();
