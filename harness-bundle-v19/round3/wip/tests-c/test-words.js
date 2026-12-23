// Wording: the shop card says what a thing is for ("a floor for your cabin · Gothic Parlor set"), never sizes or price bands; the Gazette toast,
// the Today card and the ledger say "the Gazette came, with N coins inside". node test-words.js [index.html|before.html]
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');const file=process.argv[2]||'index.html';
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{const o=await open({dir:'/tmp/r3/c',hour:15,w:390,h:844,q:file==='index.html'?'':file,save:JSON.parse(fs.readFileSync('/tmp/r3/save14.json','utf8'))});const p=o.p;
  await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(9000);
  await p.evaluate(()=>{const M=__mocha;try{M.r16&&M.r16.done();M.S.r16=1}catch(e){}try{M.f6&&M.f6.close()}catch(e){}});
  const R=await p.evaluate(()=>{const M=__mocha,out=[];const by={};M.CAT.items.forEach(i=>{if(!by[i.cat]||i.sets.length>by[i.cat].sets.length)by[i.cat]=i});
    for(const c in by){const it=by[c];M.card(it.code);const m=document.querySelector('#ish .ishM');out.push([c,it.code,m?m.textContent.replace(/\u00a0/g,' '):null])}
    M.card('fpq');const m=document.querySelector('#ish .ishM');const t=m?m.textContent.replace(/\u00a0/g,' '):null;const pic=document.querySelector('#ish .ishH>.ishT');try{M.shClose()}catch(e){}return{out,fpq:t,pic:pic?pic.className:null}});
  R.out.forEach(x=>console.log('  ',x.join(' | ')));
  ok(R.fpq==='a floor for your cabin · Gothic Parlor set',`Herringbone Floor card reads "${R.fpq}"`);
  ok(R.out.every(x=>x[2]&&!/×|\d m\b|\d+-\d+|furniture ·|small decor|clothing ·/.test(x[2])),`no card in any of the ${R.out.length} categories shows a size or a price band`);
  ok(R.out.every(x=>/for your|something|a little|a seasonal|a record|seeds/.test(x[2])),`every category says what the thing is for`);
  // the Today card before collecting, then the toast, then the ledger
  await p.evaluate(()=>{__mocha.todayCard()});await p.waitForTimeout(600);const td=await p.evaluate(()=>{const el=document.querySelector('#todayCard');return el?el.textContent:''});
  const gzT=/the Gazette came, with \d+ coins inside/.test(td),gzOld=/Neighbor Dividend/.test(td);console.log('   today:',(td.match(/📰.{0,80}/)||[''])[0]);
  ok(gzT&&!gzOld,`the Today card says "the Gazette came, with N coins inside"`);
  await p.evaluate(()=>{const b=document.querySelector('#closePanel');if(b&&!document.querySelector('#panel').classList.contains('hidden'))b.click()});await p.waitForTimeout(500);
  const amt=await p.evaluate(()=>__mocha.collectGazette());let tt='';for(let i=0;i<120&&!/Gazette/.test(tt);i++){await p.waitForTimeout(250);tt=await p.evaluate(()=>{const e=document.querySelector('#toast');return e&&e.classList.contains('show')?e.textContent:''})}
  ok(tt===`📰 the Gazette came, with ${amt} coins inside`,`the toast reads "${tt}"`);
  const led=await p.evaluate(()=>{__mocha.openTab('you');const el=document.querySelector('#yLed');return el?el.textContent:''});
  ok(/the Gazette came 📰/.test(led)&&!/Neighbor Dividend/.test(led),`the ledger line reads "the Gazette came 📰" (${(led.match(/the Gazette[^+]*\+?\d*/)||[''])[0]})`);
  const any=await p.evaluate(()=>document.body.innerText.includes('Neighbor Dividend'));ok(!any,'"Neighbor Dividend" no longer shows anywhere on the page');
  ok(R.pic&&/fmbP/.test(R.pic),`the shop card picture is the new catalog picture (${R.pic})`);
  const errs=o.errs.filter(e=>!/favicon|manifest|Failed to load resource/.test(e));ok(errs.length===0,'no page errors ('+errs.length+(errs.length?': '+errs.slice(0,3).join(' | '):'')+')');await o.close()})().catch(e=>{console.error(e);process.exit(1)});
