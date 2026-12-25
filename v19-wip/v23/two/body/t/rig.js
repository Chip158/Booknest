// film rig: node: run({dir,hour,date,save,layer},async R=>{...}). The game's clock is pushed by hand in steps of 1/60 s; pictures are taken from the canvas into strips.
const {open}=require('./lib2');const fs=require('fs');const S='/tmp/claude-0/s/506499491324/scratchpad/';
const s14=JSON.parse(fs.readFileSync(S+'wt-feat/harness-bundle-v19/round2/tests/feel3/save14.json','utf8'));const SV=s14.state?JSON.parse(s14.state):s14;
exports.S=S;exports.run=async(o,fn)=>{const dir=o.dir||process.env.DIR||S+'v23/test';const h=await open({dir,hour:o.hour,date:o.date,w:o.w||360,h:o.h||480,dsf:o.dsf||1.5,save:o.save===null?null:(o.save||SV)});
const ev=x=>h.p.evaluate(async z=>{try{const r=await window.__ev(z);return typeof r==='string'?r:JSON.stringify(r)}catch(e){return 'ERR '+e.message+(e.stack||'').slice(0,400)}},x);
try{await h.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:150000});await h.p.waitForFunction(()=>{try{return window.__ev('!BOOT.el&&!PF.busy')}catch(e){return false}},null,{timeout:200000,polling:400});await h.p.waitForTimeout(o.wait||2500);
await ev(`DOR.slow=9;DOR.day=dkey(Date.now());try{dorEnd()}catch(e){}F6.on&&f6Close();F6.pend=0;f6Due=()=>false;setCamMode('walk');1`);await h.p.waitForTimeout(1500);
console.log('init',await ev(`cancelAnimationFrame(GOV.rq);window.raf0=window.requestAnimationFrame.bind(window);window.__rq=[];window.requestAnimationFrame=f=>{if(!/GOV\\.rq/.test(String(f).slice(0,120)))window.__rq.push(f);return 1};window.__flush=()=>{const q=window.__rq.splice(0),t=performance.now();for(const f of q)try{f(t)}catch(e){console.error('raf '+e.message)}};window.dr=0;UIQ.render=()=>!!window.dr;window.PCN=0;{const f=fsRender;fsRender=function(){if(window.dr)PCN++;return f.apply(this,arguments)}}GOV.fps=()=>60;UIQ.fps=()=>60;
window.FC=null;window.FV=0;{const f=fsBend;fsBend=function(){const r=f.apply(this,arguments);if(!FC&&FV){camera.fov=FV;FV=0;camera.updateProjectionMatrix()}if(FC){if(!FV)FV=camera.fov;const q=FC();camera.near=.2;V2N.value=.2;camera.position.set(q[0],q[1],q[2]);camera.lookAt(q[3],q[4],q[5]);camera.fov=q[6]||30;camera.updateProjectionMatrix();camera.updateMatrixWorld();skyDome.position.copy(camera.position)}return r}}
window.stp=(n,each)=>{for(let i=0;i<n;i++){window.__add+=16.7;const now=performance.now();last=now-16.7;lastInput=Date.now();if(each)each(i);try{EYE.rest.idle=0}catch(e){}frame(now);window.__flush()}return 1};
// draw one picture into the strip: cell size cw x ch, crop centred
window.STR=null;window.strip=(n,cw,ch,cols)=>{const c=document.createElement('canvas');cols=cols||n;c.width=cw*cols;c.height=ch*Math.ceil(n/cols);STR={c,g:c.getContext('2d'),cw,ch,cols,i:0}};
window.snap=(lab)=>{const S=STR,d=renderer.domElement,k=Math.max(S.cw/d.width,S.ch/d.height),w=S.cw/k,h=S.ch/k,x=(S.i%S.cols)*S.cw,y=Math.floor(S.i/S.cols)*S.ch;S.g.drawImage(d,(d.width-w)/2,(d.height-h)/2,w,h,x,y,S.cw,S.ch);if(lab){S.g.font='12px sans-serif';S.g.fillStyle='#fff';S.g.strokeStyle='#000';S.g.lineWidth=3;S.g.strokeText(lab,x+4,y+14);S.g.fillText(lab,x+4,y+14)}S.i++};
// film: n pictures, every k steps
window.pic1=()=>new Promise((r,x)=>raf0(()=>{try{const n=PCN;window.dr=1;stp(1,window.EA);window.dr=0;if(PCN===n)window.NOPIC=(window.NOPIC||0)+1;r(1)}catch(e){x(e)}}));window.settle=async(n)=>{for(let i=0;i<(n||3);i++){await pic1();await new Promise(r=>setTimeout(r,30))}return 1};
window.film=async(n,k,cw,ch,cols,each,labf)=>{strip(n,cw,ch,cols);let q=0;window.EA=each?()=>each(q++):null;for(let i=0;i<n;i++){if(k>1)stp(k-1,window.EA);await pic1();snap(labf?labf(i):'')}window.EA=null;return STR.c.toDataURL('image/jpeg',.9)};1`));
const film=async(name,code,q)=>{const {n,k,cw,ch,cols}=q,D=fs.mkdtempSync('/dev/shm/body-tmp-');if(!q.ui)await h.p.addStyleTag({content:'body.noui>*:not(canvas){visibility:hidden!important}'});await h.p.evaluate(u=>document.body.classList.toggle('noui',!u),!!q.ui);const r0=await ev(code||'1');if(/^ERR/.test(r0))console.log(name,r0);await ev(`window.EQ=0;window.EA=${q.each?'()=>('+q.each+')(EQ++)':'null'};1`);
for(let i=0;i<n;i++){const r=await ev(`(async()=>{if(${k}>1)stp(${k-1},window.EA);await pic1();return 1})()`);if(/^ERR/.test(r)){console.log(r);break}await h.p.evaluate(()=>new Promise(r=>raf0(()=>raf0(()=>r(1)))));await h.p.screenshot({path:D+'/'+String(i).padStart(3,'0')+'.png',timeout:120000})}
require('child_process').execFileSync('python3',['-c',`
import sys,glob
from PIL import Image
D,out,cw,ch,cols=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
L=sorted(glob.glob(D+'/*.png'));o=Image.new('RGB',(cw*cols,ch*-(-len(L)//cols)))
for i,f in enumerate(L):
    m=Image.open(f).convert('RGB');k=max(cw/m.width,ch/m.height);w,h=cw/k,ch/k;x,y=max(0,(m.width-w)/2),max(0,(m.height-h)/2);o.paste(m.resize((cw,ch),Image.LANCZOS,(x,y,min(m.width,x+w),min(m.height,y+h))),((i%cols)*cw,(i//cols)*ch))
o.save(out,quality=90)`,D,name,cw,ch,cols||n]);fs.rmSync(D,{recursive:true,force:true});console.log('saved',name)};
if(o.layer)for(const f of [].concat(o.layer))console.log('layer',f,await ev(fs.readFileSync(f,'utf8')+';1'));
await fn({ev,film,p:h.p,h});console.log('nopic',await ev('window.NOPIC||0'),'err',await ev('String(FL.err)+" "+(GOV.err||"")+" "+JSON.stringify(GOV.fails||0)'),h.errs.length,h.errs.slice(0,4).join(' | '))}catch(e){console.log('FAIL',e.message.slice(0,600))}finally{await h.close()}};
