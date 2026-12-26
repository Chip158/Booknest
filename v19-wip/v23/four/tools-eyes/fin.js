const D0=DD;
for(const [T,DATE,H,O] of W){K.tag=T;K.n=0;K.files=[];K.sn=0;K.dn=0;K.did={};K.si=O.si||0;K.cnt=[];log('=====',T,DATE,H);await K.open({dir:D0,date:DATE,hour:H,save:O.save===null?null:O.from?K.fs.readFileSync(K.D+'/'+O.from+'.json','utf8'):K.s14(),dsf:1.5});await K.adv(2);await K.drag(90,300,300,420,.6);await K.start();await K.until('__LMP.arr>1&&!BOOT.el?1:0',90);
let inv=0,got=0,hand=0;for(let i=0;i<O.wait&&!got;i++){await K.adv(1);const q=JSON.parse(await K.ev('JSON.stringify([!!HH.inv,!!__LMP.bo,F6.on,HH.on,IN.on&&IN.pid])'));if(q[1]&&!O.nolamp){await K.adv(1);await K.tap('Light',2);continue}if(q[0]&&!inv){inv=1;await K.adv(2);await K.shot('inv');if(await K.tap('Take his hand',2)&&hand++<(O.hands||1))await K.film(O.hf||16,1)}if(!q[0])inv=0;if(q[2]){await K.tapAt(200,300)}
 if(O.room&&q[4]){await K.adv(3);await K.film(9,3);got=1;break}
 if(!q[3])for(const t of O.tags||[]){const r=await K.find(t);if(Array.isArray(r)){await K.adv(1);await K.shot('at');const s=await K.find(t);if(Array.isArray(s)){await K.tapAt(s[0],s[1]);got=1;log('taps',t,'at',i)}break}}}
if(got&&O.film)await K.film(O.film,O.ev||3);if(O.roll){for(let i=0;i<10;i++)await K.stick(Math.sin(i*.6),Math.cos(i*.6),1);await K.shot('roll');await K.up();await K.film(8,2);await K.stick(0,-1,1.2);await K.up();await K.film(4,2)}
if(O.go)for(const [x,z,s] of O.go){await K.walk(x,z,{max:90});await K.adv(s||2);await K.shot('go')}
if(O.js)await new (Object.getPrototypeOf(async function(){}).constructor)('K','with(K){'+O.js+'}')(K);
await K.look();await K.asks();log(await K.ev('JSON.stringify([FL.err||0,FLW.err,FLW.wish&&FLW.wish.id])'));K.sheet(10,240);await K.close()}
