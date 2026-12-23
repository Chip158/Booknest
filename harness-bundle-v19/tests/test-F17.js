// F17: the postcard camera. Entries (you tab, sit view), clean viewfinder, 4 frames x 3 looks, 2x picture, album, save/share + press-and-hold, PHONE tier, no new program
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const dir=process.argv[2]||'/tmp/v19/trackR',shots=process.argv[3]||'';
(async()=>{const o=await open({dir,hour:+(process.env.H||15),w:+(process.env.W||390),h:+(process.env.HH||844),touch:(+(process.env.W||390))<700});const p=o.p;let fail=0;const ok=(c,m,x)=>{console.log((c?'PASS ':'FAIL ')+m,x!==undefined?JSON.stringify(x):'');if(!c)fail++};
await p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});await p.waitForTimeout(2500);
await p.evaluate(()=>{const m=__mocha;try{m.r16.done()}catch(e){}m.setCamMode('walk');m.r9.out();m.tier(1)});await p.waitForTimeout(9000);
const t0=await p.evaluate(()=>({tier:__mocha.tier(),pg:__mocha.programs().n}));console.log('INFO tier',JSON.stringify({n:t0.tier&&t0.tier.n,name:t0.tier&&t0.tier.name,pg:t0.pg}));
// the you-tab entry
let r=await p.evaluate(async()=>{const m=__mocha;m.openTab('you');await new Promise(r=>setTimeout(r,700));const b=document.querySelector('#r17Btn');if(!b)return{btn:false};b.click();await new Promise(r=>setTimeout(r,500));const op=id=>{const e=document.querySelector(id);return e?getComputedStyle(e).opacity:null};return{btn:true,st:m.r17.st(),dock:op('#dock'),top:op('#top'),panel:document.querySelector('#panel').classList.contains('hidden')}});
ok(r.btn&&r.st.on===1,'the you tab opens the postcard camera',r.st);ok(r.dock==='0'&&r.top==='0'&&r.panel,'the interface is hidden in the viewfinder',r);
if(shots)await p.screenshot({path:shots+'-vf.png'});
// a magenta test card over the whole screen behind the viewfinder controls: if any interface got into the picture it would show
await p.evaluate(()=>{const d=document.createElement('div');d.id='magenta';d.style.cssText='position:fixed;inset:0;z-index:69;background:#ff00ff;opacity:.9;pointer-events:none';document.body.appendChild(d)});
const res=[];const FR=['post','sq','tall','pol'];
for(let i=0;i<FR.length;i++){const fr=FR[i],look=(i%3)+1;const q=await p.evaluate(async([fr,look,i])=>{const m=__mocha;m.r17.set({fr,look,pose:i%4});await new Promise(r=>setTimeout(r,400));const a=m.r17.shot();if(!a)return{err:m.r17.st().err};
  const img=new Image();await new Promise(r=>{img.onload=r;img.src=m.r17.url()});const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d');g.drawImage(img,0,0);const D=g.getImageData(0,0,c.width,c.height).data,W=c.width,H=c.height;
  const strip=(x0,y0,w,h)=>{let n=0,blk=0,mag=0;for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++){const j=(y*W+x)*4,R=D[j],G=D[j+1],B=D[j+2];n++;if(Math.max(R,G,B)<14)blk++;if(R>200&&B>200&&G<90)mag++}return{blk:+(blk/n).toFixed(3),mag}};
  let mag=0;for(let y=0;y<H;y+=3)for(let x=0;x<W;x+=3){const j=(y*W+x)*4;if(D[j]>200&&D[j+2]>200&&D[j+1]<90)mag++}
  return{a,img:[W,H],edges:{top:strip(0,0,W,3),bot:strip(0,H-3,W,3),left:strip(0,0,3,H),right:strip(W-3,0,3,H)},mag,len:m.r17.url().length,card:!!document.querySelector('#r17res.on img')}},[fr,look,i]);
  res.push(q);if(q.err){ok(false,'shot '+fr,q);continue}
  const a=q.a,AS={post:1.5,sq:1,tall:9/19.5,pol:1}[fr];const ar=a.pw/a.ph;
  ok(Math.abs(ar-AS)/AS<.012,`${fr}: photo has the frame's shape`,{pw:a.pw,ph:a.ph,ar:+ar.toFixed(3)});
  ok(a.k>=2&&Math.abs(a.pw-Math.round(a.rect.w*a.k))<=1&&Math.abs(a.ph-Math.round(a.rect.h*a.k))<=1,`${fr}: drawn at ${a.k}x the frame (>= 2x)`,{rect:a.rect,k:a.k});
  ok(q.img[0]===a.w&&q.img[1]===a.h,`${fr}: saved image is the composed size`,{img:q.img,w:a.w,h:a.h});
  const e=q.edges;ok(e.top.blk<.2&&e.bot.blk<.2&&e.left.blk<.2&&e.right.blk<.2,`${fr}: no black bars`,e);
  ok(q.mag===0,`${fr}: no interface in the picture`,{mag:q.mag});ok(q.card,`${fr}: the picture card shows it`);
  if(shots&&i===0)await p.screenshot({path:shots+'-card.png'});
  await p.evaluate(()=>{const b=document.querySelector('#r17res [data-a="again"]');if(b)b.click()})}
await p.evaluate(()=>document.querySelector('#magenta').remove());
r=await p.evaluate(()=>({pg:__mocha.programs().n,album:__mocha.S.you.album.length,photos:__mocha.photos?Object.keys(__mocha.photos()||{}).length:null}));
ok(r.pg===t0.pg,'no new shader program after boot (PHONE tier)',{before:t0.pg,after:r.pg});ok(r.album>=4,'pictures went to the album',r.album);
// save path: download attempt + press-and-hold fallback text; share button only where the page can share files
r=await p.evaluate(async()=>{const m=__mocha;m.r17.shot();await new Promise(r=>setTimeout(r,300));const b=document.querySelector('#r17res [data-a="save"]');b.click();await new Promise(r=>setTimeout(r,300));const t=document.querySelector('#r17res p').textContent;const img=document.querySelector('#r17res img');return{t,src:img&&img.src.slice(0,22),share:!!document.querySelector('#r17res [data-a="share"]')}});
ok(/press and hold/.test(r.t)&&r.src==='data:image/jpeg;base64','save: download, then the press-and-hold picture',r);
await p.evaluate(()=>{document.querySelector('#r17res [data-a="done"]').click()});await p.waitForTimeout(400);
r=await p.evaluate(()=>({st:__mocha.r17.st(),dock:getComputedStyle(document.querySelector('#dock')).opacity,f:document.querySelector('#c').style.filter}));ok(r.st.on===0&&r.dock!=='0'&&!r.f,'done: back to town, interface back',r);
// the sit-view entry: sitting, the 📷 chip beside Stand up opens it
r=await p.evaluate(async()=>{const m=__mocha;__you().sit(12,0);await new Promise(r=>setTimeout(r,900));const b=document.querySelector('#r9cam');const on=b&&b.classList.contains('on');const rc=b&&b.getBoundingClientRect();if(on)b.click();await new Promise(r=>setTimeout(r,300));const st=m.r17.st();m.r17.close();return{on,rc:rc&&[rc.width,rc.height],st}});
ok(r.on&&r.st.on===1&&r.rc[0]>=44,'the sit view has a camera chip that opens it',r);
// Mocha may pose or photobomb (his choice)
r=await p.evaluate(()=>{const m=__mocha;const out=[];for(let i=0;i<20;i++){m.r17.open('t');out.push(m.r17.mocha());m.r17.close()}return out});console.log('INFO mocha reactions',JSON.stringify(r));
console.log('errs',o.errs);await o.close();console.log(fail?'F17 FAIL '+fail:'F17 ALL PASS');process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(1)});
