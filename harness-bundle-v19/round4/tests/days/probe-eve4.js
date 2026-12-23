// critic probe: on a Wendell evening at 19:00 (a save opened a day later), why is there no hangout? hangCands and its gates
const {open}=require('/tmp/r4/tools/lib.js');const fs=require('fs');
const [dir,date,hour,sv]=process.argv.slice(2);
(async()=>{const o=await open({dir,hour:+hour||19,date,save:JSON.parse(fs.readFileSync(sv||'/tmp/r4/saves/save14.json','utf8'))});try{await o.p.waitForTimeout(9000);
 const r=await o.p.evaluate(()=>__ev(`(()=>{const n=Date.now(),out={eve:wsEve(n),days:[]};for(let i=0;i<7;i++)out.days.push(wsEve(n+i*864e5));
  out.gate={wend:!!S.wend,bed:hangBedOk(n),avail:wAvailAt(n),busy:W.busy,inv:!!W.inv,hang:!!W.hang,hrs:+hangHrs(n).toFixed(1),miss:+wMiss(n).toFixed(2),li:((n-S.wend.li)/36e5).toFixed(1),winv:JSON.stringify(S.wend.inv||null)};
  let raw=[];try{raw=hangPick(n)}catch(e){raw=String(e)}out.pick=raw&&raw.h?raw.h.n:raw;out.cands=hangCands(n).map(a=>[a.doing,+(a.hs||0).toFixed(1)]);out.boot=WS.boot;out.act=G.act&&G.act.doing;
  let hcN=0,hcL=0;const H0=hangCands;hangCands=function(){const r=H0.apply(this,arguments);hcN++;hcL+=r.length;r.forEach(a=>a.hs=1000);return r};const C={};for(let i=0;i<60;i++){const r=localChoose(n);const k=r&&r.act?r.act.doing:(r&&r.explore?'explore':'?');C[k]=(C[k]||0)+1}out.choose=C;out.hcN=hcN;out.hcL=hcL;hangCands=H0;out.diary=S.diary.slice(0,3).map(e=>new Date(e.t).toTimeString().slice(0,5)+' '+e.tag+': '+String(e.text).slice(0,70));return out})()`));
 console.log(JSON.stringify(r,null,1));console.log('errs',o.errs.slice(0,3))}finally{await o.close()}})().catch(e=>{console.error(e);process.exit(1)});
