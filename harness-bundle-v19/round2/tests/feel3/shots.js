// before/after pictures: node shots.js <before.html|index.html> <save.json|-> <w> <h> <tag> [list]
// writes /tmp/r2/feel/shots/raw/<tag>-<file>-<state>.png ; sheet.py puts the pairs side by side
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');
const [,,file,save,w,h,tag,list]=process.argv;const W=+w,H=+h;fs.mkdirSync('/tmp/r2/feel/shots/raw',{recursive:true});
const ALL=list?list.split(','):['map','diary','me','me2','cal','letters','people','tnews','you','set','set2','set3','md1','md3'];
(async()=>{const o=await open({dir:'/tmp/r2/feel',hour:15,w:W,h:H,touch:W<700,q:file==='index.html'?'':file,save:save&&save!=='-'?JSON.parse(fs.readFileSync(save,'utf8')):null});const p=o.p;
  await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(12000);
  await p.evaluate(()=>{const M=__mocha;try{M.r16&&M.r16.done();M.S.r16=1}catch(e){}try{M.f6&&M.f6.close()}catch(e){}document.querySelectorAll('#b29dsp,#b29card').forEach(e=>e.classList.add('hidden'));try{M.q5Close&&M.q5Close()}catch(e){}});
  const fin=()=>p.evaluate(()=>{try{document.getAnimations().forEach(a=>{try{a.finish()}catch(e){}})}catch(e){}});
  const shot=async n=>{await p.waitForTimeout(700);await fin();await p.screenshot({path:`/tmp/r2/feel/shots/raw/${tag}-${file.replace('.html','')}-${n}.png`});console.log('shot',n)};
  const book=async(leaf,scroll)=>{await p.evaluate(([l,sc])=>{const M=__mocha;try{M.toggleMap(false)}catch(e){}try{M.movingDay('close')}catch(e){}M.openTab(l);const b=document.querySelector('#panel');if(b.classList.contains('hidden'))document.querySelector('#bookBtn').click();setTimeout(()=>{const t=document.querySelector('#panel>.tab.on');if(t)t.scrollTop=sc==='letters'?(()=>{const x=t.querySelector('.letter,.fmEnv,#fmLet');return x?x.offsetTop-80:9999})():sc||0},350)},[leaf,scroll||0]);await p.waitForTimeout(900)};
  for(const s of ALL){try{
    if(s==='map'){await p.evaluate(()=>{const b=document.querySelector('#closePanel');if(b&&!document.querySelector('#panel').classList.contains('hidden'))b.click();__mocha.toggleMap(true)});await p.waitForTimeout(1200);await shot('map');
      await p.evaluate(()=>{try{const m=__mocha.fm.map(),q=m.places.find(x=>x.id==='cafe');__mocha.fm.tap(q.x,q.y)}catch(e){}});await p.waitForTimeout(300);if(file!=='before.html')await shot('map-pick');await p.evaluate(()=>__mocha.toggleMap(false))}
    else if(s==='me2')await book('me',620),await shot('me2');
    else if(s==='set2')await book('set',900),await shot('set2');else if(s==='set3')await book('set',2000),await shot('set3');
    else if(s==='letters'){if(file!=='before.html')await book('letters');else await book('cal','letters');await shot('letters')}
    else if(s==='md1'||s==='md3'){await p.evaluate(st=>{const M=__mocha;const b=document.querySelector('#closePanel');if(b&&!document.querySelector('#panel').classList.contains('hidden'))b.click();M.setCamMode('walk');M.movingDay('reset');M.movingDay(st)},s==='md1'?1:3);await p.waitForTimeout(1500);await shot(s);
      if(s==='md3'){await p.evaluate(()=>{const b=document.querySelector('#mdCard [data-m="go"]');if(b)b.click()});await p.waitForTimeout(6500);await shot('md-showme')}}
    else{await book(s);await shot(s)}}catch(e){console.log('ERR',s,e.message)}}
  console.log('errs',JSON.stringify(o.errs.slice(0,4)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
