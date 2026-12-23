// critic probe 2: side-wall halos per RS room, and hide/restore with the wall
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');
const file=process.argv[2]||'index.html';
(async()=>{const o=await open({dir:'/tmp/r2/life',q:file,hour:20,w:390,h:844});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.inside,null,{timeout:180000});await p.waitForTimeout(12000);
await p.evaluate(()=>{const M=__mocha;try{if(M.r16){M.r16.done();M.S.r16=1}}catch(e){}try{M.f6&&M.f6.close()}catch(e){}});
const list=await p.evaluate(()=>{const M=__mocha,out={};for(const id in M.byId){const P=M.byId[id];if(!P||!P.rs||!P.w)continue;const g=P.rs.glows.filter(q=>Math.abs(q[0])>P.w/2-.9&&q[2]>-P.d/2+.7);if(g.length)out[id]=g.map(q=>[+q[0].toFixed(2),+q[1].toFixed(2),+q[2].toFixed(2)])}return out});
console.log('side glows',JSON.stringify(list));
for(const pid of Object.keys(list)){const r=await p.evaluate(pid=>{const M=__mocha,P=M.byId[pid];try{if(M.inside().on)M.inside.exit({fade:false})}catch(e){}M.inside.enter(pid,{fade:false});M.inside.tick(30,.05);const res=[];
  const c=Math.cos(P.ry),s=Math.sin(P.ry),lx=-P.w/2+1.3,lz=0;M.inside.tapGo(P.x+lx*c+lz*s,P.z-lx*s+lz*c);M.inside.tick(260,.05);
  for(const off of [-1.6,-2.2,-2.8,2.2]){const y0=M.cam().yaw;M.cam({yaw:y0+off});M.inside.tick(3,.02);const l=M.life3();res.push({off,walls:M.inside().walls.join(''),halo:l.halo});M.cam({yaw:y0});M.inside.tick(3,.02)}return res},pid);
 console.log(pid,JSON.stringify(r))}
await p.evaluate(()=>{__mocha.inside.exit({fade:false})});await p.waitForTimeout(1500);console.log('out',JSON.stringify(await p.evaluate(()=>{const l=__mocha.life3();return{on:l.on,disc:l.disc,halo:l.halo}})));
console.log('errs',JSON.stringify(o.errs.slice(0,6)));await o.close()})().catch(e=>{console.error(e);process.exit(1)});
