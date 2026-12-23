// F6: Today card: shows once on open (not for a brand-new save), tap outside closes, 14 days never the same three in the same order, every button lands where it says, quiet day = one line, no buttons
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const dir=process.argv[2]||'/tmp/v19/trackP';
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{const o=await open({dir,hour:15});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.f6,null,{timeout:120000});await p.waitForTimeout(6000);
  ok(!(await p.evaluate(()=>__mocha.f6.open())),'a brand-new save gets no Today card');
  await p.evaluate(()=>{const S=__mocha.S;S.born=Date.now()-3*864e5;S.lastSeen=Date.now()-5*36e5;if(S.presence)S.presence.l=Date.now()-5*36e5;S.f6={d:0,t:0,h:[]};delete S.r16;/* INT19: an existing save has no opening card waiting (F16) */localStorage.setItem(__mocha.f8.key(),JSON.stringify(S))});
  await p.reload({waitUntil:'load'});await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.f6,null,{timeout:120000});await p.waitForTimeout(9000);
  let r=await p.evaluate(()=>({open:__mocha.f6.open(),dsp:!document.querySelector('#b29dsp').classList.contains('hidden'),txt:(document.querySelector('#f6card')||{}).innerText}));console.log(JSON.stringify(r).slice(0,600));
  ok(r.open&&!r.dsp,'Today shows on opening (and the boot Dispatch waits behind it)');
  await p.screenshot({path:'/tmp/v19/trackP-f6.png'});
  await p.mouse.click(200,150);await p.waitForTimeout(400);ok(!(await p.evaluate(()=>__mocha.f6.open())),'a tap outside closes it');
  // the same day again: not shown
  ok(!(await p.evaluate(()=>__mocha.f6.due(0))),'not again the same day');ok(await p.evaluate(()=>__mocha.f6.due(5*36e5)),'again after 4 hours away');
  // things going on
  await p.evaluate(()=>{const S=__mocha.S;S.visYou&&(S.visYou.dn='came by! you were out. -M');S.you.coins=5000});
  const days=await p.evaluate(()=>{const out=[],t0=Date.now();__mocha.S.f6.h=[];for(let i=0;i<14;i++){const t=t0+i*864e5,d=new Date(t),dk=d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate();const L=__mocha.f6.show({day:dk,noAway:1});__mocha.f6.close();out.push(L.join('|'))}return out});
  console.log(days.join('\n'));const multi=days.filter(k=>k.split('|').length>=2);ok(new Set(days).size===days.length,'14 days, never the same three in the same order ('+new Set(days).size+' distinct)');ok(multi.length===14&&days.every(k=>k.split('|').length===3),'three things each day');
  // every button lands where it says
  const kinds=new Set();let bad=[];for(let d=0;d<6;d++){const L=await p.evaluate(dd=>{const t=Date.now()+dd*864e5,D=new Date(t);__mocha.f6.show({day:D.getFullYear()*1e4+(D.getMonth()+1)*100+D.getDate()+0,noAway:1});return __mocha.f6.compose({noAway:1}).L},d);
    await p.evaluate(()=>__mocha.f6.close());
    for(let i=0;i<L.length;i++){await p.evaluate(dd=>{const t=Date.now()+dd*864e5,D=new Date(t);__mocha.f6.show({day:D.getFullYear()*1e4+(D.getMonth()+1)*100+D.getDate(),noAway:1})},d);const to=await p.evaluate(j=>__mocha.f6.tap(j),i);await p.waitForTimeout(300);const g=await p.evaluate(()=>__mocha.f6.tg());
      const k=L[i].k.split(':')[0];kinds.add(k);let good=false;if(to.walk)good=g.on&&g.mode==='walk'&&Math.hypot(g.x-to.walk[0],g.z-to.walk[1])<6;else if(to.tab)good=g.tab===to.tab||g.tab==='you';if(!good)bad.push([L[i].k,JSON.stringify(to),JSON.stringify(g)]);
      await p.evaluate(()=>{try{__mocha.TABS&&document.querySelector('#panel').classList.add('hidden');document.body.classList.remove('panelOpen')}catch(e){}})}}
  await p.evaluate(()=>__mocha.f6.fakeWant());const bd=await p.evaluate(()=>{const B=__mocha.town.BIBLE;for(const id in B){if(B[id]&&B[id][2]&&/^\d\d-\d\d$/.test(B[id][2])){const [m,d]=B[id][2].split('-').map(Number);return{id,t:+new Date(2027,m-1,d,15,0)}}}return null});
  for(let [only,extra] of [['wish',{}],['cabin',{}],['bday',{t:bd&&bd.t}],['note',{}],['mail',{}]]){if(only==='mail'){await p.evaluate(()=>{const S=__mocha.S;S.visYou.dn=null;S.visYou.mb.push([Date.now(),'came by with a jar of plum jam! it is on your step. -M']);S.you.home.mb=1});only='note'}/* INT19 */await p.evaluate(()=>{document.querySelector('#panel').classList.add('hidden');document.body.classList.remove('panelOpen')});const L=await p.evaluate(o=>{__mocha.f6.show(Object.assign({noAway:1},o));return __mocha.f6.compose(Object.assign({noAway:1},o)).L},Object.assign({only},extra));
    if(!L.length){bad.push([only,'no candidate']);continue}const to=await p.evaluate(()=>__mocha.f6.tap(0));await p.waitForTimeout(400);const g=await p.evaluate(()=>__mocha.f6.tg());kinds.add(only);let good=false;if(to.walk)good=g.on&&g.mode==='walk'&&Math.hypot(g.x-to.walk[0],g.z-to.walk[1])<6;else if(to.tab)good=g.tab==='you'&&g.panel;else if(to.mail)good=await p.evaluate(()=>!!(__mocha.Q5&&__mocha.Q5.cur)&&!!document.querySelector('#q5w.on .q5t'));console.log(only,L[0].x,'->',L[0].b,good);if(!good)bad.push([only,JSON.stringify(to),JSON.stringify(g)])}
  ok(!bad.length,'every button lands where it says ('+[...kinds].join(',')+') '+JSON.stringify(bad.slice(0,3)));
  // nothing going on
  await p.evaluate(()=>{__mocha.f6.close();__mocha.f6.show({none:1,noAway:1})});r=await p.evaluate(()=>({b:document.querySelectorAll('#f6card .f6go,#f6card .f6dl').length,l:document.querySelectorAll('#f6card .f6l').length,t:document.querySelector('#f6card .f6l').textContent}));console.log(JSON.stringify(r));
  ok(r.b===0&&r.l===1,'a quiet day: one gentle line and no buttons');await p.screenshot({path:'/tmp/v19/trackP-f6-quiet.png'});
  ok(o.errs.length===0,'no page errors '+JSON.stringify(o.errs.slice(0,3)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
