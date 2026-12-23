// node scene.js <dir> <scene> <out.json> : play one scene and record the mix
const {open}=require('/tmp/r4/tools/lib.js');const fs=require('fs');
const [dir,scene,out]=process.argv.slice(2);const SV=JSON.parse(fs.readFileSync('/tmp/r4/saves/save14.json','utf8'));
const S={
 // rain at night by the cabin hearth, then out at the lit yard fire pit (Fireplace sound on)
 rainfire:{hour:21,date:'2026-12-19',setup:`window.__mocha.weather('rain');WEATHER.kind='rain';WEATHER.wet=1;cabSetHearth(true);cabSetPit(true,true);AUD.lisF=[HEARTHBY.cabin.x+1,HEARTHBY.cabin.z+.8];`,secs:30,mid:[[1,`__REC.mark('hearth:'+AP.pid)`],[15,`AUD.lisF=[CB.pit.x+2,CB.pit.z+1];__REC.mark('pit')`]]},
 market:{hour:16.5,date:'2026-12-19',walk:'[-30,26,Math.PI]',setup:`window.__mocha.weather('snow');`,secs:30},
 blackout:{hour:20,date:'2026-12-19',walk:'[-30,24,Math.PI]',setup:``,secs:36,mid:[[3,`__REC.mark('out');window.__mocha.outage({on:1,mins:20})`],[22,`__REC.mark('back');window.__mocha.outage({on:0})`]]},
 cafe:{hour:10,date:'2026-12-19',walk:'[byId.cafe.x,byId.cafe.z]',setup:``,secs:30},
 train:{hour:12,date:'2026-12-19',walk:'[TRN.x-12,-2]',setup:``,secs:30,mid:[[3,`__REC.mark('arrive');audShot('train',{x:TRN.x,z:-60,pid:null});for(let i=0;i<4;i++)AUD.q.push({t:performance.now()+1500+i*520,fn:()=>audShot('crossing',{x:TRN.x-6,z:-8,pid:null})})`],[18,`__REC.mark('depart');audShot('train',{x:TRN.x,z:0,pid:null})`]]},
 sleep:{hour:2.5,date:'2026-12-19',setup:``,secs:25},
 pitdry:{hour:21,date:'2026-12-19',setup:`window.__mocha.weather('clear');WEATHER.kind='clear';WEATHER.wet=0;cabSetPit(true,true);AUD.lisF=[CB.pit.x+2,CB.pit.z+1];`,secs:24,mid:[[12,`__REC.mark('fireoff');SET.snd.fire=false`]]},
 street:{hour:13,date:'2026-12-19',walk:'[-30,24,Math.PI]',setup:``,secs:30},
};
(async()=>{const sc=S[scene];const o=await open({dir,hour:sc.hour,date:sc.date,save:SV});try{await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await o.p.waitForTimeout(3000);
  await o.p.touchscreen.tap(30,600);await o.p.waitForTimeout(800);
  await o.p.evaluate(s=>__ev(s),fs.readFileSync(__dirname+'/page_rec.js','utf8'));
  if(sc.walk){await o.p.evaluate(()=>document.querySelector('#modeBtn').click());await o.p.waitForTimeout(1500);await o.p.evaluate(s=>__ev(s),'const _w='+sc.walk+';YOU.x=_w[0];YOU.z=_w[1];if(_w[2]!=null)YOU.yaw=_w[2];AUD.lisF=null;');await o.p.waitForTimeout(2500)}
  await o.p.evaluate(s=>__ev(s),sc.setup);
  if(sc.waitTrain){// wait until the next arrival is ~5 s away
    for(let i=0;i<70;i++){const t=await o.p.evaluate(()=>__ev('trainAt()'));if(t.st!=='arr'&&t.st!=='dep'&&t.left!=null&&t.left<8)break;if(t.st==='none')break;await o.p.waitForTimeout(5000)}}
  await o.p.waitForTimeout(6000);// beds fade in
  await o.p.evaluate(()=>__ev('lastInput=Date.now();__REC.start()'));const t0=Date.now();
  for(const [t,code] of (sc.mid||[])){const w=t*1000-(Date.now()-t0);if(w>0)await o.p.waitForTimeout(w);await o.p.evaluate(s=>__ev(s),code)}
  const w=sc.secs*1000-(Date.now()-t0);if(w>0)await o.p.waitForTimeout(w);
  const r=await o.p.evaluate(()=>__ev('__REC.stop()'));r.errs=o.errs.slice(0,8);r.scene=scene;
  r.info=await o.p.evaluate(()=>__ev(`({cam:camS.mode,you:[+YOU.x.toFixed(1),+YOU.z.toFixed(1)],wx:WEATHER.kind,G:[+G.x.toFixed(1),+G.z.toFixed(1),G.mode,G.act&&G.act.fx],lis:[AP.x,AP.z,AP.pid],tr:trainAt().st,snd:SET.snd,tier:audTier(),mus:MUS.P.map(P=>P.k+':'+(P.lv||0).toFixed(2))})`));
  fs.writeFileSync(out,JSON.stringify(r));console.log(scene,'ctx',r.ctxS.toFixed(1),'wall',r.wallS.toFixed(1),'shots',r.log.length,'beds',r.beds,'errs',r.errs)}finally{await o.close()}})().catch(e=>{console.error(e);process.exit(1)});
