// is the black game view after the book a FEEL-3B regression? node blackprobe.js <index.html|before.html>
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');const file=process.argv[2];
(async()=>{const o=await open({dir:'/tmp/r3/c',hour:15,w:390,h:844,touch:true,q:file==='index.html'?'':file,save:JSON.parse(fs.readFileSync('/tmp/r3/save14.json','utf8'))});const p=o.p;
  await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:180000});await p.waitForTimeout(4000);
  await p.evaluate(()=>{const M=__mocha;try{M.r16&&M.r16.done();M.S.r16=1}catch(e){}try{M.f6&&M.f6.close()}catch(e){}document.querySelectorAll('#b29dsp,#b29card').forEach(e=>e.classList.add('hidden'))});
  const lum=()=>p.evaluate(()=>{const c=document.querySelector('canvas');const g=document.createElement('canvas');g.width=40;g.height=40;const x=g.getContext('2d');x.drawImage(c,0,0,40,40);const d=x.getImageData(0,0,40,40).data;let s=0;for(let i=0;i<d.length;i+=4)s+=d[i]+d[i+1]+d[i+2];
    let fade=[...document.querySelectorAll('body *')].filter(e=>{const cs=getComputedStyle(e);if(cs.position!=='fixed')return false;const r=e.getBoundingClientRect();return r.width>=innerWidth*.9&&r.height>=innerHeight*.9&&+cs.opacity>.3&&cs.visibility!=='hidden'&&cs.display!=='none'&&cs.backgroundColor!=='rgba(0, 0, 0, 0)'}).map(e=>(e.id||e.className)+':'+getComputedStyle(e).backgroundColor+':'+getComputedStyle(e).opacity);
    let mode='';try{mode=JSON.stringify({you:__mocha.S.you&&__mocha.S.you.in,act:__mocha.G&&__mocha.G.act})}catch(e){}return{lum:Math.round(s/4800),fade,mode}});
  const log=async t=>console.log(t,JSON.stringify(await lum()));
  await log('start');
  for(const c of['seat','clo','toy','wall','rec','kit']){await p.evaluate(c=>{__mocha.catPage(c)},c);for(let i=0;i<40;i++){const q=await p.evaluate(()=>{const M=__mocha;if(!M.fmb)return 0;const s=M.fmb.state();return s.queued+(s.pend?1:0)});if(!q)break;await p.waitForTimeout(400)}await log('cat '+c)}
  await p.evaluate(()=>document.querySelector('#closePanel').click());for(let i=0;i<6;i++){await p.waitForTimeout(1500);await log('closed '+i)}
  await p.screenshot({path:'/tmp/r3/c/shots/raw/black-'+file.replace('.html','')+'.png'});
  console.log('errs',JSON.stringify(o.errs.slice(0,5)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
