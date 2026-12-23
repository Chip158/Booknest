// critic pass: node critic.js <index.html|before.html> <w> <h> <tag> [probe]
//  shots -> /tmp/r3/c/shots/raw/<tag>-<file>-<view>.png ; with "probe": early placeholder, fast scroll through all 19 categories (frame times, stuck blanks),
//  close/reopen (programs, files freed), errors.
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');
const [,,file,w,h,tag,probe]=process.argv;const W=+w,H=+h;const idx=file==='index.html';
const out=(...a)=>console.log(...a);
(async()=>{const o=await open({dir:'/tmp/r3/c',hour:15,w:W,h:H,touch:W<700,q:idx?'':file,save:JSON.parse(fs.readFileSync('/tmp/r3/save14.json','utf8'))});const p=o.p;
  await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(4000);
  await p.evaluate(()=>{const M=__mocha;try{M.r16&&M.r16.done();M.S.r16=1}catch(e){}try{M.f6&&M.f6.close()}catch(e){}document.querySelectorAll('#b29dsp,#b29card').forEach(e=>e.classList.add('hidden'));try{M.q5Close&&M.q5Close()}catch(e){}});
  const fin=()=>p.evaluate(()=>{try{document.getAnimations().forEach(a=>{try{a.finish()}catch(e){}})}catch(e){}});
  const shot=async n=>{await fin();await p.screenshot({path:`/tmp/r3/c/shots/raw/${tag}-${file.replace('.html','')}-${n}.png`});out('shot',n)};
  const idle=async(ms)=>{const t=Date.now();while(Date.now()-t<ms){const q=await p.evaluate(()=>{const M=__mocha;if(!M.fmb)return 0;const s=M.fmb.state();return s.queued+(s.pend?1:0)+(s.scan&&!s.scan.done?1:0)});if(!q&&Date.now()-t>1200)break;await p.waitForTimeout(400)}};
  const cat=async(c,sel)=>{await p.evaluate(([c,sel])=>{const M=__mocha;try{M.shClose()}catch(e){}M.catPage(c);const el=document.querySelector(sel||'#catPg')||document.querySelector('#catPg');const sc=el.closest('.tab');sc.scrollTop+=el.getBoundingClientRect().top-sc.getBoundingClientRect().top-6},[c,sel]);await idle(40000);await p.waitForTimeout(500)};
  const prog=()=>p.evaluate(()=>{try{return __mocha.fmb.state().programs}catch(e){return null}});
  if(idx&&probe){
    // 1. early: the book opened before the year scan has run
    const early=await p.evaluate(()=>{const M=__mocha;M.catPage('seat');const s=M.fmb.state();const H=[...document.querySelectorAll('#catPg .catCell.sil .fmbH')].map(e=>e.textContent);return{scan:s.scan,first:H.slice(0,3)}});
    out('early',JSON.stringify(early));await p.evaluate(()=>{const el=document.querySelector('#catPg');const sc=el.closest('.tab');sc.scrollTop+=el.getBoundingClientRect().top-sc.getBoundingClientRect().top-6});await p.waitForTimeout(300);await shot('early');
    await p.evaluate(()=>{const c=document.querySelector('#catPg .catCell.sil');if(c)c.click()});out('early tap:',await p.evaluate(()=>document.querySelector('#catInfo').textContent));
    await idle(60000);out('after scan',JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('#catPg .catCell.sil .fmbH')].slice(0,3).map(e=>e.textContent))));
    const pg0=await prog();
    // 2. fast scroll: every category, jump to the bottom of the grid at once, 250 ms per category; frame times recorded
    await p.evaluate(()=>{window.__ft=[];let l=performance.now();const f=t=>{__ft.push(t-l);l=t;if(window.__ftOn)requestAnimationFrame(f)};window.__ftOn=1;requestAnimationFrame(f)});
    const cats=await p.evaluate(()=>__mocha.CAT.cats.map(c=>c[0]));
    for(const c of cats){await p.evaluate(c=>{const b=document.querySelector(`#catPg .catC[data-cc="${c}"]`);b.click();const g=document.querySelector('#catPg .catGrid');const sc=g.closest('.tab');sc.scrollTop+=g.getBoundingClientRect().bottom-sc.getBoundingClientRect().bottom+20},c);await p.waitForTimeout(250);
      await p.evaluate(()=>{const g=document.querySelector('#catPg .catGrid');const sc=g.closest('.tab');sc.scrollTop-=200});await p.waitForTimeout(120)}
    const ft=await p.evaluate(()=>{window.__ftOn=0;const a=__ft.slice(1).sort((x,y)=>x-y);return{n:a.length,med:+a[a.length>>1].toFixed(1),p95:+a[Math.floor(a.length*.95)].toFixed(1),max:+a[a.length-1].toFixed(1)}});
    out('fast-scroll frames',JSON.stringify(ft));
    // baseline frames without the book work
    await p.evaluate(()=>{window.__ft=[];let l=performance.now();const f=t=>{__ft.push(t-l);l=t;if(window.__ftOn)requestAnimationFrame(f)};window.__ftOn=1;requestAnimationFrame(f)});await p.waitForTimeout(3000);
    out('idle frames',JSON.stringify(await p.evaluate(()=>{window.__ftOn=0;const a=__ft.slice(1).sort((x,y)=>x-y);return{n:a.length,med:+a[a.length>>1].toFixed(1),p95:+a[Math.floor(a.length*.95)].toFixed(1),max:+a[a.length-1].toFixed(1)}})));
    await idle(40000);await p.waitForTimeout(1500);
    // stuck blanks: images in the visible part of the scroller with no file after settling
    const stuck=await p.evaluate(()=>{const g=document.querySelector('#catPg .catGrid'),sc=g.closest('.tab'),R=sc.getBoundingClientRect();let vis=0,blank=0;document.querySelectorAll('#catPg img.fmbI').forEach(im=>{const r=im.getBoundingClientRect();if(r.bottom>R.top&&r.top<R.bottom){vis++;if(!im.getAttribute('src')||!im.complete||!im.naturalWidth)blank++}});return{vis,blank,state:(s=>({cached:s.cached,bytes:s.bytes,err:s.err,queued:s.queued}))(__mocha.fmb.state())}});
    out('after fast scroll',JSON.stringify(stuck));
    // check every category for a blank once more by visiting slowly
    let blanks=[];for(const c of cats){await cat(c,'#catPg .catGrid');const r=await p.evaluate(()=>{const g=document.querySelector('#catPg .catGrid'),sc=g.closest('.tab'),R=sc.getBoundingClientRect();const B=[];document.querySelectorAll('#catPg .catCell').forEach(b=>{const im=b.querySelector('img.fmbI'),r=b.getBoundingClientRect();if(r.bottom>R.top&&r.top<R.bottom&&(!im||!im.getAttribute('src')||!im.naturalWidth))B.push(b.dataset.code)});return B});if(r.length)blanks.push([c,r])}
    out('blank cells after settling per category',JSON.stringify(blanks));
    // 3. close and reopen
    const pg1=await prog();await p.evaluate(()=>document.querySelector('#closePanel').click());await p.waitForTimeout(800);const cl=await p.evaluate(()=>(s=>({cached:s.cached,bytes:s.bytes,buf:s.buf,pbo:s.pbo,scratch:s.scratch,programs:s.programs}))(__mocha.fmb.state()));
    await p.evaluate(()=>{__mocha.catPage('lite')});await p.evaluate(()=>{try{TABS&&0}catch(e){}});
    await p.evaluate(()=>{const b=[...document.querySelectorAll('#dock button,nav button,.dock button')].find(b=>/You/.test(b.textContent));if(b)b.click()});await p.waitForTimeout(600);await cat('lite');
    const ro=await p.evaluate(()=>{const g=document.querySelector('#catPg .catGrid'),sc=g.closest('.tab'),R=sc.getBoundingClientRect();let vis=0,ok=0;document.querySelectorAll('#catPg img.fmbI').forEach(im=>{const r=im.getBoundingClientRect();if(r.bottom>R.top&&r.top<R.bottom){vis++;if(im.naturalWidth)ok++}});return{vis,ok,programs:__mocha.fmb.state().programs,hidden:document.querySelector('#panel').classList.contains('hidden')}});
    out('programs',pg0,pg1,'closed',JSON.stringify(cl),'reopened',JSON.stringify(ro));
  }
  // shots
  if(idx)await p.evaluate(()=>{try{__mocha.fmb.scanNow()}catch(e){}});
  await cat('seat');await shot('sil');
  await p.evaluate(()=>{const M=__mocha;let k=0;M.CAT.items.forEach(i=>{if(k++%3)M.catSee(i.code)})});
  for(const c of ['seat','rug','wall','lite','clo','toy','kit','rec']){await cat(c);await shot('cat-'+c)}
  // tap an unknown: the sentence
  await cat('seat');await p.evaluate(()=>{const c=document.querySelectorAll('#catPg .catCell.sil')[1];if(c)c.click()});await p.waitForTimeout(500);await shot('tap');
  out('tip:',await p.evaluate(()=>{const t=document.querySelector('#catPg .fmbTip');if(!t)return null;const r=t.getBoundingClientRect(),sc=t.closest('.tab').getBoundingClientRect();return{text:t.textContent,top:Math.round(r.top),bottom:Math.round(r.bottom),scBottom:Math.round(sc.bottom),fs:getComputedStyle(t).fontSize}}));
  await p.evaluate(()=>{const c=document.querySelector('#catPg .catCell:not(.sil)');if(c)c.click()});await p.waitForTimeout(500);await shot('tap2');
  out('tip2:',await p.evaluate(()=>{const t=document.querySelector('#catPg .fmbTip');return t?t.textContent:null}));
  await p.evaluate(()=>{const c=document.querySelector('#catPg .catCell:not(.sil)');if(c)c.click()});out('tip toggled off:',await p.evaluate(()=>!document.querySelector('#catPg .fmbTip')));
  out('tap info:',await p.evaluate(()=>document.querySelector('#catInfo').textContent));
  // Field Notes: fresh, then scrolled to the pier, then with finds
  await p.evaluate(()=>{__mocha.fnOpen()});await p.waitForTimeout(900);await shot('fn');
  await p.evaluate(()=>{const c=document.querySelector('.b35card.b35book');const hs=[...c.querySelectorAll('h5,h6,.b35h,b,strong,p,div')].filter(e=>/^\s*pier\s*$/i.test(e.textContent));const t=hs[0];const sc=[c,...c.querySelectorAll('*')].find(e=>e.scrollHeight>e.clientHeight+20&&/auto|scroll/.test(getComputedStyle(e).overflowY));if(t&&sc)sc.scrollTop+=t.getBoundingClientRect().top-sc.getBoundingClientRect().top-8});await p.waitForTimeout(500);await shot('fn-pier');
  await p.evaluate(()=>{const c=document.querySelector('.b35card.b35book');const hs=[...c.querySelectorAll('*')].filter(e=>e.children.length===0&&/^\s*sky\s*$/i.test(e.textContent));const t=hs[0];const sc=[c,...c.querySelectorAll('*')].find(e=>e.scrollHeight>e.clientHeight+20&&/auto|scroll/.test(getComputedStyle(e).overflowY));if(t&&sc)sc.scrollTop+=t.getBoundingClientRect().top-sc.getBoundingClientRect().top-8});await p.waitForTimeout(500);await shot('fn-sky');
  await p.evaluate(()=>{const b=document.querySelector('.b35card .b35btns button');if(b)b.click()});await p.waitForTimeout(400);
  await p.evaluate(()=>{const M=__mocha;['nfsd','nfdw','nfgg','khum','prch','dung','tcap','nfdf'].forEach(c=>{const S=M.S;S.you.fn=(S.you.fn?S.you.fn+',':'')+c})});
  await p.evaluate(()=>{__mocha.fnOpen()});await p.waitForTimeout(900);await shot('fn2');await p.evaluate(()=>{const b=document.querySelector('.b35card .b35btns button');if(b)b.click()});await p.waitForTimeout(400);
  if(W<700){
    // shop card
    await p.evaluate(()=>{const b=document.querySelector('#closePanel');if(b&&!document.querySelector('#panel').classList.contains('hidden'))b.click()});await p.waitForTimeout(500);
    await p.evaluate(()=>__mocha.card('fpq'));await p.waitForTimeout(2500);await shot('shop');out('shop meta:',await p.evaluate(()=>{const m=document.querySelector('#ish .ishM');return m?m.textContent:''}));
    await p.evaluate(()=>{try{__mocha.shClose()}catch(e){}});await p.waitForTimeout(400);
    // toast: wait for the queue to clear, then collect the Gazette and catch the toast
    for(let i=0;i<60;i++){const t=await p.evaluate(()=>{const e=document.querySelector('#toast');return e&&e.classList.contains('show')?1:0});if(!t)break;await p.waitForTimeout(500)}
    await p.waitForTimeout(1500);out('gz',await p.evaluate(()=>__mocha.collectGazette()));let got='';
    for(let i=0;i<120;i++){const t=await p.evaluate(()=>{const e=document.querySelector('#toast');return e&&e.classList.contains('show')?e.textContent:''});if(/Gazette/.test(t)){got=t;break}await p.waitForTimeout(250)}
    out('toast:',got);await p.waitForTimeout(500);await shot('toast');
    out('ledger div:',await p.evaluate(()=>{try{return LEDN.div}catch(e){return null}}));
    out('Neighbor Dividend in page:',await p.evaluate(()=>document.body.innerText.includes('Neighbor Dividend')));
  }
  if(idx)out('state',JSON.stringify(await p.evaluate(()=>(s=>{delete s.st;return s})(__mocha.fmb.state()))));
  out('errs',JSON.stringify(o.errs.slice(0,6)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
