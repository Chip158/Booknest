// node sliders.js <dir> : the real Settings > Sound controls -> bus gains (after 2.5 s)
const {open}=require('/tmp/r4/tools/lib.js');const fs=require('fs');const dir=process.argv[2];
(async()=>{const o=await open({dir,hour:13});try{await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await o.p.waitForTimeout(3000);await o.p.touchscreen.tap(30,600);await o.p.waitForTimeout(800);
  const ev=s=>o.p.evaluate(x=>__ev(x),s);await ev("openTab('set')");await o.p.waitForTimeout(1500);
  const rd=()=>ev("({m:+AUD.mg.gain.value.toFixed(3),mu:+AUD.bus.music.gain.value.toFixed(3),am:+AUD.bus.amb.gain.value.toFixed(3),fx:+AUD.bus.sfx.gain.value.toFixed(3),vo:+AUD.bus.vo.gain.value.toFixed(3),on:audOn(),st:AUD.c.state,snd:JSON.stringify(SET.snd)})");
  const out=[['start',await rd()]];
  for(const [k,v] of [['m',50],['mu',0],['am',0],['fx',0],['vo',0],['m',0],['m',80],['mu',30],['am',30],['fx',40],['vo',45]]){await ev(`(()=>{const r=document.querySelector('#sndSet [data-snd="${k}"]');r.value=${v};r.dispatchEvent(new Event('input'));r.dispatchEvent(new Event('change'))})()`);await o.p.waitForTimeout(2500);out.push([k+'='+v,await rd()])}
  for(const m of ['quiet','muted','on']){await o.p.click(`#sndSet [data-smode="${m}"]`);await o.p.waitForTimeout(2500);out.push(['mode '+m,await rd()])}
  await o.p.click('#sndSet [data-smode="muted"]');await o.p.waitForTimeout(500);out.push(['muted shot',await ev("({shot:!!audShot('gift'),bab:babble('mocha','hi',{force:1,x:AP.x,z:AP.z}).why})")]);await o.p.click('#sndSet [data-smode="on"]');await o.p.waitForTimeout(1500);
  // the speaker pill cycles on > quiet > off
  for(let i=0;i<3;i++){await ev("SPK.click()");await o.p.waitForTimeout(2000);out.push(['pill '+i,await rd()])}
  for(const [k,l] of [['babble',"babble('mocha','hello there',{force:1,x:AP.x,z:AP.z}).why"],['fire','SET.snd.fire'],['quiet','SET.snd.quiet']]){await ev(`(()=>{const t=document.querySelector('#sndSet ~ .set [data-sndt="${k}"]')||document.querySelector('[data-sndt="${k}"]');t.checked=!t.checked;t.dispatchEvent(new Event('change'))})()`);await o.p.waitForTimeout(800);out.push(['toggle '+k,await ev(l)])}
  for(const [a,b] of out)console.log(a.padEnd(12),JSON.stringify(b).replace(/,"snd":.*/,'}'));console.log('errs',o.errs)}finally{await o.close()}})().catch(e=>{console.error(e);process.exit(1)});
