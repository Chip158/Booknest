// programs after boot + draws in his house with the doodle up
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const dir=process.argv[2]||'/tmp/v19/trackP';
(async()=>{const o=await open({dir,hour:20});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await p.waitForTimeout(16000);
  const a=await p.evaluate(()=>__mocha.programs());await p.evaluate(()=>{__mocha.shotMode('mocha-home');__mocha.f18.spot(3.2)});await p.waitForTimeout(2500);const d0=await p.evaluate(()=>__mocha.drawCalls());
  await p.evaluate(()=>{const d=new Date();__mocha.f18.make(d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate(),Date.now(),{force:1});__mocha.f18.wall()});await p.waitForTimeout(2500);const d1=await p.evaluate(()=>__mocha.drawCalls());
  await p.evaluate(()=>{__mocha.f13.open&&0;__mocha.openTab('diary')});await p.waitForTimeout(1500);const b=await p.evaluate(()=>__mocha.programs());
  console.log(JSON.stringify({boot:a,after:b,draws:{before:d0,after:d1}}).slice(0,800),'errs',o.errs);await o.close()})().catch(e=>{console.error(e);process.exit(1)});
