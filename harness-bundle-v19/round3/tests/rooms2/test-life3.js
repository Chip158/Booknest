// LIFE-3 measurements on one build (node test-life3.js <index.html|before.html> <tag>): two opens (13:00 and 19:00, fresh save, 390x844).
// Writes /tmp/r3/b/work/m-<tag>.json and the first-frame room shots /tmp/r3/b/work/m-<tag>-<pid>.png; judge.py turns both builds into PASS/FAIL per Accept line.
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const fs=require('fs');const file=process.argv[2]||'index.html',tag=process.argv[3]||'after',W='/tmp/r3/b/work';
const ROOMS=['home','neighbor','cafe','bookstore','library','thrift','grocery','petstore','records','nursery','studio','arcade','evergreen','lantern','cabin'];
const TRIM=['bookstore','neighbor','cafe','library','thrift'];
const HIDE='body *{visibility:hidden!important}canvas,#rsVig{visibility:visible!important}';
const boot=async(hour)=>{const o=await open({dir:'/tmp/r3/b',q:file,hour});const p=o.p;await p.waitForFunction(()=>window.__mocha&&window.__mocha.S&&window.__mocha.inside,null,{timeout:180000});await p.waitForTimeout(12000);
  await p.evaluate(css=>{const M=__mocha;try{if(M.r16){M.r16.done();M.S.r16=1}}catch(e){}try{M.f6&&M.f6.close()}catch(e){}try{M.prewarmNow()}catch(e){}const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    // in-page helpers
    window.__T={
     enter(pid){const M=__mocha;try{if(M.inside().on)M.inside.exit({fade:false})}catch(e){}M.inside.enter(pid,{fade:false});M.inside.tick(30,.05);return M.inside().on&&M.inside().pid===pid},
     walk(pid,lx,lz){const M=__mocha,P=M.byId[pid],c=Math.cos(P.ry),s=Math.sin(P.ry);M.inside.tapGo(P.x+lx*c+lz*s,P.z-lx*s+lz*c);M.inside.tick(260,.05);return M.inside().pid===pid},
     visible(o){for(let q=o;q;q=q.parent)if(!q.visible)return false;return true},
     local(P){const M=__mocha;P.obj.updateMatrixWorld(true);return new THREE.Matrix4().copy(P.obj.matrixWorld).invert()},
     // trim signature on hidden side walls: vertices of visible meshes (not the wall itself) inside the trim bands (wainscot cap, picture rail, crown) of a hidden wall,
     // plus visible thin high meshes standing against it (posters, frames)
     trim(pid){const M=__mocha,P=M.byId[pid],out={hidden:[],bandV:0,flat:[]};if(!P.walls)return out;const inv=__T.local(P),m=new THREE.Matrix4(),v=new THREE.Vector3(),B=new THREE.Box3(),xl=-P.w/2+.3,xr=P.w/2-.3,h=P.h;
      const wl=new Set(P.walls.slice(0,4).map(w=>w[0]));for(const [mesh,ax,sg] of P.walls.slice(0,3)){if(ax!=='x'||mesh.visible)continue;out.hidden.push(sg);
       P.obj.traverse(o=>{if(!o.isMesh||wl.has(o)||!__T.visible(o))return;const g=o.geometry,pa=g.attributes.position;if(!pa)return;m.multiplyMatrices(inv,o.matrixWorld);
        if(!o.isInstancedMesh){if(!g.boundingBox)g.computeBoundingBox();B.copy(g.boundingBox).applyMatrix4(m);const dx=B.max.x-B.min.x,d0=sg<0?B.min.x-xl:xr-B.max.x;if(dx<.35&&d0>-.05&&d0<.4&&B.min.y>.9&&B.max.y<h)out.flat.push(o.name||o.type)}
        let n=0;const drawn=__T.drawnVerts(o);for(let i=0;i<pa.count;i++){if(drawn&&!drawn[i])continue;v.fromBufferAttribute(pa,i).applyMatrix4(m);const d=sg<0?v.x-xl:xr-v.x;if(d<.04||d>.27||v.z<-P.d/2+.75)continue;const y=v.y;if((y>1.47&&y<1.62)||(y>4.55&&y<4.67)||(y>h-.34&&y<h-.01))n++}out.bandV+=n})}return out},
     // round 3: per-vertex 'drawn' mask for multi-material meshes (null = all drawn)
     drawnVerts(o){const g=o.geometry,M=o.material;if(!Array.isArray(M)||!g.groups||!g.groups.length)return null;const pa=g.attributes.position,I=g.index,d=new Uint8Array(pa.count);for(const gr of g.groups){const mt=M[gr.materialIndex];if(!mt||mt.visible===false)continue;for(let j=gr.start;j<gr.start+gr.count&&j<(I?I.count:pa.count);j++)d[I?I.getX(j):j]=1}return d},
     // bare wall spans in the current frame: columns every .25 along back/left/right walls at y 2.2/3.2/4.2; a column is bare if every in-frame sample sees the wall first
     bare(pid){const M=__mocha,P=M.byId[pid],cam=M.camera;cam.updateMatrixWorld();if(!P.w)return null;const xl=-P.w/2+.3,xr=P.w/2-.3,zb=-P.d/2+.3,zf=P.d/2-.3,c=Math.cos(P.ry),s=Math.sin(P.ry),ray=new THREE.Raycaster(),v=new THREE.Vector3(),d=new THREE.Vector3(),fy=P.kind==='home'?.4:0;
      const walls=[];if(P.walls){for(const [mesh,ax,sg] of P.walls.slice(0,3)){walls.push([ax==='z'?'back':sg<0?'left':'right',mesh.visible])}}else walls.push(['back',true],['left',true],['right',true]);
      const objs=[];P.obj.traverse(o=>{if(o.isMesh&&__T.visible(o))objs.push(o)});const res={};
      for(const [side,vis] of walls){if(!vis)continue;const span=side==='back'?[xl,xr]:[zb,zf];let run=0,best=0,cols=0,bareCols=0,bu=null;
       for(let u=span[0]+.125;u<span[1];u+=.25){let inF=0,bare=0;for(const y of [2.2,3.2,4.2]){if(y>P.h-.3)continue;const lx=side==='back'?u:side==='left'?xl+.004:xr-.004,lz=side==='back'?zb+.004:u;
         v.set(P.x+lx*c+lz*s,y+fy,P.z-lx*s+lz*c);const q=v.clone().project(cam);if(Math.abs(q.x)>1||Math.abs(q.y)>1||q.z>1)continue;inF++;d.copy(v).sub(cam.position);const L=d.length();ray.set(cam.position,d.normalize());ray.far=L-.009;ray.near=.05;
         const hit=ray.intersectObjects(objs,false).find(h=>h.object.visible&&!(h.object.material&&h.object.material.transparent&&h.object.material.opacity<.5));if(!hit)bare++}
        if(!inF){run=0;continue}cols++;if(bare===inF){bareCols++;run++;if(run>best){best=run;bu=u}}else run=0}
       res[side]={longest:+(best*.25).toFixed(2),cols,bareCols,end:bu==null?null:+bu.toFixed(2)}}return res},
     draws(){const M=__mocha;const a=[];return M.drawCalls()},
     tex(){const M=__mocha,seen=new Map(),add=t=>{if(!t||!t.isTexture||seen.has(t.uuid))return;const im=t.image;if(!im||!im.width)return;const mip=t.generateMipmaps!==false&&t.minFilter!==THREE.LinearFilter&&t.minFilter!==THREE.NearestFilter;seen.set(t.uuid,im.width*im.height*4*(mip?4/3:1))};
      const mat=m=>{if(!m)return;for(const m2 of Array.isArray(m)?m:[m])for(const k of ['map','emissiveMap','gradientMap','alphaMap','normalMap','aoMap','lightMap'])add(m2[k]);if(m.uniforms)for(const k in m.uniforms)add(m.uniforms[k].value)};
      const walk=o=>o.traverse(q=>{if(q.material)mat(q.material)});walk(M.scene);for(const id in M.byId){const P=M.byId[id];if(P&&P.obj)walk(P.obj)}let b=0;seen.forEach(x=>b+=x);return{n:seen.size,mb:+(b/1048576).toFixed(3),gpu:M.renderer.info.memory.textures}},
     glows(pid){const M=__mocha,P=M.byId[pid],c=Math.cos(P.ry),s=Math.sin(P.ry),hw=P.w/2,hd=P.d/2,out=[];let night=0;
      M.scene.traverse(o=>{if(!o.visible)return;const g=o.geometry;if(!g||!g.attributes.galpha)return;const A=g.attributes.galpha,K=g.attributes.gnight,pos=g.attributes.ipos||g.attributes.position,n=o.isInstancedMesh?o.count:(g.attributes.ipos?(g.instanceCount||A.count):Math.min(A.count,g.drawRange.count));
        const un=o.material&&o.material.uniforms&&o.material.uniforms.uNight?o.material.uniforms.uNight.value:0;night=un;
        for(let i=0;i<n;i++){const a=A.getX(i)*(K&&K.getX(i)?(.15+un*.85):1);if(a<.003)continue;const qx=pos.getX(i)-P.x,qz=pos.getZ(i)-P.z,lx=qx*c-qz*s,lz=qx*s+qz*c;
         if(Math.abs(lx)<=hw+.5&&Math.abs(lz)<=hd+.5&&(Math.abs(lx)>hw||Math.abs(lz)>hd))out.push([+lx.toFixed(2),+pos.getY(i).toFixed(2),+lz.toFixed(2),+a.toFixed(2),o.isInstancedMesh||g.attributes.ipos?'inst':'pts'])}});
      return{outside:out,night:+night.toFixed(2),rect:[hw,hd]}}}},HIDE);return o};
(async()=>{const R={file,tag,rooms:{},trim:{},glow:{}};
 // ---- open 1: 13:00 ----
 let o=await boot(13),p=o.p;
 R.prog0=await p.evaluate(()=>({n:__mocha.programs().n,pw:__mocha.prewarm()}));R.tex0=await p.evaluate(()=>__T.tex());
 for(const pid of (process.env.TRIM_ONLY?[]:ROOMS)){try{const ok=await p.evaluate(pid=>__T.enter(pid),pid);await p.waitForTimeout(2600);
   const r=await p.evaluate(pid=>{const a=[];for(let i=0;i<1;i++)a.push(__mocha.drawCalls());return{d:a[0],bare:__T.bare(pid),walls:__mocha.inside().walls,l3:__mocha.life3?__mocha.life3().patchCol:null}},pid);
   const ds=[r.d];for(let i=0;i<7;i++){await p.waitForTimeout(300);ds.push(await p.evaluate(()=>__mocha.drawCalls()))}
   await p.screenshot({path:`${W}/m-${tag}-${pid}.png`});
   // two more stand spots for draws
   const P=await p.evaluate(pid=>{const P=__mocha.byId[pid];return{w:P.w||10,d:P.d||10}},pid);
   for(const [lx,lz] of [[-P.w/2+1.6,-P.d/2+1.8],[P.w/2-1.6,0]]){if(pid==='cabin')break;await p.evaluate(([pid,lx,lz])=>__T.walk(pid,lx,lz),[pid,lx,lz]);await p.waitForTimeout(800);for(let i=0;i<4;i++){await p.waitForTimeout(300);ds.push(await p.evaluate(()=>__mocha.drawCalls()))}}
   const so=ds.slice().sort((x,y)=>x-y);R.rooms[pid]={ok,draws:ds,max:Math.max(...ds),median:so[Math.floor(so.length/2)],bare:r.bare,walls:r.walls,patch:r.l3};console.log(pid,JSON.stringify(R.rooms[pid]))}catch(e){console.log('ERR room',pid,e.message)}}
 for(const pid of TRIM){try{await p.evaluate(pid=>__T.enter(pid),pid);const P=await p.evaluate(pid=>{const P=__mocha.byId[pid];return{w:P.w,d:P.d}},pid);const spots=[[0,1],[-P.w/2+1.3,0],[P.w/2-1.3,0],[-P.w/2+1.5,P.d/2-1.6],[P.w/2-1.5,-P.d/2+1.6]];R.trim[pid]=[];
   for(const [lx,lz] of spots){await p.evaluate(([pid,lx,lz])=>__T.walk(pid,lx,lz),[pid,lx,lz]);await p.waitForTimeout(600);for(const off of [0,-.5,.5]){await p.evaluate(off=>{const M=__mocha;window.__y0=M.cam().yaw;M.cam({yaw:window.__y0+off});M.inside.tick(3,.02)},off);await p.waitForTimeout(1500);const t=await p.evaluate(pid=>{const M=__mocha;const r=Object.assign(__T.trim(pid),{spot:M.inside().cam.target,yawOff:M.inside().cam.yawOff,walls:M.inside().walls});M.cam({yaw:window.__y0});M.inside.tick(3,.02);return r},pid);R.trim[pid].push(t)}}
   console.log('trim',pid,JSON.stringify(R.trim[pid]))}catch(e){console.log('ERR trim',pid,e.message)}}
 R.lint=await p.evaluate(()=>__mocha.layoutLint());
 R.prog1=await p.evaluate(()=>({n:__mocha.programs().n,pw:__mocha.prewarm(),lf:(()=>{try{return __mocha.lf()}catch(e){return null}})()}));R.tex1=await p.evaluate(()=>__T.tex());
 R.win=await p.evaluate(()=>{const M=__mocha;if(!M.life3)return null;__T.enter('home');const a=[];for(let i=0;i<40;i++)a.push(M.life3.draw());a.sort((x,y)=>x-y);return{median:a[20],max:a[39],state:M.life3().state,canvas:[128,192]}});
 R.errs1=o.errs.slice(0,8);await o.close();
 // ---- open 2: 19:00 glow points ----
 if(process.env.TRIM_ONLY){fs.writeFileSync(`${W}/m-${tag}-trim.json`,JSON.stringify(R,null,1));console.log('errs',JSON.stringify(R.errs1));return}
 o=await boot(19);p=o.p;
 for(const pid of ['neighbor','home']){try{await p.evaluate(pid=>__T.enter(pid),pid);await p.waitForTimeout(2500);R.glow[pid]=await p.evaluate(pid=>Object.assign(__T.glows(pid),{mask:__mocha.inside.mask().glow,nest:(()=>{try{return __mocha.S.v2fresh}catch(e){return null}})()}),pid);
   await p.screenshot({path:`${W}/m-${tag}-glow-${pid}.png`});console.log('glow',pid,JSON.stringify(R.glow[pid]))}catch(e){console.log('ERR glow',pid,e.message)}}
 R.errs2=o.errs.slice(0,8);await o.close();
 fs.writeFileSync(`${W}/m-${tag}.json`,JSON.stringify(R,null,1));console.log('errs',JSON.stringify(R.errs1),JSON.stringify(R.errs2))})().catch(e=>{console.error(e);process.exit(1)});
