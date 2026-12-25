const fs=require('fs');(0,eval)(fs.readFileSync('pre.js','utf8'));(0,eval)(fs.readFileSync('lens.js','utf8'));await place(ev,step);await lensOn(ev);
log(await ev("JSON.stringify([camera.fov,camera.near,camera.far,STYLE.fovK,byId.cabin.x,byId.cabin.z,byId.cabin.w,byId.cabin.d,CB.lv,byId.home.x,byId.home.z,visitor.scale.y,mocha.scale.y,TIER.n,renderer.getPixelRatio()])"));
await ev("__LMP.start();1");await step(6);await ev("__LMP.sp=0;{const f=moPose;moPose=function(){const r=f.apply(this,arguments);if(window.zm){mocha.position.set(zm[0],mocha.position.y,zm[1]);mocha.rotation.y=zm[2];body.rotation.x=zm[3]}return r}}1");
// he and Mocha behind the post, left and right of it, looking up at the lamp
const a=.9,rx=Math.cos(a),rz=-Math.sin(a),fx=-Math.sin(a),fz=-Math.cos(a);const at=(r,f)=>[44+rx*r+fx*f,63.6+rz*r+fz*f];
const Y=at(.72,.75),M=at(-.8,.9);const ya=p=>Math.atan2(44-p[0],63.6-p[1]);
await ev(`YOU.x=${Y[0]};YOU.z=${Y[1]};YOU.yaw=${ya(Y)}+.25;Y18.g=null;zm=[${M[0]},${M[1]},${ya(M)}-.1,-.28];1`);
await ev("BDY.HB.lmpu={d:99,a:0,f(o,t,e,l){o.hp-=.42*e;o.cp-=.08*e;o.gy=.7*e;o.brow='up'}};BDY.do(visitor,'lmpu');1");
await ev("__LMP.t=.9;1");
const C=[[5.6,1.5,3.35,46],[5.6,1.2,3.4,50],[4.6,1.3,3.3,58],[6.8,1.7,3.3,40]];
for(const [d,h,ly,f] of C){await ev(`zl=[${44-fx*d},${h},${63.6-fz*d},44,${ly},63.6,${f}];1`);await step(8);log(await shot('v'),await cost(),JSON.stringify(await prj(ev,44,4.8,63.6)))}
