const {open}=require('/tmp/r4/tools/lib.js');const fs=require('fs');const [dir,out]=process.argv.slice(2);
(async()=>{const o=await open({dir,hour:13});try{await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await o.p.waitForTimeout(2000);await o.p.touchscreen.tap(30,600);await o.p.waitForTimeout(800);
  await o.p.evaluate(s=>__ev(s),fs.readFileSync(__dirname+'/page_vox.js','utf8'));const ids=await o.p.evaluate(()=>__VOXIDS());const res=[];
  const TX=['oh hello there! lovely morning for a walk, isn\'t it?','mm. the bread is still warm, take two.','well now... who left this here?'];for(let j=0;j<3;j++)for(let i=0;i<ids.length;i+=8){const r=await o.p.evaluate(([l,t])=>__VOX(l,t),[ids.slice(i,i+8),TX[j]]);r.forEach(x=>x.id+=' #'+j);res.push(...r)}
  fs.writeFileSync(out,JSON.stringify({fp:{},res}));console.log('voices',ids.length,'errs',o.errs.slice(0,4))}finally{await o.close()}})().catch(e=>{console.error(e);process.exit(1)});
