// critic: sim.js + a coin ledger (every coin increase with the stack and the state it came from) -> coins.jsonl
// node crit-sim.js <srcdir> <outdir> <days> [startISO] [visitMin] [save.json]
const {mksim,open,SETUP}=require('./simlib');const fs=require('fs'),path=require('path');
const [src,out,days0,start0,vm0,save0]=process.argv.slice(2);const days=+days0||8,start=start0||'2026-11-22',VM=vm0!=null&&vm0!==''?+vm0:4;
fs.mkdirSync(out,{recursive:true});const sim=mksim(src,path.join(out,'page'));const ep=iso=>new Date(iso+'-08:00').getTime();const VIS=[[8,15],[12,36],[18,30]];
const LEDGER=`(()=>{const L=__simlog;L.cl=[];const d=Object.getOwnPropertyDescriptor(S,'coins');Object.defineProperty(S,'coins',{enumerable:true,configurable:true,get(){return d.get()},set(v){const x=(+v||0)-(+d.get()||0);if(x>0){let st='';try{st=(new Error().stack||'').split('\\n').slice(2,9).map(s=>(s.match(/at (\\S+)/)||[])[1]||'?').join('<')}catch(e){}L.cl.push([Date.now(),Math.round(x),st,isQuiet?1:0,typeof WS!=='undefined'&&WS.fin?1:0,G.act&&G.act.doing||'',typeof hiddenAt!=='undefined'?hiddenAt:0])}d.set(v)}});return 'ledger'})()`;
(async()=>{const t0=ep(start+'T08:15:00');const o=await open({dir:sim,t0,save:save0?fs.readFileSync(save0,'utf8'):null});const p=o.p;const T0=Date.now();
  await p.waitForTimeout(8000);console.log('setup',await p.evaluate(s=>__ev(s),SETUP),await p.evaluate(s=>__ev(s),LEDGER),'coins0',await p.evaluate(()=>__ev('S.coins')));
  const log=fs.createWriteStream(path.join(out,'visits.jsonl')),cl=fs.createWriteStream(path.join(out,'coins.jsonl'));
  for(let d=0;d<days;d++){for(let v=0;v<3;v++){const ds=new Date(ep(start+'T12:00:00')+d*864e5).toLocaleDateString('en-CA',{timeZone:'America/Los_Angeles'});const tgt=ep(ds+'T'+String(VIS[v][0]).padStart(2,'0')+':'+String(VIS[v][1]).padStart(2,'0')+':00');
      const now=await p.evaluate(()=>Date.now());if(tgt>now+6e4)await p.evaluate(ms=>__sim.jump(ms),tgt-now);
      await p.evaluate(s=>__sim.step(s),VM*60);
      const r=await p.evaluate(()=>{__sim.snap();const c=__simlog.cl.splice(0);return{st:__sim.state(),d:__sim.dump(),c}});for(const x of r.c)cl.write(JSON.stringify(x)+'\n');delete r.c;r.day=d;r.v=v;r.ds=ds;r.errs=o.errs.splice(0);log.write(JSON.stringify(r)+'\n');
      console.log(ds,v,'coins',r.st.coins,'errs',r.errs.length,r.d.err.length,(r.errs[0]||r.d.err[0]||'').slice(0,160))}
    const di=await p.evaluate(()=>__sim.diary());fs.appendFileSync(path.join(out,'diary.jsonl'),di.map(x=>JSON.stringify(x)).join('\n')+'\n')}
  console.log('total min',((Date.now()-T0)/6e4).toFixed(1));log.end();cl.end();await o.close();process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
