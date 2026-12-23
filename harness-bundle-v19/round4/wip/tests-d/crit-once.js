// node once.js <srcdir> <outdir> <save.json or - for a fresh ghost> <firstISO e.g. 2026-12-13> <days> : the owner opens the game once a day at 19:00 (a real page load: the boot catch-up), stays 4 minutes, closes it
const {mksim,open,SETUP}=require('./simlib');const fs=require('fs'),path=require('path');
const [src,out,save,first,nd]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const sim=mksim(src,path.join(out,'page'));const ep=iso=>new Date(iso+'-08:00').getTime();
(async()=>{const T=d=>ep(first+'T19:00:00')+d*864e5;const o=await open({dir:sim,t0:T(0),save:save==='-'?null:fs.readFileSync(save,'utf8')});const p=o.p;const log=fs.createWriteStream(path.join(out,'visits.jsonl'));
  for(let d=0;d<(+nd||14);d++){if(d>0){await p.evaluate(t=>{__ev('try{save()}catch(e){}');localStorage.setItem('__simT',String(t))},T(d));await p.reload({waitUntil:'load',timeout:180000});await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__ev,null,{timeout:180000})}
    else await p.evaluate(t=>localStorage.setItem('__simT',String(t)),T(0));
    await p.waitForTimeout(5000);await p.evaluate(s=>__ev(s),SETUP);const boot=await p.evaluate(()=>__ev(`({away:awayMs,n:awayCount,ws:WS.boot,sk:WS.sk,pl:WS.pl,eve:wsEve(Date.now()),fr:wsFriends().map(i=>i+":"+Math.round(S.bonds[i].p)).join(" ")})`));
    await p.evaluate(s=>__sim.step(s),240);const r=await p.evaluate(()=>{__sim.snap();return{st:__sim.state(),d:__sim.dump(),di:__sim.diary()}});r.day=d;r.v=0;r.boot=boot;r.errs=o.errs.splice(0);
    fs.appendFileSync(path.join(out,'diary.jsonl'),r.di.map(x=>JSON.stringify(x)).join('\n')+'\n');delete r.di;log.write(JSON.stringify(r)+'\n');console.log(d,JSON.stringify(boot),'coins',r.st.coins,'errs',r.errs.length,r.d.err.length,(r.errs[0]||'').slice(0,200))}
  log.end();await o.close();process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
