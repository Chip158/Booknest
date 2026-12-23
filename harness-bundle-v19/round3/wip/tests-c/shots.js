// before/after frames: node shots.js <before.html|index.html> <w> <h> <tag> [views]   -> /tmp/r3/c/shots/raw/<tag>-<file>-<view>.png
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');
const [,,file,w,h,tag,list]=process.argv;const W=+w,H=+h;const V=(list||'sil,fn,cat-seat,cat-lite,cat-rug,cat-wall,cat-clo,cat-toy,fn2,shop,today,toast').split(',');
(async()=>{const o=await open({dir:'/tmp/r3/c',hour:15,w:W,h:H,touch:W<700,q:file==='index.html'?'':file,save:JSON.parse(fs.readFileSync('/tmp/r3/save14.json','utf8'))});const p=o.p;
  await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(10000);
  await p.evaluate(()=>{const M=__mocha;try{M.r16&&M.r16.done();M.S.r16=1}catch(e){}try{M.f6&&M.f6.close()}catch(e){}document.querySelectorAll('#b29dsp,#b29card').forEach(e=>e.classList.add('hidden'));try{M.q5Close&&M.q5Close()}catch(e){}});
  const fin=()=>p.evaluate(()=>{try{document.getAnimations().forEach(a=>{try{a.finish()}catch(e){}})}catch(e){}});
  const shot=async n=>{await fin();await p.screenshot({path:`/tmp/r3/c/shots/raw/${tag}-${file.replace('.html','')}-${n}.png`});console.log('shot',n)};
  const wait=async(ms)=>{const t=Date.now();while(Date.now()-t<ms){const q=await p.evaluate(()=>{const M=__mocha;if(!M.fmb)return 0;const s=M.fmb.state();return s.queued+(s.pend?1:0)+(s.scan&&!s.scan.done?1:0)});if(!q&&Date.now()-t>1500)break;await p.waitForTimeout(500)}};
  const cat=async(c,top)=>{await p.evaluate(([c,top])=>{const M=__mocha;try{M.shClose()}catch(e){}M.catPage(c);const el=document.querySelector(top?'#catPg':'#catPg .catMil')||document.querySelector('#catPg');const sc=el.closest('.tab');sc.scrollTop+=el.getBoundingClientRect().top-sc.getBoundingClientRect().top-6},[c,top]);await wait(30000);await p.waitForTimeout(600)};
  let marked=0;
  for(const v of V){try{
    if(v==='sil'){await cat('seat',1);await shot('sil')}
    else if(v.startsWith('cat-')){if(!marked){marked=1;await p.evaluate(()=>{const M=__mocha;let k=0;M.CAT.items.forEach(i=>{if(k++%3)M.catSee(i.code)});M.S.you.cat.o=M.S.you.cat.o||'';});}await cat(v.slice(4),1);await shot(v)}
    else if(v==='fn'||v==='fn2'){if(v==='fn2')await p.evaluate(()=>{const M=__mocha;['nfsd','nfdw','nfgg','khum','prch','dung','tcap','nfdf'].forEach(c=>{try{const S=M.S;S.you.fn=(S.you.fn?S.you.fn+',':'')+c}catch(e){}})});
      await p.evaluate(()=>{__mocha.fnOpen()});await p.waitForTimeout(900);await shot(v);await p.evaluate(()=>{const b=document.querySelector('.b35card .b35btns button');if(b)b.click()})}
    else if(v==='shop'){await p.evaluate(()=>{const b=document.querySelector('#closePanel');if(b&&!document.querySelector('#panel').classList.contains('hidden'))b.click()});await p.waitForTimeout(500);await p.evaluate(()=>__mocha.card('fpq'));await p.waitForTimeout(2500);await shot('shop');await p.evaluate(()=>{try{__mocha.shClose()}catch(e){}})}
    else if(v==='today'){await p.evaluate(()=>{const M=__mocha;M.todayCard();const el=document.querySelector('#todayCard');const sc=el.closest('.tab');sc.scrollTop+=el.getBoundingClientRect().top-sc.getBoundingClientRect().top-6});await p.waitForTimeout(900);await shot('today')}
    else if(v==='toast'){await p.evaluate(()=>{const b=document.querySelector('#closePanel');if(b&&!document.querySelector('#panel').classList.contains('hidden'))b.click()});await p.waitForTimeout(400);console.log('gz',await p.evaluate(()=>__mocha.collectGazette()));for(let i=0;i<30;i++){const t=await p.evaluate(()=>{const e=document.querySelector('#toast');return e&&e.classList.contains('show')?e.textContent:''});if(/Gazette/.test(t)){console.log('toast:',t);break}await p.waitForTimeout(300)}await p.waitForTimeout(400);await shot('toast')}
  }catch(e){console.log('ERR',v,e.message)}}
  console.log('state',JSON.stringify(await p.evaluate(()=>__mocha.fmb?(s=>{const st=s.st;delete s.st;s.n=st.length;return s})(__mocha.fmb.state()):null)));
  console.log('errs',JSON.stringify(o.errs.slice(0,4)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
