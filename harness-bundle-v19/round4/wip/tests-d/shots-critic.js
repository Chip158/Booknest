// node shots-critic.js <srcdir> <outprefix> : the critic's in-game pictures at 390x844 (drawing on): the two new winter outings, a story beat as it happens, the why card
const {mksim,open}=require('./simlib');const fs=require('fs');
(async()=>{const [src,pre]=process.argv.slice(2);const sim=mksim(src,'/tmp/r4/d/runs/shot-page-critic');
  const o=await open({dir:sim,t0:new Date('2026-12-15T11:20:00-08:00').getTime(),save:fs.readFileSync('/tmp/r4/saves/save60.json','utf8'),w:390,h:844});const p=o.p;await p.waitForTimeout(15000);
  const ev=js=>p.evaluate(j=>{try{return __ev(j)}catch(e){return 'ERR '+e.message}},js);
  await ev(`try{if(__mocha.r16){__mocha.r16.done();S.r16=1}}catch(e){};try{f6Close()}catch(e){};document.querySelectorAll('#f6card,#b29card').forEach(e=>e.classList.add('hidden'));1`);
  const go=(k)=>ev(`(()=>{const c=${k};const w=spotWorld(c.p,c.s);G.x=w.x+.4;G.z=w.z+.4;G.vx=G.vz=0;G.act=c;G.mode='travel';G.target={x:w.x,z:w.z};G.route=null;arrive();try{statusText&&hud()}catch(e){}return c.doing+' @ '+c.p+' '+w.x.toFixed(1)+','+w.z.toFixed(1)+' stay '+(WS.st&&WS.st.k)+' '+Math.round(WS.st&&WS.st.L)})()`);
  // 1. sledding on Lookout Hill, the morning after snow
  console.log('wx',await ev(`__mocha.weather('snow');WEATHER.kind`));await p.waitForTimeout(3000);
  console.log('sled',await go(`Object.assign({hw:.6},WSWIN[0])`));await p.waitForTimeout(6000);await p.screenshot({path:pre+'-winter-sled.png'});
  // 2. warming his hands at the market brazier (market open, December)
  console.log('wx',await ev(`__mocha.weather('cloudy');WEATHER.kind`));
  console.log('brazier',await go(`Object.assign({hw:.4},WSWIN[1])`));await p.waitForTimeout(6000);await p.screenshot({path:pre+'-winter-brazier.png'});
  // 3. a story beat as it happens: the soup reaches Juniper at the café
  console.log('beat',await ev(`(()=>{S.arc={id:'soup',i:1,t:Date.now()-6e4,d:0,v:Date.now()-864e5};const c=wsArcCands(Date.now())[0];if(!c)return 'no cand';window.__c=c;return 'ok'})()`));
  console.log('beat go',await go(`window.__c`));await p.waitForTimeout(3500);await p.screenshot({path:pre+'-beat.png'});
  console.log('beat done',await ev(`(()=>{finishAct();return (S.diary.find(e=>e.tag==='Food'||e.tag==='Cooking')||S.diary[0]).text+' / arc '+JSON.stringify(S.arc)})()`));
  // 4. the why card while the story is open
  console.log('why',await ev(`(()=>{whyCard('mood');const el=$('#b29card');el.classList.remove('hidden');return el.innerText.slice(0,400)})()`));
  await p.waitForTimeout(900);await p.screenshot({path:pre+'-why.png'});
  console.log('errs',o.errs.slice(0,4));await o.close();process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
