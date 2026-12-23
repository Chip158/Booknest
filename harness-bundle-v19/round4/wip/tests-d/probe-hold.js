// critic probe: where do catch-up hangouts on Wendell's evening come from? (stack of every hang outcome during a catch-up run by hand)
const {open}=require('/tmp/r4/tools/lib.js');const fs=require('fs');
const [dir,date,hour]=process.argv.slice(2);
(async()=>{const o=await open({dir,hour:+hour||19,date,save:JSON.parse(fs.readFileSync('/tmp/r4/saves/save14.json','utf8'))});try{await o.p.waitForTimeout(8000);
 const r=await o.p.evaluate(()=>__ev(`(()=>{const out={eve:wsEve(Date.now()),log:[]};const n=Date.now();
  const lo=localOutcome;localOutcome=function(a,t){if(a&&(a.fx==='hang'||/Wendell/.test(a.doing||'')))out.log.push([new Date(t).toTimeString().slice(0,5),a.doing,a.fx||'',a.tr||'',a.inv||'',isQuiet,(new Error().stack||'').split('\\n').slice(2,7).map(s=>(s.match(/at (\\S+)/)||[])[1]).join('<')]);return lo.apply(this,arguments)};
  const hc=hangCands;let hn=0,hk=0;hangCands=function(at){const r=hc.apply(this,arguments);hn++;if(r.length)hk++;return r};
  let runs=[];for(let k=0;k<6;k++){S.wend.last=n-50*36e5;W.hang=null;W.inv=null;S.lastSeen=n-24.1*36e5;isNew=false;const c=catchUp();runs.push(c)}
  localOutcome=lo;hangCands=hc;out.hn=hn;out.hk=hk;out.runs=runs;return out})()`));
 console.log(JSON.stringify(r,null,0));console.log('errs',o.errs.slice(0,3))}finally{await o.close()}})().catch(e=>{console.error(e);process.exit(1)});
