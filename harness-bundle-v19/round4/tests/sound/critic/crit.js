// node crit.js <dir> : critic checks of the same-sound guard (rhythms pass, piles drop, nearer replaces), townsfolk steps (LOW off, no voice stealing), hidden tab
const {open}=require('/tmp/r4/tools/lib.js');const fs=require('fs');const dir=process.argv[2];const SV=JSON.parse(fs.readFileSync('/tmp/r4/saves/save14.json','utf8'));
(async()=>{const o=await open({dir,hour:16.5,date:'2026-12-19',save:SV});const R={};const T=setTimeout(()=>{console.error('timeout');process.exit(2)},300000);try{
  await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await o.p.waitForTimeout(3000);await o.p.touchscreen.tap(30,600);await o.p.waitForTimeout(1200);
  const ev=s=>o.p.evaluate(x=>__ev(x),s),W=ms=>o.p.waitForTimeout(ms);
  const cnt=n=>ev(`AUD.st['p:${n}']||0`);
  R.on=await ev('audOn()');await ev(`window.__L=[];{const o0=audShot;audShot=function(n,o){const v=o0.apply(this,arguments);if(/^(tink|mail|knock|creak)$/.test(n))__L.push(n+' '+(performance.now()|0)+(v?' play':' drop'));return v}}`);
  // a. the decorate sweep: 4 tinks 160 ms apart (UI, no position)
  let a=await cnt('tink');await ev(`for(let i=0;i<4;i++)setTimeout(()=>{try{sfx('tink',{g:.25})}catch(e){}},150+i*160)`);await W(1500);R.sweepTinks=(await cnt('tink'))-a;
  // b. knock knock at one door, .3 s apart
  a=await cnt('knock');await ev(`audLis();audShot('knock',{x:AP.x+2,z:AP.z});setTimeout(()=>audShot('knock',{x:AP.x+2,z:AP.z}),300)`);await W(1200);R.knock2=(await cnt('knock'))-a;
  // c. two mails at the same moment from two code paths
  a=await cnt('mail');await ev(`audShot('mail');setTimeout(()=>audShot('mail'),60)`);await W(1500);R.mailSame=(await cnt('mail'))-a;
  // d. creak storm: 6 creaks at 6 different doors 150 ms apart, equal distance
  a=await cnt('creak');await ev(`audLis();for(let i=0;i<6;i++)setTimeout(()=>audShot('creak',{x:AP.x+3*Math.cos(i),z:AP.z+3*Math.sin(i),noOcc:1}),i*150)`);await W(2000);R.creakStorm=(await cnt('creak'))-a;
  // e. a far bell then a near one at once: the near one replaces
  a=await cnt('bell');await ev(`audLis();audShot('bell',{x:AP.x+9,z:AP.z,noOcc:1});setTimeout(()=>audShot('bell',{x:AP.x+1,z:AP.z,noOcc:1}),80)`);await W(1500);R.bellNear=(await cnt('bell'))-a;
  // f. townsfolk steps: fake walkers next to the listener, in walk view
  await o.p.evaluate(()=>document.querySelector('#modeBtn').click());await W(2500);R.mode=await ev('camS.mode');
  const fake=`(()=>{window.__real=TOWN.set;const F=[];for(let i=0;i<3;i++)F.push({n:{x:AP.x+1+i,z:AP.z,hide:false},c:{obj:{visible:true}}});TOWN.set=F;let k=0;window.__iv=setInterval(()=>{k++;for(let i=0;i<3;i++)F[i].n.z=AP.z+Math.sin(k*.05+i)*2;if(k>=60){clearInterval(window.__iv);TOWN.set=window.__real}},100);return 1})()`;
  a=await cnt('stepN');await ev(fake);await W(6500);R.feetMED=(await cnt('stepN'))-a;
  a=await cnt('stepN');await ev(`AUD.tierF='LOW'`);await ev(fake);await W(6500);R.feetLOW=(await cnt('stepN'))-a;await ev(`AUD.tierF=null`);await W(1500);
  // g. sfx voices full: townsfolk steps step aside
  a=await cnt('stepN');await ev(fake);await ev(`window.__fill=setInterval(()=>{for(const n of ['kettle','fridge','elevator'])if(!AUD.V.sfx.some(v=>v.n0===n)){const v=audShot(n,{g:.05});if(v)v.n0=n}},300)`);await W(6500);await ev('clearInterval(window.__fill)');R.feetFull=(await cnt('stepN'))-a;R.sfxV=await ev('AUD.V.sfx.length');
  // h. hidden tab
  await ev(`Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>'hidden'});document.dispatchEvent(new Event('visibilitychange'))`);await W(1500);
  R.hid=await ev(`({on:audOn(),st:AUD.c.state,timers:AUD.T.filter(r=>r.h).length,shot:!!audShot('gift'),bab:babble('mocha','hi',{force:1,x:AP.x,z:AP.z}).why})`);
  R.stk=await ev('AUD.st.stacked||0');R.log=await ev('__L.filter((x,i,a)=>!(i>0&&a[i-1].split(" ")[0]===x.split(" ")[0]&&+a[i-1].split(" ")[1]===+x.split(" ")[1]&&x.endsWith("drop")))');R.errs=o.errs.slice(0,8);console.log(JSON.stringify(R))}finally{clearTimeout(T);await o.close()}})().catch(e=>{console.error(e);process.exit(1)});
