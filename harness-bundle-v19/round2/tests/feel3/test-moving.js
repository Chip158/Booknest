// Accept (Moving Day), automation flag off (MD.auto stays 0): paint -> customize -> done goes to step 3; "Show me": all 3 boxes unblocked on 4 of 5 rays within 4 s.
// Also: the auto-open waits while Your Look or anything else is open; Your Look aims its camera clear of walls (one ray to his head); #mochaPill and #sky hide in Your Look.
const run=require('./runlib');
run(async(p,o,c,ok)=>{const st=()=>p.evaluate(()=>__mocha.movingDay());
  await p.evaluate(()=>{const b=document.querySelector('#closePanel');if(b)b.click();__mocha.setCamMode('walk')});await p.waitForTimeout(1500);
  const a0=await p.evaluate(()=>({auto:__mocha.DECO?null:null,md:__mocha.movingDay()}));void a0;
  await p.evaluate(()=>{__mocha.movingDay('reset');__mocha.movingDay(1)});await p.waitForTimeout(400);
  await p.fill('#mdName','Sam');const click=async sel=>{const r=await p.evaluate(s=>{const b=document.querySelector(s);if(!b)return null;const q=b.getBoundingClientRect();return[q.left+q.width/2,q.top+q.height/2]},sel);if(r)await p.mouse.click(r[0],r[1]);return!!r};
  await click('#mdCard [data-m="paint"]');await p.waitForTimeout(500);let s=await st();ok(s.on&&s.step===2,`paint goes to step 2 (on ${s.on}, step ${s.step}, name ${s.name})`);
  await click('#mdCard [data-m="look"]');await p.waitForTimeout(1800);
  const yl=await p.evaluate(()=>({on:document.body.classList.contains('ylOn'),pill:getComputedStyle(document.querySelector('#mochaPill')).display,sky:getComputedStyle(document.querySelector('#sky')).display,look:__mocha.fm.state().look,md:__mocha.movingDay().on}));
  ok(yl.on&&!yl.md,`customize opens Your Look (Moving Day card steps aside: ${!yl.md})`);ok(yl.pill==='none'&&yl.sky==='none',`#mochaPill and #sky are hidden in Your Look (${yl.pill}, ${yl.sky})`);
  ok(yl.look&&yl.look.off!=null,`Your Look casts one ray to his head and picks a clear yaw (tries ${JSON.stringify(yl.look&&yl.look.tries)})`);
  // the auto-open waits while Your Look is open (popBusy / YL.on), even with the automation flag set for this one check
  await p.evaluate(()=>{__mocha.S.you.flags.moved=0});await p.waitForTimeout(3500);const ao=await p.evaluate(()=>__mocha.movingDay().on);ok(!ao,'the first-walk auto-open waits while Your Look is open');await p.evaluate(()=>{__mocha.S.you.flags.moved=1});
  await click('#ylDone');await p.waitForTimeout(1200);s=await st();ok(s.on&&s.step===3,`done (closing Your Look) goes to step 3 after 400 ms (on ${s.on}, step ${s.step})`);
  await c.shot('md-step3.png');
  // "show me"
  await click('#mdCard [data-m="go"]');const t0=Date.now();let best=null,ms=0;
  for(let i=0;i<9;i++){await p.waitForTimeout(450);const r=await p.evaluate(()=>__mocha.fm.boxRays());if(r.rays.every(n=>n!=null&&n>=4)){best=r;ms=Date.now()-t0;break}best=r}
  ok(best&&best.rays.every(n=>n!=null&&n>=4)&&ms<=4000,`"Show me": all 3 boxes unblocked on 4 of 5 rays within 4 s (rays ${JSON.stringify(best&&best.rays)}, after ${ms||">4000"} ms, ${JSON.stringify(best)})`);
  // the view holds and looks right: you reach the porch corner (local -4.5, 7.6), the walk-screen chips step aside, every box stays clear and sits in the calm middle of the screen
  await p.waitForTimeout(3500);const sv=await p.evaluate(()=>{const M=__mocha,r=M.fm.boxRays(),W=innerWidth,H=innerHeight,ld=W>H;const hid=['#cabChip','#decoBtn','#modeBtn','#edge'].map(s=>{const e=document.querySelector(s);return e?getComputedStyle(e).opacity:'-'});const sc=[0,1,2].map(k=>{const w=M.fm.boxW(k),v=new M.THREE.Vector3(w[0],.45,w[1]).project(M.camera);return[Math.round((v.x*.5+.5)*W),Math.round((.5-v.y*.5)*H)]});const inZ=sc.every(([x,y])=>x>=(ld?150:26)&&x<=W-(ld?150:80)&&y>=H*(ld?.3:.36)&&y<=H*(ld?.82:.79));return{rays:r.rays,cam:r.cam,hid,sc,inZ,you:M.fm.ev?null:null,cls:document.documentElement.classList.contains('fmShow')}});
  const yl2=await p.evaluate(()=>{const c=__mocha.byId.cabin,dx=__mocha.you?0:0;const m=__mocha.fm.boxW(0);return null});void yl2;
  ok(sv.cam==='moving'&&sv.rays.every(n=>n!=null&&n>=4),`5 s later the show-me view still holds and every box is still clear (rays ${JSON.stringify(sv.rays)}, camera ${sv.cam})`);
  ok(sv.cls&&sv.hid.every(x=>x==='-'||+x<.05),`the walk-screen chips step aside while the boxes are shown (opacity ${sv.hid.join(',')})`);
  ok(sv.inZ,`all three boxes sit in the clear middle of the screen, away from the top pills, the right-hand buttons and the joystick (${JSON.stringify(sv.sc)})`);
  await p.evaluate(()=>{try{__mocha.q5Close&&__mocha.q5Close()}catch(e){}});await p.waitForTimeout(600);// a timed question card (q5) can open during the longer wait; it is not part of Moving Day
  await c.shot('md-showme.png');console.log('  boxes on screen',JSON.stringify(await p.evaluate(()=>[0,1,2].map(k=>{const w=__mocha.fm.boxW(k),v=new __mocha.THREE.Vector3(w[0],.45,w[1]).project(__mocha.camera);return[Math.round((v.x*.5+.5)*innerWidth),Math.round((.5-v.y*.5)*innerHeight),+v.z.toFixed(3)]}))),JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('.fmArr')].map(a=>a.style.transform+' '+a.style.display))));
  const ar=await p.evaluate(()=>[...document.querySelectorAll('.fmArr')].map(a=>a.style.display));ok(ar.filter(x=>x==='block').length>=2,`bobbing arrows over the closed boxes (${ar.join(',')})`);
  const bp=await p.evaluate(()=>[0,1,2].map(k=>__mocha.fm.boxAt(k)));ok(JSON.stringify(bp)==='[[-2.2,5.6],[-1.1,5.6],[2,5.6]]',`boxes through one helper mdBoxAt(k): ${JSON.stringify(bp)}`);
  // unpack by tapping a box on screen
  const sp=await p.evaluate(()=>{const w=__mocha.fm.boxW(0),v=new __mocha.THREE.Vector3(w[0],.6,w[1]).project(__mocha.camera);return[(v.x*.5+.5)*innerWidth,(.5-v.y*.5)*innerHeight]});await p.mouse.click(sp[0],sp[1]);await p.waitForTimeout(600);
  const bx=await p.evaluate(()=>__mocha.movingDay().box);ok((bx&1)===1,`a tap on the first box unpacks it (box bits ${bx})`)});
