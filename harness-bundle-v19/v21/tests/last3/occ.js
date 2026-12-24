window.OX=[-43,-39,-34.5,-30,-25.5,-21,-16.5];window.OZ=[19,24,30,36,42,48];window.OY=[2.2,4.8];window.ON=6;(async()=>{const R=renderer,gl=R.getContext(),orig=R.renderBufferDirect;const M=new Map();let q=null,seen=null;
const xs=window.OX||[-42,-36,-30,-24,-18],zs=window.OZ||[20,28,38,47],ys=window.OY||[2.4,4.6];const nY=window.ON||8;
let id=0;const key=o=>o.uuid;const tgt=()=>TIER.rt||rt;
let nc=0;for(const x of xs)for(const z of zs)for(const y of ys){for(let k=0;k<nY;k++){const a=k/nY*6.2832;window.__cp=[x,y,z];window.__ct=[x+Math.sin(a)*10,y+.6,z+Math.cos(a)*10];
 const L=[];bendCull=true;R.setRenderTarget(tgt());R.autoClear=true;R.render(scene,camera);R.autoClear=false;const sa=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;
 R.renderBufferDirect=function(c,s,g,m,o,gr){if(c!==camera||!g.boundingSphere||o.isSkinnedMesh)return orig.apply(this,arguments);const qq=gl.createQuery();gl.beginQuery(gl.ANY_SAMPLES_PASSED,qq);orig.apply(this,arguments);gl.endQuery(gl.ANY_SAMPLES_PASSED);L.push([o,qq])};
 R.render(scene,camera);R.renderBufferDirect=orig;R.autoClear=true;R.shadowMap.autoUpdate=sa;bendCull=false;R.setRenderTarget(null);gl.flush();
 await new Promise(r=>setTimeout(r,30));nc++;
 for(const [o,qq] of L){let t=0;while(!gl.getQueryParameter(qq,gl.QUERY_RESULT_AVAILABLE)&&t++<100)await new Promise(r=>setTimeout(r,10));const v=gl.getQueryParameter(qq,gl.QUERY_RESULT);gl.deleteQuery(qq);const e=M.get(o)||[0,0,[]];e[0]++;if(v){e[1]++;if(e[2].length<4)e[2].push([x,y,z,k].join())}M.set(o,e)}}}
const out=[];M.forEach((e,o)=>{if(o.isInstancedMesh)return;const g=o.geometry,n=(g.index?g.index.count:g.attributes.position.count)/3;const c=g.boundingSphere.center.clone().applyMatrix4(o.matrixWorld);const d=Math.hypot(c.x+30,c.z-33);if(d<22||!o.parent||!(o.parent===WORLD||o.parent.parent===WORLD))return;let p=o,ch=[];while(p&&p!==scene){ch.push(p.name||p.type);p=p.parent}out.push([e[1]/e[0],Math.round(n),e[0],e[1],(o.userData.batch||'')+' '+(o.userData.cell||''),ch.join('<'),[c.x,c.y,c.z,g.boundingSphere.radius].map(Math.round).join(),e[2].join(' ; ')].join(' | '))});
window.__cp=null;return 'cams '+nc+'\n'+out.sort((a,b)=>parseFloat(a)-parseFloat(b)).join('\n')})()
