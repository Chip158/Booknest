// node sim.js <srcdir> <outdir> <days> [startISO=2026-11-22] [visitMin=4] [save.json]
// 3 visits a day (8:15, 12:36, 18:30), each <visitMin> minutes of the real frame loop; between visits the page is hidden and the clock jumps (the game's own resume catch-up).
const {mksim,open,SETUP}=require('./simlib');const fs=require('fs'),path=require('path');
const [src,out,days0,start0,vm0,save0]=process.argv.slice(2);const days=+days0||8,start=start0||'2026-11-22',VM=vm0!=null&&vm0!==''?+vm0:4;// critic: 0 now really means no visit time (it used to fall back to 4)
fs.mkdirSync(out,{recursive:true});const sim=mksim(src,path.join(out,'page'));
const ep=(iso)=>{const d=new Date(iso+'-08:00');return d.getTime()};// PST all of Nov-Dec
const VIS=[[8,15],[12,36],[18,30]];
(async()=>{const t0=ep(start+'T08:15:00');const o=await open({dir:sim,t0,save:save0?fs.readFileSync(save0,'utf8'):null});const p=o.p;const T0=Date.now();
  await p.waitForTimeout(8000);console.log('setup',await p.evaluate(s=>__ev(s),SETUP));
  const log=fs.createWriteStream(path.join(out,'visits.jsonl'));
  for(let d=0;d<days;d++){for(let v=0;v<3;v++){const day=new Date(ep(start+'T00:00:00')+d*864e5+3*36e5);// noon-safe day
      const ds=new Date(ep(start+'T12:00:00')+d*864e5).toLocaleDateString('en-CA',{timeZone:'America/Los_Angeles'});const tgt=ep(ds+'T'+String(VIS[v][0]).padStart(2,'0')+':'+String(VIS[v][1]).padStart(2,'0')+':00');
      const q0=Date.now();const now=await p.evaluate(()=>Date.now());if(tgt>now+6e4)await p.evaluate(ms=>__sim.jump(ms),tgt-now);
      const q1=Date.now();await p.evaluate(s=>__sim.step(s),VM*60);const q2=Date.now();
      const r=await p.evaluate(()=>{__sim.snap();return{st:__sim.state(),d:__sim.dump()}});r.day=d;r.v=v;r.ds=ds;r.ms=[q1-q0,q2-q1];r.errs=o.errs.splice(0);log.write(JSON.stringify(r)+'\n');
      console.log(ds,v,'catch',q1-q0,'ms visit',q2-q1,'ms','ch',r.d.ch.length,'sp',r.d.sp.length,'coins',r.st.coins,'size',r.st.size,'errs',r.errs.length,r.d.err.length,r.st.sysn,(r.errs[0]||r.d.err[0]||'').slice(0,160))}
    const di=await p.evaluate(()=>__sim.diary());fs.appendFileSync(path.join(out,'diary.jsonl'),di.map(x=>JSON.stringify(x)).join('\n')+'\n');
    if(d===days-1||d%7===6)fs.writeFileSync(path.join(out,'day'+(d+1)+'.save.json'),await p.evaluate(()=>__ev('try{save()}catch(e){};JSON.stringify(S)')))}
  console.log('total min',((Date.now()-T0)/6e4).toFixed(1));log.end();await o.close();process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
