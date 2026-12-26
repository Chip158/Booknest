// ==== V23 SPEED ==== what comes first. (1) Behind the opening picture only that is built which stands in the first view: he opens above the town, so the living room of Mocha is not made ready for nobody, and no picture is drawn that nobody sees.
// (2) Everything that is built afterwards waits in ONE row (lateGo): the most important piece first, never more than a small share of a picture, instead of nine builders who all took their slice at the same moment
function lateGo(k,f,ms){const L=lateGo;L.Q.set(k,[f,ms>90?performance.now()+ms:0]);if(!L.on){L.on=1;L.to(0)}}
lateGo.Q=new Map();lateGo.on=0;lateGo.log={};lateGo.mx=0;lateGo.op=0;
(()=>{const L=lateGo,Q=L.Q,LG=L.log,R=BOOT.R.setTimeout,ch=new MessageChannel(),to=L.to=n=>{if(n)R.call(window,pump,n);else ch.port2.postMessage(0)};let rt=0,rq=0,used=0,av=33,w0=0;
 const dst=(x,z)=>Math.hypot(at[0]-x,at[1]-z),at=[0,0];
 // who comes first: what makes every picture cheaper, then the houses, trees and landmarks by their distance, then pictures and rooms behind doors (indoors the rooms first)
 const PR={cloths:()=>-40,bake:()=>-20,fronts:()=>{const q=FRO.L[0],p=q&&byId[String(q[0]).split(':')[0]];return p?dst(p.x,p.z)-(p.w||0)/2:60},frost:()=>4,market:()=>{const d=dst(-34,-16);return d<60?d-20:d+60},land:()=>LM.dn!=null?LM.dn:90,gum:()=>{const d=dst(-32,6);return d<45?d:d+130},rooms:()=>IN.on?-30:150,walls:()=>IN.on?-25:130,inpx:()=>IN.on?-24:160,hall:()=>IN.on?-23:170,caboose:()=>dst(KPC.x,KPC.z)+10,lazy:()=>70};
 L.share=.25;
 function pump(){const now=performance.now();if(!Q.size){L.on=0;return}if(L.no){to(5);return}/* (tests) */
  if(BOOT.el&&!BOOT.dead){if(PF.busy||!BOOT.ms||!PF.rdy)w0=now;if(now-w0<9e3){to(60);return}}
  if(GOV.rafT!==rt){const d=GOV.rafT-rt;if(d>4&&rt)av+=(Math.min(d,1200)-av)*.3;rt=GOV.rafT;rq=now;used=0}else if(now-rq>Math.max(70,av*1.6)){used=0;rq=now}
  if(used>=Math.max(IN.on?7:5,Math.min(200,av*(av>45?.34:L.share)*(STICK.id===null&&!YOU.moving&&LMP.arr!==1?1.4:1)))){to(4);return}/* a slow phone gives a third of its time, else the houses would come too late; a little more while he stands still */
  const p=IN.on&&IN.P;at[0]=p?p.x:camS.mode==='walk'?YOU.x:camS.tx;at[1]=p?p.z:camS.mode==='walk'?YOU.z:camS.tz;
  let s=0;do{let b=null,m=1e9;for(const [k,q] of Q){if(q[1]>now)continue;let v=80;try{if(PR[k])v=PR[k]()}catch(e){}if(v<m){m=v;b=k}}if(!b){to(used?20:40);return}const f=Q.get(b)[0];Q.delete(b);const t=performance.now();try{f()}catch(e){console.warn('late',b,e)}const d=performance.now()-t,g=LG[b]||(LG[b]=[0,0,0,0]);g[0]++;g[1]+=d;if(d>g[2])g[2]=d;g[3]=Math.round(now);s+=d}while(s<(av>110?Math.min(80,av*.22):2.5)&&Q.size);/* where one picture takes a seventh of a second the browser gives us one turn a picture: then more in one turn */
  if(s>L.mx)L.mx=s;used+=s;if(Q.size)to(0);else L.on=0}
 ch.port1.onmessage=pump;
 // the opening may show the whole town: the brake of the far rule looks at the last six pictures and took the clock tower and the houses round the square away for two seconds when the first one was a little too full
 {let m=null,lt=0;V21.tick.push(()=>{let F;try{F=FAR}catch(e){return}const o=LMP.arr===1;if(o&&!lt&&BOOT.shown&&LUM.t1){lt=1;LUM.t1-=1400}/* the light on the ground is there from the first picture, it does not come up */if(o&&!m){m=F.max;F.max=[360,430]}else if(!o&&m){F.max=m;m=null;if(F.free)F.free()/* the far shapes seen from above give their memory on the chip back */}})}
 // what is far away and was not drawn for twenty seconds gives its memory on the chip back, once a minute (the page keeps every shape: it comes back by itself when it is seen)
 LIFE.every(()=>{try{if(!IN.on&&!FAR.on&&!FAR.fly&&LMP.arr!==1)FAR.free()}catch(e){}},6e4);
 // he leaves a room behind the opening picture (the lamp takes the start outdoors): there is no fade to wait for
 {const f=inStart;inStart=function(pid,who,d,dir,o){if(BOOT.el&&dir==='out'&&o&&o.fade===false&&IN.ph==='hold')IN.ph='idle';return f.apply(this,arguments)}}
 // ---- "How is your phone doing" in the settings: pictures a second right now and in the last flight, whether the sound is on, what the town gave up to keep up. For one photo of the page
 {const N={2:'less grass',3:'smaller fireworks',3.5:'light in rooms moves slower',4:'fine leaves only near you',5:'people far away move less',5.5:'no light through windows',6:'shorter view from the plane'},B=[];let l0=0,F=null;L.fly=0;L.fps=()=>{let t=0;for(const d of B)t+=d;return t>300?Math.round(B.length*1e3/t):0};
  V21.tick.push(()=>{const n=GOV.rafT,d=n-l0;l0=n;if(!(d>3&&d<1500))return;B.push(d);if(B.length>90)B.shift();let f=0;try{f=OTR.F.on&&OTR.F.fl}catch(e){}if(f){F=F||{n:0,t:0};F.n++;F.t+=d;if(F.t>3e3)L.fly=Math.round(F.n*1e3/F.t)}else F=null});
  const snd=()=>{const m=SET.snd&&SET.snd.mode,c=AUD.c;return m==='muted'?'off (you switched it off)':!c?'waits for your first tap':c.state==='running'?m==='quiet'?'on, quiet':'on':'asleep, tap once'};
  const gave=()=>{const o=[];try{if(LUM.slow)o.push('the soft glow');o.push(...LKX.down.slice().sort((a,b)=>(a.at||6)-(b.at||6)).slice(0,LKX.dn).map(f=>N[f.at||6]||'small things'))}catch(e){}if(ADAPT.drops)o.push('a softer picture');if((TIER.n===0||TIER.lowS)&&!SET.saver)o.push('sun shadows');return [...new Set(o)].join(', ')||'nothing'};
  L.facts=()=>{const f=L.fps(),A=[['Pictures, right now',f?f+' a second':'not measured yet'],['Pictures, last flight',L.fly?L.fly+' a second':'no flight yet']];try{A.push(['Sound',snd()],['Given up to keep pace',gave()])}catch(e){}return A}}
 const G=FSTA_(),khr=()=>!!renderer.getContext().getExtension('KHR_parallel_shader_compile');function FSTA_(){try{return FSTA.log}catch(e){return{}}}
 const F=new THREE.Frustum(),S3=new THREE.Sphere(),lens=()=>{try{const o=LMP.arr===1&&LMP.L;if(o&&!IN.on){camera.position.set(o[0],o[1],o[2]);camera.lookAt(o[3],o[4],o[5]);camera.fov=innerWidth>innerHeight?Math.min(o[6],40):o[6];camera.updateProjectionMatrix()}}catch(e){}camera.updateMatrixWorld();F.setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));F.flat=1};
 const inV=(x,z,r,h)=>{S3.center.set(x,h/2,z);S3.radius=r;return F.intersectsSphere(S3)?Math.max(4,Math.hypot(x-camera.position.x,z-camera.position.z)-r)/Math.max(3,r):0};// 0 = not in the picture, else small = large in the picture
 const place=p=>p?inV(p.x,p.z,Math.max(p.w||6,p.d||6)*.6,p.h||6):0;
 // the pieces of the first view, largest first, at most ms of work
 const first=function*(op,ms){const t0=performance.now();let w=0;const D=id=>byId[String(id).split(':')[0]],A=FRO.L,k=new Map();
  A.forEach((q,i)=>{const p=D(q[0]),v=op?place(p)*(p&&p.id==='market'?.2:1):p?Math.max(.01,Math.hypot(p.x-camS.tx,p.z-camS.tz)-(p.w||0)/2):0;k.set(q,[v&&(op||v<60)?v:1e4+(p?Math.hypot(p.x-YOU.x,p.z-YOU.z):999),i])});A.sort((a,b)=>k.get(a)[0]-k.get(b)[0]||k.get(a)[1]-k.get(b)[1]);
  const nx=FRO.next;FRO.next=null;try{while(A.length&&(k.get(A[0])||[0])[0]<1e4&&(w<ms||op&&performance.now()-t0<2600/* a busy or slow machine used the work up after three houses, and the town began as empty white lots: as long as the lamp waited for roofs and names before */)){const t=performance.now();FRO.st(1);w+=performance.now()-t;yield}}finally{FRO.next=nx}G.fr=Math.round(performance.now()-t0);
  if(op){const w0=performance.now();while(Q.has('walls')&&performance.now()-w0<900){const f=Q.get('walls')[0];Q.delete('walls');f();yield}G.wa=Math.round(performance.now()-t0)}/* shingles, bricks and boards are seen from above */
  if(op){const Z=pxLazy.L||[],w0=performance.now();while(Z.length&&performance.now()-w0<700){Z.shift()();yield}G.lz=Math.round(performance.now()-t0)}/* the waves: they lie on the sea and, small, on every wet street */
  try{if(!YLD.job&&!YLD.g&&ylDress()&&ylDress()!==YLD.key)YLD.start()}catch(e){}while(YLD.job){YLD.step(9);yield}G.yl=Math.round(performance.now()-t0);
  if(op){LM.seen=(n,W)=>inV(W[1],W[2],14+(W[4]||0),12);w=0;while(LM.Q.length&&(w<ms*.6||!(LM.parts.wheel&&LM.parts.wheelrot)&&performance.now()-t0<2600/* cabins in the sky without a wheel */)&&LM.st){const t=performance.now();if(!LM.st(1))break;w+=performance.now()-t;yield}LM.seen=LM.dn=null;G.lm=Math.round(performance.now()-t0)}};
 BOOT.late(()=>{let F0;try{F0=FSTA}catch(e){return}if(typeof F0!=='object'||!pfBakeG)return;khrV=()=>true;// before the first picture only people who can be seen get a body
  pfBoot=function*(){const WK=BOOT.WK||[];if(!BOOT.el||SET.slowStart){while(WK.length){WK.shift()();yield}PF.L=[];yield*pfInit();camera.updateMatrixWorld();yield*compG();yield*pfWarm();return}
   const t0=performance.now(),K=khr(),rm=IN.on?IN.pid:'',op=!rm&&typeof LMP==='object'&&LMP.arr===1?1:0;G.at=Math.round(t0-BOOT.t0);G.room=rm;G.op=op;L.op=1;lens();if(!rm)try{yield*first(op,op?420:900)}catch(e){G.err='first '+e.message;console.warn('first view',e)}G.first=Math.round(performance.now()-t0);
   PF.L=[];for(const p of PLACES)if(p.obj)PF.seen.add(p.obj);for(const g of [visitor,mocha,wObj,HOL.g,WORLD])if(g)PF.seen.add(g);
   const it=pfInit(),o=PLACES.slice(),A=PLACES.slice(),P=new Map(A.map(p=>{const d=Math.hypot(p.x-YOU.x,p.z-YOU.z)-(p.w||0)/2,v=op?place(p):0;return[p,p.id===rm?-99:op?(v?v:1e3+d):Math.hypot(p.x-camS.tx,p.z-camS.tz)-(p.w||0)/2]})),n=rm?1:A.filter(p=>P.get(p)<(op?1e3:55)).length;A.sort((a,b)=>P.get(a)-P.get(b));
   const put=B=>PLACES.splice(0,PLACES.length,...B);let i=0,r;
   put(A);try{while(!(r=it.next()).done){if(++i>=n)break;put(o);yield;put(A)}}finally{put(o)}G.n=n;G.near=Math.round(performance.now()-t0);PF.scan=performance.now()+9e3;
   // the small door of number 13 used to pop into the living room two seconds after the first picture
   if(rm==='home'&&typeof drBuild==='function'&&typeof V2D==='object')for(let k=0;k<2&&!V2D.g&&(V2D.bn|0)<2;k++){try{drBuild()}catch(e){console.warn('door',e)}yield}
   const kick=()=>compG(null,null,null,null,1),V=[];lens();pfSync();scene.updateMatrixWorld();PF.rn=1;scene.traverseVisible(q=>{if((q.isMesh||q.isSprite||q.isPoints)&&q.material&&q.layers.test(camera.layers)&&(!q.frustumCulled||q.isSprite||F.intersectsObject(q)))V.push(q)});PF.rn=0;G.v=V.length;
   if(!op&&(rm!=='home'&&rm!=='cabin'||V.some(q=>q.isSkinnedMesh)))while(WK.length){WK.shift()();yield}
   G.kick=Math.round(performance.now()-t0);yield*compG([{traverse:f=>V.forEach(f)}]);G.comp=Math.round(performance.now()-t0);yield*pfWarm();G.warm=Math.round(performance.now()-t0);
   const g=(function*(){if(K)yield*kick();let r1=r;while(!r1.done){const s=PLACES.slice();put(A);PF.defer=1;try{r1=it.next()}finally{PF.defer=0;put(s)}yield}
    const V=new THREE.Vector3(),d=new Map(PF.Q.map(q=>{const o=q.idn?q.src[0]:q.root;let x;if(q.idn){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();x=V.copy(o.geometry.boundingSphere.center)}else x=o.getWorldPosition(V);return[q,Math.hypot(x.x-YOU.x,x.z-YOU.z)]}));PF.Q.sort((a,b)=>d.get(a)-d.get(b));
    while(PF.Q.length){if(PF.job){yield'w';continue}const q=PF.Q.shift();if(yield*pfBakeG(q)){if(q.gain<1&&!q.idn){for(const m of q.mesh){q.root.remove(m);m.geometry.dispose()}}else PF.L.push(q)}yield}
    PF.scan=performance.now()+2500;G.rest=Math.round(performance.now()-t0);yield*compG();G.all=Math.round(performance.now()-t0)})();
   const run=()=>{const t=performance.now();let r;try{do r=g.next();while(!r.done&&r.value!=='w'&&performance.now()-t<3)}catch(e){r={done:true};G.err=String(e&&e.message||e)}if(!r.done)lateGo('bake',run,r.value==='w'?95:0);else F0.done=1};lateGo('bake',run)}})})();
// ==== V23 SPEED END ====
