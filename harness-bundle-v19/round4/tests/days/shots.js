// node shots.js <srcdir> <save.json> <outprefix> : in-game pictures (drawing on): Wendell's new line, a story beat as it happens, the why card with "still wondering", a news chat bubble
const {mksim,open}=require('./simlib');const fs=require('fs');
(async()=>{const [src,save,pre]=process.argv.slice(2);const sim=mksim(src,'/tmp/r4/d/runs/shot-page-'+require('path').basename(src));
  const o=await open({dir:sim,t0:new Date('2026-12-10T11:40:00-08:00').getTime(),save:fs.readFileSync(save,'utf8'),w:390,h:844});const p=o.p;await p.waitForTimeout(15000);
  const ev=js=>p.evaluate(j=>{try{return __ev(j)}catch(e){return 'ERR '+e.message}},js);
  await ev(`try{if(__mocha.r16){__mocha.r16.done();S.r16=1}}catch(e){};try{f6Close()}catch(e){};document.querySelectorAll('#f6card,#b29card').forEach(e=>e.classList.add('hidden'));1`);
  // 1. Wendell in his yard, Mocha walking past: an idle line goes through the season/weather pool
  console.log('w',await ev(`(()=>{W.path=[];W.busy=0;W.hang=null;W.inv=null;W.inside=false;W.visible=true;W.x=12.6;W.z=49.6;G.x=16;G.z=52;G.mode='idle';G.timer=30;G.act=null;WS.wt=0;WS.wn=0;wSay('ah, tea weather',6);return bubble2.textContent})()`));
  await p.waitForTimeout(2500);await p.screenshot({path:pre+'-wendell.png'});
  // 2. a story beat as it happens: Hank's shelf, first beat, Mocha arrives at Puget Pantry
  console.log('beat',await ev(`(()=>{S.arc={id:'shelf',i:0,t:Date.now()-6e4,d:0,v:0};const c=wsArcCands(Date.now())[0];if(!c)return 'no cand '+JSON.stringify(S.arc);const w=spotWorld(c.p,c.s);G.x=w.x;G.z=w.z;G.act=c;G.mode='travel';G.target={x:w.x,z:w.z};arrive();return c.doing+' | '+(WS.st&&WS.st.k)+' '+Math.round(WS.st&&WS.st.L)})()`));
  await p.waitForTimeout(2600);await p.screenshot({path:pre+'-beat.png'});
  console.log('beat done',await ev(`(()=>{finishAct();return (S.diary[0]||{}).text+' / arc '+JSON.stringify(S.arc)})()`));
  // 3. the why card while a story is open
  console.log('why',await ev(`(()=>{S.arc={id:'mitten',i:2,t:Date.now(),d:0,v:Date.now()};whyCard('mood');const el=$('#b29card');el.classList.remove('hidden');return el.innerText.slice(0,300)})()`));
  await p.waitForTimeout(800);await p.screenshot({path:pre+'-why.png'});
  await ev(`$('#b29card').classList.add('hidden');1`);
  // 4. a news chat between two pals, standing together in front of the camera (Juniper and Sol)
  console.log('chat',await ev(`(()=>{S.town.news.push([Date.now()-36e5,'econ','Salmon Street Market is running a sale: catch of the day 20% off','market',Math.pow(2,nBit('juniper'))]);S.ws.cu=[];let r=null;for(let i=0;i<20&&!(r&&r.news);i++){TOWN.chat=null;TOWN.cool={};r=tChatStart('juniper','sol',true)}return r?JSON.stringify(r.lines)+' news '+r.news:'none'})()`));
  for(let i=0;i<3;i++){await p.waitForTimeout(3600);await p.screenshot({path:pre+'-chat'+i+'.png'})}
  console.log('errs',o.errs.slice(0,4));await o.close();process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
