// Hints: every unknown thing (150 catalog things, 46 Field Notes entries) has one short plain hint, never its name; the catalog hints are TRUE:
// over a whole year of shelves (stockFor, the game's own daily stock), every shop a hint names really carries the thing, only in the months it names.
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{const o=await open({dir:'/tmp/r3/c',hour:15,w:390,h:844,save:JSON.parse(fs.readFileSync('/tmp/r3/save14.json','utf8'))});const p=o.p;
  await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(8000);
  const mk0=await p.evaluate(()=>__mocha.fmb.memKeys());const sms=await p.evaluate(()=>__mocha.fmb.scanNow());const mk1=await p.evaluate(()=>__mocha.fmb.memKeys());
  ok(mk1<=mk0+17,`the year scan leaves the shop stock cache as it was (${mk0} -> ${mk1} keys; scan ${sms.toFixed(0)} ms of work in 3 ms slices)`);
  const r=await p.evaluate(()=>{const M=__mocha,out=[];const days=M.fmb.days();
    const allP=['thrift','evergreen','nursery','lantern','market','threads','records','bookstore','grocery','bakery','cafe','studio','arcade','phones','bikes','petstore','library'];const hit={};
    for(const pid of allP)for(const k of days){let L=[];try{L=M.stockFor(pid,k)}catch(e){}for(const e of L){const h=hit[e.code]||(hit[e.code]={});(h[pid]||(h[pid]=new Set())).add(Math.floor(k/100)%100)}}
    for(const it of M.CAT.items){const h=M.fmb.hint(it.code),w=h.where,got=hit[it.code]||{};const named=w.L.concat(w.lib?['library']:[]),real=Object.keys(got);
      const missing=named.filter(p=>!got[p]),extra=real.filter(p=>!named.includes(p)),mo=new Set(w.L.flatMap(p=>got[p]?[...got[p]]:[]));const badMo=w.mo.length?[...mo].filter(m=>!w.mo.includes(m)):[];
      out.push({code:it.code,name:it.name,short:h.short,long:h.long,named,missing,extra,badMo,mo:[...mo].sort((a,b)=>a-b),wmo:w.mo,lib:w.lib})}return out});
  const nameIn=x=>x.short.toLowerCase().includes(x.name.toLowerCase())||x.long.toLowerCase().includes(x.name.toLowerCase());
  ok(r.length===150&&r.every(x=>x.short&&x.long),`all ${r.length} catalog things have a short hint and a sentence`);
  ok(r.every(x=>x.short.length<=30),`short hints fit two lines (longest ${Math.max(...r.map(x=>x.short.length))} chars: "${r.slice().sort((a,b)=>b.short.length-a.short.length)[0].short}")`);
  ok(!r.some(nameIn),`no hint names its thing (${r.filter(nameIn).map(x=>x.code).join(',')||'none'})`);
  const miss=r.filter(x=>x.missing.length);ok(!miss.length,`every shop a hint names really shelves the thing within a year (${miss.length} wrong: ${miss.slice(0,5).map(x=>x.code+'@'+x.missing).join(' ')||'none'})`);
  const bm=r.filter(x=>x.badMo.length);ok(!bm.length,`the months a hint names are the only months it is shelved (${bm.length} wrong: ${bm.slice(0,5).map(x=>x.code+':'+x.badMo).join(' ')||'none'})`);
  const ex=r.filter(x=>x.extra.length);ok(!ex.length,`no shop that shelves a thing is left out of its hint (${ex.length}: ${ex.slice(0,8).map(x=>x.code+'+'+x.extra).join(' ')})`);
  const none=r.filter(x=>!x.named.length);ok(!r.some(x=>x.short==='…'),'no hint still waiting for the scan');console.log('  no shop:',none.map(x=>x.code+' "'+x.short+'"').join('; '));
  ok(none.every(x=>!x.extra.length),`things whose hint names no shop are really never shelved (${none.filter(x=>x.mo.length).map(x=>x.code).join(',')||'ok'})`);
  console.log('  samples:');for(const c of ['ch1','fpq','pmk','bel','lsv','rck'])for(const x of r)if(x.code===c)console.log('   ',c,'|',x.short,'|',x.long);
  // Field Notes
  const F=await p.evaluate(()=>__mocha.fmb.fnHints());ok(F.length===46&&F.every(x=>x[2]),`all ${F.length} Field Notes entries have a hint`);
  ok(!F.some(x=>x[2].toLowerCase().includes(x[1].toLowerCase().replace(/ \(.*/,''))),`no Field Notes hint names its entry`);
  await p.evaluate(()=>{__mocha.fnOpen()});await p.waitForTimeout(600);const fo=await p.evaluate(()=>{const c=document.querySelector('.b35card.b35book');const L=[...c.querySelectorAll('.b35grid>.b35st')];return{n:L.length,no:L.filter(x=>x.classList.contains('fmbNo')).length,img:L.filter(x=>x.classList.contains('fmbNo')&&x.querySelector('img')&&x.querySelector('img').naturalWidth===96).length,q:L.filter(x=>/^\?$/.test(x.textContent.trim())).length,txt:L.slice(0,3).map(x=>x.textContent)}});
  ok(fo.no===46&&fo.img===46&&fo.q===0,`the sticker book on a fresh save: ${fo.no} soft silhouettes with hints, ${fo.img} drawn, ${fo.q} bare "?" left (${JSON.stringify(fo.txt)})`);
  const f2=await p.evaluate(()=>{const S=__mocha.S;S.you.fn=['nfsd','khum','prch','tcap'].join(',');__mocha.fnOpen();const c=document.querySelector('.b35card.b35book');const L=[...c.querySelectorAll('.b35grid>.b35st')];return{no:L.filter(x=>x.classList.contains('fmbNo')).length,got:L.filter(x=>!x.classList.contains('fmbNo')&&x.querySelector('b')).length}});
  ok(f2.no===42&&f2.got===4,`after 4 finds: ${f2.got} real stickers, ${f2.no} silhouettes`);
  await p.evaluate(()=>{const b=document.querySelector('.b35card .b35btns button');if(b)b.click()});const fs2=await p.evaluate(()=>__mocha.fmb.state().fs);ok(fs2===0,`closing the sticker book drops its silhouettes (${fs2} left)`);
  fs.writeFileSync('/tmp/r3/c/tests/hints-catalog.txt',r.map(x=>[x.code,x.name,x.short,x.long].join(' | ')).join('\n')+'\n');fs.writeFileSync('/tmp/r3/c/tests/hints-fn.txt',F.map(x=>x.join(' | ')).join('\n')+'\n');
  const errs=o.errs.filter(e=>!/favicon|manifest|Failed to load resource/.test(e));ok(errs.length===0,'no page errors ('+errs.length+(errs.length?': '+errs.slice(0,3).join(' | '):'')+')');await o.close()})().catch(e=>{console.error(e);process.exit(1)});
