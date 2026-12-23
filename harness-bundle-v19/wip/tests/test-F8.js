// F8: 400 pages in, 400 readable; reload keeps them; month tabs/older/search/star; private mode falls back quietly; restore round-trips byte for byte
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const dir=process.argv[2]||'/tmp/v19/trackP';
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{let o=await open({dir,hour:15});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.f8,null,{timeout:120000});await p.waitForTimeout(4000);
  const n0=await p.evaluate(()=>__mocha.f8.all());
  await p.evaluate(()=>{const now=Date.now();for(let i=0;i<400;i++)__mocha.f8.add('Day','Test page number '+i+' about the ferry and a cup of cocoa.','waterfront',now-(400-i)*7*36e5)});
  await p.evaluate(()=>__mocha.f8.flush());await p.waitForTimeout(1500);
  await p.evaluate(()=>__mocha.f8.load());let r=await p.evaluate(()=>({all:__mocha.f8.all(),live:__mocha.S.diary.length,q:__mocha.f8.q(),st:__mocha.f8.st()}));console.log(JSON.stringify(r));
  ok(r.all>=n0+400,'400 pages in, '+(r.all-n0)+' readable before reload');ok(r.live<=160,'live diary still capped ('+r.live+')');ok(r.q===0,'queue drained after flush');ok(r.st.st==='idb','IndexedDB in use');
  await p.evaluate(()=>{const d=__mocha.S.diary;});await p.reload({waitUntil:'load'});await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.f8,null,{timeout:120000});await p.waitForTimeout(3000);
  const L=await p.evaluate(()=>__mocha.f8.load());r=await p.evaluate(()=>__mocha.f8.all());const pg=await p.evaluate(()=>__mocha.f8.pages().filter(e=>/^Test page number \d+ /.test(e.text)).length);
  ok(pg===400,'after reload all 400 test pages readable ('+pg+'), archive months '+L.months.length);
  // UI
  await p.evaluate(()=>{document.querySelectorAll('#b29dsp,#b29card').forEach(e=>e.classList.add('hidden'));__mocha.openTab('diary')});await p.waitForTimeout(800);
  let u=await p.evaluate(()=>({chips:document.querySelectorAll('#f8mo button').length,entries:document.querySelectorAll('#f8list .entry').length,more:!!document.querySelector('.f8more')}));console.log(JSON.stringify(u));
  ok(u.chips>=5&&u.entries===30&&u.more,'month tabs + first 30 pages + older button');
  await p.evaluate(()=>document.querySelector('.f8more').click());u=await p.evaluate(()=>document.querySelectorAll('#f8list .entry').length);ok(u===60,'older pages loads 30 more ('+u+')');
  await p.fill('#f8q','number 123 ');await p.waitForTimeout(600);u=await p.evaluate(()=>({n:document.querySelectorAll('#f8list .entry').length,m:document.querySelectorAll('#f8list mark').length,t:(document.querySelector('.f8nt')||{}).textContent}));console.log(JSON.stringify(u));ok(u.n===1&&u.m>=1,'search finds the one page');
  await p.fill('#f8q','');await p.waitForTimeout(500);
  await p.evaluate(()=>{const b=[...document.querySelectorAll('#f8mo button')][3];b.click()});u=await p.evaluate(()=>({on:document.querySelector('#f8mo button.on').textContent,n:document.querySelectorAll('#f8list .entry').length}));console.log(JSON.stringify(u));ok(u.n>0,'a month tab shows its pages');
  await p.evaluate(()=>document.querySelector('#f8list .f8st').click());u=await p.evaluate(()=>__mocha.f8.starred());ok(u===1,'star keeps a page in the save');
  const sz=await p.evaluate(()=>JSON.stringify(__mocha.S.f8s).length);ok(sz<700,'one star costs '+sz+' bytes');
  await p.evaluate(()=>{for(let i=0;i<70;i++)__mocha.f8.star(i+5)});u=await p.evaluate(()=>__mocha.f8.starred());ok(u===60,'stars cap at 60 ('+u+')');
  await p.screenshot({path:'/tmp/v19/trackP-f8-diary.png'});
  // snapshots + restore
  await p.evaluate(()=>{__mocha.S.coins=4242});const sn=await p.evaluate(()=>__mocha.f8.snap('2026-12-19'));const raw=await p.evaluate(()=>__mocha.f8.snapRaw('2026-12-19'));ok(sn&&raw&&raw.length===sn.n,'snapshot kept ('+(sn&&sn.n)+' bytes)');
  await p.evaluate(()=>{__mocha.S.coins=7});const dry=await p.evaluate(()=>__mocha.f8.restore('2026-12-19',{dry:1}));ok(dry.ok&&dry.raw===raw,'stored copy reads back byte for byte');
  await p.evaluate(()=>{__mocha.openTab('settings')});await p.waitForTimeout(1500);u=await p.evaluate(()=>document.querySelectorAll('.f8day').length);ok(u>=1,'restore rows in settings ('+u+')');
  await p.screenshot({path:'/tmp/v19/trackP-f8-set.png'});
  await p.evaluate(()=>{const b=[...document.querySelectorAll('.f8day')].find(b=>b.dataset.d==='2026-12-19');b.click()});u=await p.evaluate(()=>[...document.querySelectorAll('.f8day')].find(b=>b.dataset.d==='2026-12-19').textContent);ok(/tap again/.test(u),'first tap asks again: '+u);
  const lsBefore=await p.evaluate(()=>localStorage.getItem(__mocha.f8.key()));
  const nav=p.waitForNavigation({timeout:60000}).catch(()=>null);await p.evaluate(()=>{const b=[...document.querySelectorAll('.f8day')].find(b=>b.dataset.d==='2026-12-19');b.click()});await nav;
  await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.f8,null,{timeout:120000});await p.waitForTimeout(3000);
  u=await p.evaluate(()=>({st:__mocha.f8.st(),coins:__mocha.S.coins}));console.log(JSON.stringify(u));ok(u.st.rsBoot&&u.st.rsBoot.ok,'the restored save loaded byte for byte (hash at boot)');ok(u.coins>=4242,'restored day is back (coins '+u.coins+')');
  const sl=await p.evaluate(()=>__mocha.f8.snaps());ok(sl.some(s=>s.d==='undo'),'today was copied first (undo slot)');
  const undo=await p.evaluate(()=>__mocha.f8.snapRaw('undo'));ok(undo===lsBefore||JSON.parse(undo).coins===7,'undo copy = the save before going back');
  ok(o.errs.length===0,'no page errors '+JSON.stringify(o.errs.slice(0,3)));await o.close();
  // private mode: IndexedDB blocked
  o=await open({dir,hour:15,q:'?f8noidb'});await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.f8,null,{timeout:120000});await o.p.waitForTimeout(3000);
  await o.p.evaluate(()=>{const now=Date.now();for(let i=0;i<300;i++)__mocha.f8.add('Day','Private page '+i+' with rain on the window.','home',now-(300-i)*7*36e5)});await o.p.evaluate(()=>__mocha.f8.flush());
  r=await o.p.evaluate(()=>({st:__mocha.f8.st(),all:__mocha.f8.all(),snap:null}));await o.p.evaluate(()=>__mocha.f8.load());r.all=await o.p.evaluate(()=>__mocha.f8.all());r.snap=await o.p.evaluate(()=>__mocha.f8.snap());console.log(JSON.stringify(r));
  ok(r.st.st==='ls'&&r.all>=300,'blocked IndexedDB falls back quietly (best pages kept: '+r.all+')');
  await o.p.evaluate(()=>{document.querySelectorAll('#b29dsp,#b29card').forEach(e=>e.classList.add('hidden'));__mocha.openTab('diary')});await o.p.waitForTimeout(600);
  ok(o.errs.length===0,'no page errors in private mode '+JSON.stringify(o.errs.slice(0,3)));await o.close();
})().catch(e=>{console.error(e);process.exit(1)});
