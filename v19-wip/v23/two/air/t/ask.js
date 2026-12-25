// node ask.js DIR date hour FILE.js... : loads once, runs each file as code in the game, prints the answers. NEW=1 new game
const F=require('/tmp/claude-0/s/506499491324/scratchpad/v22/audit/feel/film.js');const fs=require('fs');
(async()=>{const [dir,date,hour,...fl]=process.argv.slice(2);const X=await F.start({dir,date,hour:+hour,save:process.env.NEW?null:F.save14(),dsf:1,wait:500});const{p,ev}=X;
for(let i=0;i<150;i++){await ev("try{__LMP.arr=3;OTR.F.fd=dkey(Date.now())+'|2';__LMP.words('')}catch(e){}1");if(await ev('LM.built&&OTR.F.g?1:0'))break;await p.waitForTimeout(700)}
await ev("try{for(const e of CAM.S.slice())CAM.pop(e.owner);document.body.classList.remove('krcine')}catch(e){}F6.on&&f6Close();setCamMode('walk');if(IN.on)try{inStart(null,'you',null,'out',{fade:false,keep:1})}catch(e){};1");await X.put(-102.4,63,-1.57);await p.waitForTimeout(1500);
for(const f of fl){const r=await ev(fs.readFileSync(f,'utf8'));console.log('## '+f.split('/').pop());console.log(typeof r==='string'?r:JSON.stringify(r))}
console.log('errs',X.errs.length,X.errs.slice(0,3));await X.close();process.exit(0)})().catch(e=>{console.log('FAIL',e.stack);process.exit(1)});
