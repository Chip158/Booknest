// Accept: every text colour in the panel, pill, chat and cards is at least 4.5:1 (script over computed styles). node test-contrast.js [index.html|before.html] [save.json]
const run=require('./runlib');const audit=require('./contrast-lib');
run(async(p,o,c,ok)=>{const src='('+audit.toString()+')';const A=async sel=>{await p.evaluate(()=>{try{document.getAnimations().forEach(a=>{try{a.finish()}catch(e){}})}catch(e){}});return p.evaluate(`${src}(${JSON.stringify(sel)})`)};const all=[];let n=0;
  const leaves=['diary','me','notes','feed','cal','letters','people','week','tnews','biz','you','set'];
  for(const l of leaves){const has=await p.evaluate(l=>{try{return __mocha.openTab(l)!==false&&!!document.querySelector('#tab-'+l)}catch(e){return false}},l);if(!has){console.log('  (no page '+l+')');continue}
    await p.evaluate(()=>{const b=document.querySelector('#panel');if(b.classList.contains('hidden'))document.querySelector('#bookBtn').click()});await p.waitForTimeout(700);
    const r=await A('#panel');n+=r.n;r.fail.forEach(f=>all.push(['panel:'+l,f]))}
  await p.evaluate(()=>{document.querySelector('#closePanel').click()});await p.waitForTimeout(400);
  {const r=await A('#top');n+=r.n;r.fail.forEach(f=>all.push(['pill',f]))}
  await p.evaluate(()=>{document.body.classList.add('chatOpen')});await p.waitForTimeout(300);{const r=await A('#chatwrap');n+=r.n;r.fail.forEach(f=>all.push(['chat',f]))}
  await p.evaluate(()=>{try{__mocha.whyCard('why')}catch(e){}});await p.waitForTimeout(400);{const r=await A('#b29card');n+=r.n;r.fail.forEach(f=>all.push(['why card',f]))}await p.evaluate(()=>{const e=document.querySelector('#b29card');if(e)e.classList.add('hidden')});
  await p.evaluate(()=>{try{__mocha.f6.show()}catch(e){}});await p.waitForTimeout(500);{const r=await A('#f6card');n+=r.n;r.fail.forEach(f=>all.push(['today card',f]))}await p.evaluate(()=>{try{__mocha.f6.close()}catch(e){}});
  await p.evaluate(()=>{try{__mocha.movingDay(2)}catch(e){}});await p.waitForTimeout(400);{const r=await A('.mdC');n+=r.n;r.fail.forEach(f=>all.push(['moving day card',f]))}await p.evaluate(()=>{try{__mocha.movingDay('close')}catch(e){}});
  await p.evaluate(()=>{__mocha.toggleMap(true);try{__mocha.fm.tap(170,300)}catch(e){}});await p.waitForTimeout(600);{const r=await A('#mapWrap');n+=r.n;r.fail.forEach(f=>all.push(['map',f]))}
  const seen=new Set();for(const [w,f] of all){const k=w+f.t+f.c+f.bg;if(seen.has(k))continue;seen.add(k);console.log('  low',w,JSON.stringify(f))}
  ok(all.length===0,`every text colour in the panel, pill, chat and cards is at least 4.5:1 (${n} text elements checked, ${all.length} below)`)});
