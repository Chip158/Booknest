// Dec 31 by touch: he takes the hand, folds a boat, answers questions; from 23:59:14 a picture every 2 s
K.go=async(date,hour,o={})=>{K.tag=o.tag||'q';K.n=0;K.files=[];K.sn=0;K.dn=0;await K.open(Object.assign({dir:DD,date,hour,save:K.s14(),dsf:1.5},o));await K.adv(2);await K.drag(90,300,300,420,.6);await K.start();for(let i=0;i<30&&!(await K.ev('__LMP.arr>1&&!BOOT.el?1:0')==='1');i++){await K.adv(3);if(i%2)await K.shot('open')}};
const clk=async()=>(await K.st()).clk;
for(const [TAG,DATE,HOUR,MIN,O] of L){if(O.from)O.ls=K.lsOf(O.from);if(O.from)O.save=K.fs.readFileSync(K.D+'/'+O.from+'.json','utf8');await K.go(DATE,HOUR,Object.assign({tag:TAG,dsf:1.5},O));log('=====',TAG,DATE,HOUR,O.save===null?'NEW':'old');await K.shot('a');let inv=0,card=0,ans=0,boat=0,last=K.t,seen={z:0};const T0=K.t;let k=0;
 const st=async()=>log(await clk(),await K.ev('JSON.stringify([G.act&&[G.act.fx,G.act.flw,G.act.hx,G.act.doing],G.mode,+hhD().toFixed(1),CAM.cur&&CAM.cur.owner,WEATHER.kind,FLW.err,YR.err,FL.err||0])'));
 while(K.t-T0<MIN*60){const c=await clk(),fine=(c>='23:59:14'&&c<='23:59:59')||(c>='00:00:00'&&c<'00:02:10');await K.adv(fine?2:1);k++;if(fine||K.t-last>=(O.every||8)){last=K.t;await K.shot(c.replace(/:/g,''))}
  if(k%40===0)await st();if(K.files.length>=40)K.sheet(10,200);
  const q=JSON.parse(await K.ev('JSON.stringify([!!HH.inv,F6.on,!!__LMP.bo,HH.on,!!(V21P.ask&&V21P.ask.el.classList.contains("on")&&!V21P.ask.el.classList.contains("sm"))])'));
  if(q[2]){await K.adv(2);await K.tap('Light',2);continue}if(O.water&&!seen.w&&Array.isArray(await K.find('Go down to the water'))&&++seen.z>4){seen.w=1;await K.shot('water');await K.tap('Go down to the water',1);await K.adv(1.5);await K.shot('water2')}
  if(q[0]&&!inv){inv=1;await K.adv(3);await K.shot('inv');if(!O.nohand)await K.tap('Take his hand',2)}if(!q[0])inv=0;
  if(q[1]&&!card){card=1;await K.adv(1);await K.shot('card');await K.adv(4);await K.tapAt(200,120)}if(!q[1])card=0;
  if(q[4]&&!seen.c){seen.c=1;await K.shot('ask')}
  if(!O.still&&!fine){const b=await K.p.evaluate(()=>{for(const b of document.querySelectorAll('button')){const r=b.getBoundingClientRect(),c=getComputedStyle(b);if(r.width<40||r.height<24||r.top>800||c.visibility==='hidden'||c.display==='none')continue;const s=b.parentElement&&b.parentElement.className+' '+b.parentElement.id+' '+b.className+' '+b.id;if(/ans|qa|wn|chip|two|yn|bqa|reply|ny/i.test(s)&&/[a-z]{2}/i.test(b.textContent)&&!b.closest('.hudS,#flSat,#dock')&&!/Keep this/.test(b.textContent)&&b.textContent.trim().length<30&&!/v22tag|near|uiGo|stick/.test(s)){let op=1,e=b;while(e&&e!==document.body){op*=+getComputedStyle(e).opacity;e=e.parentElement}if(op>.6)return[r.left+r.width/2,r.top+r.height/2,b.textContent,s.slice(0,60)]}}return 0});
   if(b&&K.t-ans>4){ans=K.t;await K.adv(1.5);await K.shot('q');log(c,'answers',b[2],b[3]);await K.tapAt(b[0],b[1]);await K.adv(2);await K.shot('q2')}}
  if(O.boat&&!boat&&K.t-T0>O.boat){const f=await K.find('Fold a paper boat');if(Array.isArray(f)){boat=1;log(c,'folds');await K.tapAt(f[0],f[1]);for(let i=0;i<6;i++){await K.adv(2);await K.shot('boat')}await K.ui()}}
 }
 await st();await K.asks();K.sheet(10,200);if(O.to)await K.dump(O.to);await K.close()}
