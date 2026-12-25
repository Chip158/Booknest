// look.js : free lens on the promenade (or AT=x,z) half a minute before midnight. POSES='[[px,py,pz,lx,ly,lz,fov],...]' ; DIMN=n first shows the town with n parts dark
const fs=require('fs');module.exports=async({ev,p,shot})=>{
await ev("window.zl=null;{const f=placeCam;placeCam=function(dt){const r=f.apply(this,arguments);const o=window.zl;if(o){const V=camera.position;const dx=o[0]-o[3],dy=o[1]-o[4],dz=o[2]-o[5],d=Math.hypot(dx,dy,dz);camS.tx=o[3];camS.ty=o[4];camS.tz=o[5];camS.yaw=Math.atan2(dx,dz);camS.pitch=Math.asin(dy/d);camS.dist=d/(STYLE.fovK||1);CTL.h=camS.yaw;V.set(o[0],o[1],o[2]);camera.lookAt(o[3],o[4],o[5]);camera.fov=o[6]||46;camera.near=o[7]||.3;camera.updateProjectionMatrix();camera.updateMatrixWorld();skyDome.position.copy(V)}return r}}1");
const [x,z]=(process.env.AT||'-57.2,-1.6').split(',').map(Number);
const mo="G.act=null;G.mode='idle';G.timer=900;G.target=null;mocha.visible=true;G.sleep=false;S.lmp=[6,dkey(Date.now()-18e6)];try{__LMP.un=0}catch(e){}";
await p.waitForTimeout(3000);await ev("__vt.go();1");await ev(`setCamMode('walk');YOU.x=${x};YOU.z=${z};__mocha.you(${x},${z});CTL.h=camS.yaw=1.57;${mo};G.x=${x}-.1;G.z=${z}-1.2;1`);
const now=+await ev("Date.now()"),to=+await ev("+new Date(2027,0,1)");await ev(`__vt.jump(${to-now-60000});1`);
const steps=async n=>{await p.evaluate(n=>{window.__sk=1;for(let i=0;i<n;i++)window.__vt.step(66);window.__sk=0},n)};
await ev("window.__sk=0;{const f=fsRender;fsRender=function(){if(window.__sk)return;return f.apply(this,arguments)}}1");await steps(+process.env.PRE||450);
await ev("__FAR.on=1;YR.ny.cam=null;document.body.classList.add('yrcine');1");
const P=JSON.parse(process.env.PF?fs.readFileSync(process.env.PF,'utf8'):process.env.POSES||'[]');let k=0;for(const q of P){let n=null;if(Array.isArray(q[0])){n=q[1]}const o=n==null?q:q[0];await ev(`window.zl=${JSON.stringify(o)};${n==null?'':typeof n==='string'?`__LMP.dim(${n});`:''}1`);await steps(n==null?1:14);await p.evaluate(()=>{for(let i=0;i<3;i++)window.__vt.step(20)});await p.waitForTimeout(90);await shot('L'+String(k).padStart(2,'0'));console.log(k++,JSON.stringify(q).slice(0,90),await ev("(()=>{const r=polMeasure();return [YR.ny.s&&YR.ny.s.toFixed(1),r.draws,Math.round(r.tris/1e3)].join()})()"))}
console.log(await ev("[YR.ny.err,YR.fw.err||0,camera.fov,LENS.fs]"))};
