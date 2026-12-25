// feel test bench: a clock I can stop. Frames are stepped at exactly 1/30 s, only the ones I want are drawn, so a slow machine still gives true film strips.
const {open}=require('./lib');const fs=require('fs');const S='/tmp/claude-0/s/506499491324/scratchpad/';
exports.save14=()=>{const s=JSON.parse(fs.readFileSync(S+'wt-feat/harness-bundle-v19/round2/tests/feel3/save14.json','utf8'));const v=s.state?JSON.parse(s.state):s;if(v.r16===0)v.r16=1;return v};
exports.start=async(o)=>exports.wrap(await open(Object.assign({w:390,h:844,dsf:1.5,q:''},o)),o);
exports.wrap=async(h,o)=>{const p=h.p;
 const ev=x=>p.evaluate(z=>{try{const r=window.__ev(z);return r&&typeof r==='object'?JSON.parse(JSON.stringify(r)):r}catch(e){return 'ERR '+e.message}},x);
 await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__ev,null,{timeout:150000});await p.waitForFunction(()=>{try{return window.__ev('PF.rdy==1&&!PF.busy&&!BOOT.el&&GFX.calls>0')}catch(e){return false}},null,{timeout:150000,polling:300});await p.waitForTimeout(o.wait||1500);
 await p.evaluate(()=>{const rAF=window.requestAnimationFrame.bind(window),caf=window.cancelAnimationFrame.bind(window),pn=performance.now.bind(performance);let vt=0,man=false,q=[],id=1e6,off=0;
  performance.now=()=>man?vt:pn()+off;window.requestAnimationFrame=cb=>{if(man){q.push([++id,cb]);return id}return rAF(t=>cb(performance.now()))};window.cancelAnimationFrame=i=>{if(i>1e6)q=q.filter(e=>e[0]!==i);else caf(i)};
  window.__man=on=>{if(on&&!man){vt=pn()+off;man=true}else if(!on&&man){off=vt-pn();man=false;const L=q;q=[];L.forEach(e=>window.requestAnimationFrame(e[1]))}};
  window.__step=(n,ms)=>{for(let i=0;i<n;i++){vt+=ms;const L=q;q=[];for(const e of L)e[1](vt)}return vt}});
 await ev("F6.on&&f6Close();F6.pend=0;f6Due=()=>false;window.__UR=UIQ.render.bind(UIQ);window.__draw=1;UIQ.render=function(a,b){return window.__draw?(__UR(a,b),true):false};1");
 const c=await p.context().newCDPSession(p);
 const X={h,p,ev,c,errs:h.errs,
  man:on=>p.evaluate(v=>window.__man(v),on),
  step:async(n,ms=1000/30)=>{for(let k=0;k<n;k+=30){await p.evaluate(([n,ms])=>{window.__draw=0;for(let i=0;i<n;i++)window.__step(1,ms)},[Math.min(30,n-k),ms])}},
  draw:async()=>{await p.evaluate(ms=>{window.__draw=1;window.__step(1,ms);window.__draw=0},1000/30)},
  shot:async f=>{await X.draw();await p.waitForTimeout(60);await p.screenshot({path:f,timeout:120000})},
  touch:async(type,pts)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map((q,i)=>({x:q[0],y:q[1],id:q[2]||i+1}))}),
  stick:async(dx,dy)=>{const x=82,y=740;if(!X.st){await X.touch('touchStart',[[x,y]]);X.st=1;await p.waitForTimeout(30)}await X.touch('touchMove',[[x+dx,y+dy]])},
  up:async()=>{await X.touch('touchEnd',[]);X.st=0},
  tapAt:async(x,y)=>{await p.touchscreen.tap(x,y)},
  tap:async sel=>{const b=await p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return r.width?[r.left+r.width/2,r.top+r.height/2]:null},sel);if(!b)return false;await p.touchscreen.tap(b[0],b[1]);return true},
  put:(x,z,yaw)=>ev(`IN.on;YOU.x=${x};YOU.z=${z};__mocha.you(${x},${z});YOU.yaw=${yaw};CTL.h=ctlN(${yaw}+Math.PI);camS.yaw=CTL.h;FL.snap=1;1`),
  close:()=>h.close()};return X};
