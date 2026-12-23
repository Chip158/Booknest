// Contrast (every text at least 4.5:1), tap targets (at least 44 px) and text size (at least 12.5 px) on the new surfaces: the catalog,
// the sticker book, the shop card, the Today card and the toast. node test-access.js [w h]
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');const audit=require('./contrast-lib');const W=+(process.argv[2]||390),H=+(process.argv[3]||844);
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{const o=await open({dir:'/tmp/r3/c',hour:15,w:W,h:H,touch:W<700,save:JSON.parse(fs.readFileSync('/tmp/r3/save14.json','utf8'))});const p=o.p;
  await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(9000);
  await p.evaluate(()=>{const M=__mocha;try{M.r16&&M.r16.done();M.S.r16=1}catch(e){}try{M.f6&&M.f6.close()}catch(e){}let k=0;M.CAT.items.forEach(i=>{if(k++%3)M.catSee(i.code)})});
  const src='('+audit.toString()+')';const fin=()=>p.evaluate(()=>{try{document.getAnimations().forEach(a=>{try{a.finish()}catch(e){}})}catch(e){}});
  const A=async sel=>{await fin();return p.evaluate(`${src}(${JSON.stringify(sel)})`)};
  const T=sel=>p.evaluate(sel=>{const out=[];for(const b of document.querySelectorAll(sel)){const r=b.getBoundingClientRect();if(r.width<1)continue;if(r.width<44-.5||r.height<44-.5)out.push((b.id||b.className||b.nodeName)+' '+Math.round(r.width)+'x'+Math.round(r.height)+' "'+b.textContent.trim().slice(0,20)+'"')}return out},sel);
  const F=sel=>p.evaluate(sel=>{const out=[];let n=0;for(const r of document.querySelectorAll(sel))for(const el of [r,...r.querySelectorAll('*')]){let own='';for(const x of el.childNodes)if(x.nodeType===3)own+=x.nodeValue;own=own.trim();if(!own||/^[\p{Extended_Pictographic}\s️‍·•✓✕×]+$/u.test(own))continue;const rc=el.getBoundingClientRect();if(rc.width<1)continue;n++;const fs=parseFloat(getComputedStyle(el).fontSize);if(fs<12.5-.01)out.push(own.slice(0,24)+' '+fs+'px')}return{n,out}},sel);
  let cN=0,cF=[],tF=[],fN=0,fF=[];const add=(w,r)=>{cN+=r.n;r.fail.forEach(f=>cF.push(w+': '+JSON.stringify(f)))};
  for(const c of ['seat','lite','rug','wall','clo','seed']){await p.evaluate(c=>{__mocha.catPage(c);const g=document.querySelector('#catPg');const sc=g.closest('.tab');sc.scrollTop+=g.getBoundingClientRect().top-sc.getBoundingClientRect().top},c);await p.waitForTimeout(700);
    add('catalog '+c,await A('#catPg'));tF.push(...(await T('#catPg button')).map(x=>'catalog: '+x));const f=await F('#catPg .catGrid,#catPg .catCats,#catPg #catInfo');fN+=f.n;fF.push(...f.out.map(x=>'catalog: '+x));
    await p.evaluate(()=>{const b=document.querySelector('#catPg .catCell.sil');if(b)b.click()});await p.waitForTimeout(200);add('catalog info',await A('#catInfo'));add('catalog tip (critic)',await A('#catPg .fmbTip'));{const f=await F('#catPg .fmbTip');fN+=f.n;fF.push(...f.out.map(x=>'tip: '+x))}}
  await p.evaluate(()=>{__mocha.fnOpen()});await p.waitForTimeout(800);add('sticker book',await A('.b35card'));tF.push(...(await T('.b35card button')).map(x=>'sticker book: '+x));{const f=await F('.b35card .b35grid,.b35card .fmbFnTip,.b35card .b35sz');fN+=f.n;fF.push(...f.out.map(x=>'sticker book: '+x))}
  await p.evaluate(()=>{const S=__mocha.S;S.you.fn='nfsd,khum,prch';__mocha.fnOpen()});await p.waitForTimeout(600);add('sticker book 2',await A('.b35card'));
  await p.evaluate(()=>{const b=document.querySelector('.b35card .b35btns button');if(b)b.click()});
  await p.evaluate(()=>{__mocha.todayCard()});await p.waitForTimeout(600);add('today card',await A('#todayCard'));
  await p.evaluate(()=>{const b=document.querySelector('#closePanel');if(b&&!document.querySelector('#panel').classList.contains('hidden'))b.click()});await p.waitForTimeout(500);
  await p.evaluate(()=>__mocha.card('fpq'));await p.waitForTimeout(900);add('shop card',await A('#ish .ishH'));{const f=await F('#ish .ishM');fN+=f.n;fF.push(...f.out.map(x=>'shop card: '+x))}await p.evaluate(()=>{try{__mocha.shClose()}catch(e){}});
  await p.evaluate(()=>__mocha.collectGazette());for(let i=0;i<30;i++){await p.waitForTimeout(250);if(await p.evaluate(()=>/Gazette/.test((document.querySelector('#toast.show')||{}).textContent||'')))break}add('toast',await A('#toast'));
  [...new Set(cF)].slice(0,12).forEach(x=>console.log('  low',x));[...new Set(tF)].slice(0,12).forEach(x=>console.log('  small target',x));[...new Set(fF)].slice(0,12).forEach(x=>console.log('  small text',x));
  ok(cF.length===0,`${W}x${H}: every text on the new surfaces is at least 4.5:1 (${cN} checked, ${cF.length} below)`);
  ok(tF.length===0,`${W}x${H}: every button in the catalog and the sticker book is at least 44x44 (${tF.length} smaller)`);
  ok(fF.length===0,`${W}x${H}: every text in the catalog cells, the sticker book and the shop card line is at least 12.5 px (${fN} checked, ${fF.length} smaller)`);
  const errs=o.errs.filter(e=>!/favicon|manifest|Failed to load resource/.test(e));ok(errs.length===0,'no page errors ('+errs.length+(errs.length?': '+errs.slice(0,3).join(' | '):'')+')');await o.close()})().catch(e=>{console.error(e);process.exit(1)});
