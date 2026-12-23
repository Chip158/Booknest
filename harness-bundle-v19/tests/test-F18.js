// F18: 30 days give 30 visibly different doodles; each subject matches something true in that day's pages; wall + diary + big view
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');const dir=process.argv[2]||'/tmp/v19/trackP';
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{const o=await open({dir,hour:20});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.f18,null,{timeout:120000});await p.waitForTimeout(4000);
  const r=await p.evaluate(async()=>{const M=__mocha,S=M.S,D=864e5,now=Date.now();S.born=now-40*D;const pool=[];for(let k=0;k<6;k++){S.trip=null;const before=new Set(S.diary);M.catchUpSim(7);S.trip=null;S.diary.filter(e=>!before.has(e)&&e.tag!=='Weather').forEach(e=>pool.push({tag:e.tag,text:e.text,place:e.place}))}
    S.diary=[];S.f8q=[];M.f8.F8.arch=new Map();M.f8.F8.cache=null;const out=[];let pi=0;
    for(let d=30;d>=1;d--){const day=+new Date(new Date(now-d*D).setHours(9,0,0,0)),n=2+(d%4);const E=[];for(let i=0;i<n;i++){const q=pool[(pi++)%pool.length];const e={t:day+i*2*36e5,tag:q.tag,text:q.text,place:q.place,big:false};E.push(e);S.diary.unshift(e)}
      S.diary.sort((a,b)=>b.t-a.t);const dk=new Date(day).getFullYear()*1e4+(new Date(day).getMonth()+1)*100+new Date(day).getDate();const en=M.f18.make(dk,day+(n+1)*2*36e5);out.push({dk,E:E.map(e=>e.text+' '+e.tag),en})}
    const subs=M.f18.S;return{out,subs,pool:pool.length}});
  console.log('pool',r.pool);let bad=[];const P=[];
  for(const d of r.out){if(!d.en){bad.push([d.dk,'no doodle']);continue}const si=d.en.dd[0],sub=r.subs[si];const re=await p.evaluate(i=>{const s=__mocha.f18;return null},si);
    console.log(d.dk,sub,'|',d.en.text,'|',d.E.map(x=>x.slice(0,50)).join(' || ').slice(0,180));P.push(d.en.dd)}
  // truth: the chosen subject's own test matches one of that day's pages (or 'me' when nothing does)
  const truth=await p.evaluate(out=>out.map(d=>{if(!d.en)return false;const si=d.en.dd[0];const days=d.E.join(' ');const L=__mocha.f18.pickTest?null:null;return{si,txt:days}}),r.out);
  const okTruth=await p.evaluate(out=>{const T=__mocha.f18.truth;return out.map(d=>d.en?T(d.en.dd[0],d.E):false)},r.out);
  console.log('untrue:',JSON.stringify(r.out.filter((d,i)=>!okTruth[i]).map(d=>[r.subs[d.en.dd[0]],d.E]))); ok(okTruth.every(Boolean),'every subject matches something true that day ('+okTruth.filter(Boolean).length+'/30)');
  // visibly different: pairwise mean abs difference on 32x25 grey
  const px=[];for(const dd of P)px.push(await p.evaluate(a=>__mocha.f18.px(a[0],a[1]),dd));let minD=1e9,pair=null;for(let i=0;i<px.length;i++)for(let j=i+1;j<px.length;j++){let s=0;for(let k=0;k<px[i].length;k++)s+=Math.abs(px[i][k]-px[j][k]);s/=px[i].length;if(s<minD){minD=s;pair=[i,j]}}
  ok(P.length===30&&minD>4,'30 days, 30 visibly different drawings (closest pair differs by '+minD.toFixed(1)+'/255 on average) '+JSON.stringify(pair));
  ok(new Set(P.map(d=>d[0])).size>=8,'subjects used: '+new Set(P.map(d=>r.subs[d[0]])).size);
  // contact sheet
  const sheet=await p.evaluate(P=>{const c=document.createElement('canvas');c.width=6*260;c.height=5*204;const g=c.getContext('2d');g.fillStyle='#777';g.fillRect(0,0,c.width,c.height);return Promise.all(P.map((d,i)=>new Promise(res=>{const im=new Image();im.onload=()=>{g.drawImage(im,(i%6)*260+2,Math.floor(i/6)*204+2);res()};im.src=__mocha.f18.png(d[0],d[1])}))).then(()=>c.toDataURL('image/png').split(',')[1])},P);
  fs.writeFileSync('/tmp/v19/trackP-f18-sheet.png',Buffer.from(sheet,'base64'));
  // all subjects draw without error
  const errs=await p.evaluate(()=>{const n=__mocha.f18.S.length;for(let i=0;i<n;i++)__mocha.f18.png(i,1234+i);return{n,err:__mocha.f18.F18.err}});ok(errs.n>=24&&!errs.err,'all '+errs.n+' subjects draw ('+errs.err+')');
  const w=await p.evaluate(()=>__mocha.f18.wall());ok(w&&w.vis&&w.parent,'the latest doodle hangs in his house '+JSON.stringify(w));
  await p.evaluate(()=>{document.querySelectorAll('#b29dsp,#b29card,#f6card').forEach(e=>e.classList.add('hidden'));__mocha.openTab('diary')});await p.waitForTimeout(1200);
  const th=await p.evaluate(()=>document.querySelectorAll('#f8list .f18th').length);ok(th>=1,'doodles show at the end of their day in the diary ('+th+' on the first page)');
  await p.evaluate(()=>{const b=document.querySelector('#f8list .f18th');b.scrollIntoView();});await p.screenshot({path:'/tmp/v19/trackP-f18-diary.png'});
  await p.evaluate(()=>document.querySelector('#f8list .f18th').click());await p.waitForTimeout(500);ok(await p.evaluate(()=>!document.querySelector('#f18card').classList.contains('hidden')),'tap shows it large');await p.screenshot({path:'/tmp/v19/trackP-f18-big.png'});
  await p.evaluate(()=>__mocha.f18.close());
  await p.evaluate(()=>{__mocha.openTab('diary');document.querySelector('#panel').classList.add('hidden');document.body.classList.remove('panelOpen');__mocha.shotMode('mocha-home');__mocha.f18.spot(1.4)});await p.waitForTimeout(1500);
  const nr=await p.evaluate(()=>{const n=document.querySelector('#near');return n&&n.style.display!=='none'?n.textContent:''});console.log('prompt:',nr);
  if(nr){await p.evaluate(()=>document.querySelector('#near').click());await p.waitForTimeout(400)}ok(await p.evaluate(()=>!document.querySelector('#f18card').classList.contains('hidden')),'in his kitchen, the prompt by the doodle shows it large');
  await p.screenshot({path:'/tmp/v19/trackP-f18-kitchen.png'});await p.evaluate(()=>__mocha.f18.close());
  const b=await p.evaluate(()=>JSON.stringify(__mocha.S.diary.filter(e=>e.tag==='Doodle').slice(0,1)).length);console.log('one doodle page bytes',b);
  ok(o.errs.length===0,'no page errors '+JSON.stringify(o.errs.slice(0,3)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
