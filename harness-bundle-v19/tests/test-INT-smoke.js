// INT19: smoke matrix. 9:00, 15:00, 21:00, 1:00 x 390x844, 844x390, 1280x760 x (new save, 60-day save /tmp/v19/save60.json): zero page errors,
// and a light walk through the v19 surfaces (diary tab, you tab, Today on the old save) on each run. One browser at a time.
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');const dir=process.argv[2]||'/tmp/v19/merged',shots=process.argv[3]||'';
const save60=JSON.parse(fs.readFileSync('/tmp/v19/save60.json','utf8'));let bad=0,n=0;
// lib.open holds a browser slot until the process exits; free ours after each close so 24 opens in one process never deadlock
const rel=()=>{for(let i=0;i<9;i++){const f=require('os').tmpdir()+'/mocha-slot-'+i;try{if(fs.readFileSync(f,'utf8')===String(process.pid))fs.unlinkSync(f)}catch(e){}}};
(async()=>{for(const sv of (process.env.ONLY60?['60d']:['new','60d']))for(const [w,h] of [[390,844],[844,390],[1280,760]])for(const hour of [9,15,21,1]){
  const s=sv==='60d'?JSON.parse(JSON.stringify(save60)):null;const pnow=Date.parse(`2026-12-22T${String(hour).padStart(2,'0')}:00:00-08:00`);/* the page's faked clock, not this machine's */if(s){s.lastSeen=pnow-5*36e5;if(s.presence)s.presence.l=pnow-5*36e5}
  const o=await open({dir,hour,w,h,touch:w<1000,save:s});const p=o.p;let info={};
  try{await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await p.waitForTimeout(14000);
    info=await p.evaluate(async()=>{const M=__mocha,r={today:M.f6?M.f6.open():null,r16:M.r16?M.r16.st().on:null,diary:M.S.diary.length,frames:M.gov?M.gov().frames:null};
      for(const t of ['diary','you','mocha','diary']){try{M.openTab?M.openTab(t):document.querySelector(`[data-tab="${t}"]`)?.click()}catch(e){r.tabErr=String(e)}await new Promise(q=>setTimeout(q,700))}
      try{document.querySelector('#panel .close, #panelX')?.click()}catch(e){}return r});
    await p.waitForTimeout(4000);if(shots&&hour===15)await p.screenshot({path:`${shots}/smoke-${sv}-${w}x${h}-${hour}.png`})}catch(e){o.errs.push('HARNESS '+e.message)}
  n++;const e=o.errs.filter(x=>/^PE /.test(x)||/HARNESS/.test(x)),ce=o.errs.filter(x=>/^CE /.test(x));if(e.length)bad++;
  console.log((e.length?'FAIL ':'PASS ')+`${sv} ${w}x${h} ${hour}:00 page errors ${e.length} console errors ${ce.length}`,JSON.stringify(info),JSON.stringify(o.errs.slice(0,3)).slice(0,400));await o.close();rel()}
  console.log(`smoke matrix: ${n-bad}/${n} runs with zero page errors`);if(bad)process.exitCode=1})().catch(e=>{console.error(e);process.exit(1)});
