// node lab.js DIR OUT DATE HOUR SCENARIO.js [WX] : opens the game, waits until the whole town stands, stops the clock, runs the scenario (a function body with X, ev, shot, step, log)
const F=require('/tmp/claude-0/s/506499491324/scratchpad/v22/audit/feel/film.js');const fs=require('fs');
(async()=>{const [dir,out,date,hour,sc,wx]=process.argv.slice(2);const t0=Date.now();let save=F.save14();if(process.env.SAVE==='new')save=null;else if(process.env.SAVE)save=JSON.parse(fs.readFileSync(process.env.SAVE,'utf8'));if(save&&save.state)save=JSON.parse(save.state);if(save&&!process.env.XMAS)save.xm={y:2026,o:65535,u:1};if(save&&process.env.LMP)save.lmp=JSON.parse(process.env.LMP);if(save&&process.env.SX)Object.assign(save,JSON.parse(process.env.SX));
const X=await F.start({dir,date,hour:+hour,save,dsf:+process.env.DSF||2,wait:300,w:+process.env.W||390,h:+process.env.H||844});const{p,ev}=X;const log=(...a)=>console.log(...a);
await ev("try{if(!window.__keepArr)__LMP.arr=3;KR.metNow&&KR.metNow();KR.busy=()=>true}catch(e){}"+(wx?"WX.at=()=>'"+wx+"';WEATHER.kind='"+wx+"';WEATHER.over={clear:0,cloudy:.45,drizzle:.65,rain:.8,fog:.7,snow:.7}['"+wx+"'];WEATHER.t=1e9;":'')+"1");
for(let i=0;i<120&&!process.env.NOWAIT;i++){if(await ev("LM.built&&(!LM.Q||!LM.Q.length)&&(typeof LKV==='undefined'||LKV.done)?1:0"))break;await p.waitForTimeout(500)}
await ev("try{KR.metNow&&KR.metNow()}catch(e){}F6.on&&f6Close();F6.pend=0;f6Due=()=>false;1");await p.waitForTimeout(+process.env.REST||2500);
log('up',((Date.now()-t0)/1000).toFixed(1),'s');await X.man(true);await X.step(2);let k=0;
const cost=()=>ev("(()=>{const r=polMeasure();return r.draws+'/'+Math.round(r.tris/1000)})()");
const shot=async n=>{const f=out+'-'+String(k++).padStart(2,'0')+(n||'')+'.png';await X.shot(f);return f};
try{globalThis.require=require;await new (Object.getPrototypeOf(async function(){}).constructor)('X','ev','shot','step','log','cost','p',fs.readFileSync(sc,'utf8'))(X,ev,shot,X.step,log,cost,p)}catch(e){log('SC FAIL',e.stack.slice(0,600))}
log('errs',X.errs.length,X.errs[0]||'',await ev("JSON.stringify([__LMP.err,FL.err||0,renderer.info.programs.length])"));await X.close();process.exit(0)})().catch(e=>{console.log('FAIL',e.stack.slice(0,500));process.exit(1)});
