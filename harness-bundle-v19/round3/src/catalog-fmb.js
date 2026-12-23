// ==== FEEL-3B ====
// FEEL-3B (round 3): pictures and hints in the book (menus-15 + FEEL-3 leftovers). Catalog pictures drawn once from the real model through the existing
//  thumbnail target (THB.rt) and its two MeshBasic materials (0 new programs), one item a frame, async read-back, kept as small image files (a few hundred KB),
//  made lazily while you scroll and freed when the book closes. Everything still unknown gets a soft silhouette and one plain hint that says where to look
//  (catalog: the shops whose shelves can carry it, and the months; Field Notes: place and season). The shop card says what a thing is for, and the Gazette
//  toast says what it is. Prefix fmb. Nothing here writes G.act, G.target or G.mode, adds a material, mesh, light or save field. ====
const FMB={url:new Map(),bytes:0,q:[],want:new Map(),pend:null,sync:null,pbo:null,buf:null,id:null,c1:null,c2:null,out:null,cam:null,io:null,ioRoot:null,gen:0,hid:true,
  st:[],n:0,gc:0,gd:0,fly:new Set(),preCut:0,freed:0,peak:0,err:[],fs:new Map(),where:new Map(),v3:null,shopN:0,toastN:0};
function fmbE(w,e){if(FMB.err.length<12)FMB.err.push(w+': '+String(e&&e.message||e))}
// ---- where a catalog thing can turn up: the game's own daily shelves (stockFor) for the coming 365 days, every shop, read in 3 ms slices while the book is
//  open, or in 1.5 ms slices from 25 s after boot (about 6,200 look-ups, once a session; stock it had not cached before is dropped again, so SHOP.mem does not grow). Exact, so a hint is never wrong.
const FMBSH={thrift:'the thrift shop',evergreen:'Evergreen Home',nursery:'the nursery',lantern:'Lantern & Wick',market:'the market',threads:'Drizzle Threads',records:'the record shop',
  bookstore:'the bookshop',grocery:'the grocery',bakery:'the bakery',cafe:'the café',studio:'the art studio',arcade:'the arcade',phones:'the phone shop',bikes:'the bike shop',petstore:'the pet shop',library:'the library'};
FMB.sc=null;
function fmbScanStart(){if(FMB.sc)return FMB.sc;const k0=curDay(),d0=new Date(Math.floor(k0/1e4),Math.floor(k0/100)%100-1,k0%100,12).getTime(),days=[];for(let i=0;i<365;i++){const d=new Date(d0+i*864e5);days.push(d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate())}
  return FMB.sc={k0,days,P:CATD.pids.slice(),i:0,hit:{},done:false,ms:0,t0:performance.now(),t1:0}}
function fmbScanStep(b){const S2=FMB.sc;if(!S2||S2.done)return;const t0=performance.now(),P=S2.P,n=P.length*S2.days.length;
  while(S2.i<n&&performance.now()-t0<b){const pid=P[S2.i%P.length],day=S2.days[Math.floor(S2.i/P.length)],key=pid+':'+day,had=key in SHOP.mem;S2.i++;let L=[];try{L=stockFor(pid,day)}catch(e){}if(!had)delete SHOP.mem[key];
    const mo=Math.floor(day/100)%100;for(const e of L){const h=S2.hit[e.code]||(S2.hit[e.code]={}),q=h[pid]||(h[pid]=[0,0]);q[0]|=1<<mo;q[1]++}}
  S2.ms+=performance.now()-t0;if(S2.i>=n){S2.done=true;S2.t1=performance.now();FMB.where.clear();try{fmbHintFill()}catch(e){fmbE('fill',e)}}}
try{GOV.every('fmbScan',4,()=>fmbScanStep(FMB.hid?1.5:3),()=>!!FMB.sc&&!FMB.sc.done);GOV.every('fmbBoot',.2,()=>{if(!FMB.sc&&performance.now()>25000&&S&&S.you&&CATD&&CATD.pids.length)fmbScanStart()})}catch(e){fmbE('gov2',e)}
function fmbWhere(it){let r=FMB.where.get(it.code);if(r)return r;let card=0;try{for(const m in MSPEC)if(MSPEC[m]===it.code)card=+m}catch(e){}const reward=it.pool[0]==='reward';
  if(!FMB.sc||!FMB.sc.done)return{pending:true,L:[],mo:[],lib:false,reward,card};const h=FMB.sc.hit[it.code]||{},L=Object.keys(h).filter(p=>p!=='library').sort((a,b)=>h[b][1]-h[a][1]);let m=0;for(const p of L)m|=h[p][0];
  const mo=[];if((it.season||[]).length)for(let k=1;k<=12;k++)if(m&(1<<k))mo.push(k);r={L,mo:mo.length===12?[]:mo,lib:!!h.library,reward,card,n:L.reduce((a,p)=>a+h[p][1],0)};FMB.where.set(it.code,r);return r}
// months in words: runs of months in a row (they may wrap round the new year) -> "in fall", "in October", "from November to January"; short "fall", "Oct", "Nov–Jan"
const FMBSEA={'9,10,11':'fall','12,1,2':'winter','3,4,5':'spring','6,7,8':'summer'};
function fmbMonths(mo,short){if(!mo||!mo.length)return'';const R=[];let cur=null;for(let k=1;k<=12;k++){if(mo.includes(k)){if(cur&&cur[cur.length-1]===k-1)cur.push(k);else R.push(cur=[k])}}
  if(R.length>1&&R[0][0]===1&&R[R.length-1][R[R.length-1].length-1]===12){const f=R.shift();R[R.length-1].push(...f)}
  const one=r=>{const s=FMBSEA[r.join(',')];if(s)return short?s:'in '+s;if(r.length===1)return short?MONN[r[0]].slice(0,3):'in '+MONN[r[0]];return short?MONN[r[0]].slice(0,3)+'–'+MONN[r[r.length-1]].slice(0,3):'from '+MONN[r[0]]+' to '+MONN[r[r.length-1]]};
  return R.map(one).join(short?', ':' and ')}
function fmbShopName(pid){const p=byId[pid];return p?p.name:(FMBSH[pid]||pid)}
// the short line under a silhouette (two lines at most) and the sentence it opens into
function fmbHint(it){const w=fmbWhere(it);if(w.reward)return'a prize, not sold';if(w.pending)return'still to find';if(!w.L.length)return w.lib?'the library, now and then':w.card?'a cozy-card prize':'not on any shelf this year';
  const s=fmbMonths(w.mo,1),t='at '+FMBSH[w.L[0]]+(s?' · '+s:'');return t.length>30?'at '+FMBSH[w.L[0]]:t}
function fmbHintLong(it){const w=fmbWhere(it);let t='Not found yet. ';
  if(w.reward)t+=it.code==='bel'?'This one is a thank-you for finding everything else in the catalog.':'This one is a prize, not something a shop sells.';
  else if(w.pending)t+='It turns up on shop shelves around town; give the book a moment to check which ones.';
  else if(!w.L.length)t+=w.lib?'It turns up now and then on the swap shelf at the library.':w.card?'':'No shop shelves it in the coming year.';
  else{const N=w.L.map(fmbShopName),li=N.length===1?N[0]:N.slice(0,-1).join(', ')+' or '+N[N.length-1],m=fmbMonths(w.mo,0);t+=`Look on the shelves at ${li}${m?`, ${m}`:''}${w.lib?', or now and then on the library swap shelf':''}. Shelves change every day${w.n<12?', and this one is rare':''}.`}
  if(w.card)t+=`${t.endsWith(' ')?'':' '}It is the ${MONN[w.card]} prize on your cozy stamp card.`;return t.trim()}
function fmbHintFill(){const el=$('#catPg');if(!el)return 0;let n=0;el.querySelectorAll('.catCell.sil').forEach(b=>{const it=CAT.by[b.dataset.code];if(!it)return;const h=b.querySelector('.fmbH');if(h)h.textContent=fmbHint(it);b.setAttribute('aria-label','not found yet. '+fmbHintLong(it).replace(/^Not found yet\. /,''));n++});return n}
// ---- Field Notes: one plain hint per entry (place and season; TRUE to natPool, critPool, fishPick, crabPull and crowGift)
const FMBF={nfsd:'on the beach, or now and then in the crab pot',nfms:'a common find along the beach',nfoy:'on the beach, any day',nfdw:'along the beach, any day',nfkp:'washed up on the beach',
  nfgw:'on the beach; the most common color',nfgg:'on the beach, fairly common',nfgb:'on the beach, fairly common',nfgc:'on the beach, but rare',nfgr:'on the beach, very rare',
  nfdf:'under the trees, any day',nfhm:'in the woods, all year',nffn:'under the trees, all year',nfml:'under the trees, in fall',nfac:'under the trees, in fall',nfct:'by Cedar Lake after fall rain',
  nfap:'by your cabin or the market, fall',nfch:'by your cabin or the market, June and July',nfbb:'by your cabin or the woods, August',nfpk:'Corner Green, in October',nfhl:'under the trees, in December',nfcb:'Lantern Square, March and April',
  kslg:'out on rainy days, while you walk',kfrg:'rainy days, or in spring',khum:'in daylight; they stay all winter',kjay:'in daylight, around town',kher:'any time, most often by the water',ksea:'watch the water from the west shore',kott:'near the west shore, by the water',kgld:'by day, April to September',
  coho:'off the pier, July to November; rain helps',chin:'off the pier, summer and midwinter; dawn and dusk help',pink:'off the pier, summer of odd years',ling:'off the pier, any time',quil:'off the pier, now and then',prch:'off the pier, a common bite',flnd:'off the pier, fairly often',hrng:'off the pier, best February to May',stee:'off the pier, rare, December to April',
  dung:'the crab pot at the pier end',rrck:'in the crab pot too, less often',boot:'rides up in the crab pot, sometimes',
  tcap:'leave peanuts out for the crows overnight',tbtn:'a crow\'s thank-you for peanuts',tgls:'peanuts out at night, then check the mail',tbel:'the crows bring these, for peanuts'};
// a soft silhouette sticker for an unknown entry, one per glyph (about 25), dropped when the sticker book closes
const FMBFS={coho:[1.06,.84,0,0],chin:[1.16,.92,0,0],pink:[1,1.1,0,1],ling:[1.14,.74,-.12,0],quil:[.96,.96,0,1],prch:[.86,1.08,0,1],flnd:[1.1,.54,.06,0],hrng:[.7,.64,0,1],stee:[1.15,.68,.1,1],dung:[1.08,1,0,0],rrck:[.88,.88,0,1],kott:[1.15,.9,0,1]};
const FMBPEB={nfgw:[1,0],nfgg:[.9,1.3],nfgb:[.82,2.6],tgls:[.62,3.9]};
function fmbFnSil(c,e){let u=FMB.fs.get(c);if(u)return u;const cv=document.createElement('canvas');cv.width=cv.height=96;const g=cv.getContext('2d'),gl=document.createElement('canvas');gl.width=gl.height=96;const x=gl.getContext('2d');
  const pb=FMBPEB[c],T=FMBFS[c];if(pb){const R=seeded(catHash('fmb'+c));x.beginPath();for(let i=0;i<=14;i++){const a=i/14*Math.PI*2+pb[1],r=25*pb[0]*(1+(R()-.5)*.22)*(i%2?1:.92);x.lineTo(48+Math.cos(a)*r*1.18,50+Math.sin(a)*r*.82)}x.closePath();x.fill()}
  else{x.save();x.translate(48,51);if(T){x.rotate(T[2]);x.scale(T[3]?-T[0]:T[0],T[1])}x.font='52px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,0,0);x.restore()}x.globalCompositeOperation='source-in';const gr=x.createLinearGradient(0,26,0,74);gr.addColorStop(0,'#C2AD90');gr.addColorStop(1,'#9C8468');x.fillStyle=gr;x.fillRect(0,0,96,96);
  g.beginPath();g.arc(48,48,40,0,Math.PI*2);g.fillStyle='#F3E8D2';g.fill();g.setLineDash([5,4]);g.lineWidth=2;g.strokeStyle='rgba(94,74,60,.55)';g.stroke();g.setLineDash([]);
  g.shadowColor='rgba(58,36,32,.22)';g.shadowBlur=5;g.shadowOffsetY=2;g.globalAlpha=.9;g.drawImage(gl,0,0);g.globalAlpha=1;g.shadowColor='transparent';
  try{u=cv.toDataURL('image/png')}catch(_){u=''}FMB.fs.set(c,u);return u}
function fmbFN(){const c=NAT.card;if(!c||!c.classList.contains('b35book'))return 0;const E=[];for(const h of fieldNotes())for(const e of h.e)E.push(e);const C=c.querySelectorAll('.b35grid>.b35st');if(C.length!==E.length)return 0;let n=0;
  C.forEach((el,i)=>{const e=E[i];if(e.got)return;const f=FN[e.c],h=FMBF[e.c]||'keep looking around town';el.classList.add('fmbNo');el.innerHTML=`<img src="${fmbFnSil(e.c,f[1])}" alt=""><span>${esc(h)}</span>`;el.setAttribute('role','img');el.setAttribute('aria-label','not found yet: '+h);n++});
  const p=c.querySelector('.b35sz');if(p&&!c.querySelector('.fmbFnTip'))p.insertAdjacentHTML('afterend','<p class="fmbFnTip">The soft shapes are still to find. The line under each says where to look.</p>');return n}
{const f0=fnOpen;fnOpen=function(){const r=f0.apply(this,arguments);try{fmbFN()}catch(e){fmbE('fn',e)}return r}}
{const f0=natCardClose;natCardClose=function(){const book=!!(NAT.card&&NAT.card.classList.contains('b35book'));const r=f0.apply(this,arguments);if(book)FMB.fs.clear();return r}}
// ---- catalog pictures: views per kind (yaw from the front, elevation), soft vertex light, an orthographic fit to the box, 512 px drawn, 256 px kept
function fmbDir(it,o){const c=it.cat,flat=c==='rug'||c==='flor',wall=c==='wall'||c==='wpap'||c==='rec',yaw=wall?.36:.52,el=flat?.92:wall?.16:.42;o.set(Math.sin(yaw)*Math.cos(el),Math.sin(el),Math.cos(yaw)*Math.cos(el));return o}
function fmbMeshes(t,B){const ms=[];for(let c=0;c<3;c++){const h=t.ch[c];if(!h)continue;const g=new THREE.BufferGeometry(),col=new Float32Array(h.nv*3);
    for(let i=0;i<h.nv;i++){const a=i*3,nx=h.n[a]/127,ny=h.n[a+1]/127,nz=h.n[a+2]/127,d=Math.max(0,nx*.38+ny*.78+nz*.5),sh=c===1?1.08:Math.min(1.06,.6+.38*d+.08*Math.max(0,ny)+.05*Math.max(0,nz));
      col[a]=Math.min(1,h.c[a]/255*sh*1.02);col[a+1]=Math.min(1,h.c[a+1]/255*sh);col[a+2]=Math.min(1,h.c[a+2]/255*sh*.97)}
    g.setAttribute('position',new THREE.BufferAttribute(h.p,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));if(h.u)g.setAttribute('uv',new THREE.BufferAttribute(h.u,2));g.setIndex(new THREE.BufferAttribute(h.i,1));
    const m=new THREE.Mesh(g,c===2?B.md:B.mb);m.frustumCulled=false;B.sc.add(m);ms.push(m);FMB.gc++}return ms}
function fmbFit(t,it,cam){const b=t.bb,V=FMB.v3||(FMB.v3=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()]),cx=(b[0]+b[3])/2,cy=(b[1]+b[4])/2,cz=(b[2]+b[5])/2,r=Math.max(.05,Math.hypot(b[3]-b[0],b[4]-b[1],b[5]-b[2])/2);
  fmbDir(it,V[1]);cam.position.set(cx+V[1].x*r*3,cy+V[1].y*r*3,cz+V[1].z*r*3);cam.up.set(0,1,0);cam.lookAt(cx,cy,cz);cam.updateMatrixWorld();let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,z0=1e9,z1=-1e9;
  for(let k=0;k<8;k++){V[0].set(k&1?b[3]:b[0],k&2?b[4]:b[1],k&4?b[5]:b[2]).applyMatrix4(cam.matrixWorldInverse);x0=Math.min(x0,V[0].x);x1=Math.max(x1,V[0].x);y0=Math.min(y0,V[0].y);y1=Math.max(y1,V[0].y);z0=Math.min(z0,V[0].z);z1=Math.max(z1,V[0].z)}
  const hw=Math.max(x1-x0,y1-y0)/2*(/^(wall|wpap|rec)$/.test(it.cat)?1.3:1.16),mx=(x0+x1)/2,my=(y0+y1)/2;cam.left=mx-hw;cam.right=mx+hw;cam.top=my+hw;cam.bottom=my-hw;cam.near=Math.max(.001,-z1-r*.2);cam.far=-z0+r*.2;cam.updateProjectionMatrix()}
function fmbRender(){let k=null,w=null;while(FMB.q.length&&!w){k=FMB.q.shift();w=FMB.want.get(k)}if(!w)return false;const t=catTpl(w.code,w.v),it=CAT.by[w.code];if(!t||!it){FMB.want.delete(k);return false}
  const t0=performance.now(),B=thInit(),rt=B.rt,prt=renderer.getRenderTarget(),pa=renderer.getClearAlpha(),sn=renderer.shadowMap.needsUpdate;renderer.getClearColor(B.cc);let ms=[];
  try{const cam=FMB.cam||(FMB.cam=new THREE.OrthographicCamera(-1,1,1,-1,.01,10));fmbFit(t,it,cam);renderer.setClearColor(0x000000,0);rt.scissorTest=false;rt.viewport.set(0,0,512,512);rt.scissor.set(0,0,512,512);
    renderer.setRenderTarget(rt);renderer.clear();ms=fmbMeshes(t,B);renderer.render(B.sc,cam);if(!FMB.buf){FMB.id=new ImageData(512,512);FMB.buf=new Uint8Array(FMB.id.data.buffer)}const gl=renderer.getContext();
    if(B.gl2){if(!FMB.pbo){FMB.pbo=gl.createBuffer();gl.bindBuffer(gl.PIXEL_PACK_BUFFER,FMB.pbo);gl.bufferData(gl.PIXEL_PACK_BUFFER,FMB.buf.byteLength,gl.STREAM_READ)}else gl.bindBuffer(gl.PIXEL_PACK_BUFFER,FMB.pbo);
      gl.readPixels(0,0,512,512,gl.RGBA,gl.UNSIGNED_BYTE,0);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);FMB.sync=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush()}
    else{renderer.readRenderTargetPixels(rt,0,0,512,512,FMB.buf);FMB.sync=null}
    FMB.pend={k,w,it,t0,rms:performance.now()-t0,gen:FMB.gen}}
  catch(e){fmbE('render',e);FMB.pend=null;FMB.sync=null;FMB.want.delete(k)}
  finally{ms.forEach(m=>{B.sc.remove(m);m.geometry.dispose();FMB.gd++});rt.scissorTest=false;renderer.setRenderTarget(prt);renderer.setClearColor(B.cc,pa);renderer.shadowMap.needsUpdate=sn}
  if(FMB.pend&&!FMB.sync){const P=FMB.pend;FMB.pend=null;fmbLand(P)}return true}
function fmbPoll(){const P=FMB.pend;if(!P)return false;if(FMB.sync){const gl=renderer.getContext(),s=gl.clientWaitSync(FMB.sync,0,0);if(s===gl.TIMEOUT_EXPIRED)return true;gl.deleteSync(FMB.sync);FMB.sync=null;
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER,FMB.pbo);gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,FMB.buf);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null)}FMB.pend=null;fmbLand(P);return true}
function fmbCv(n){const c=document.createElement('canvas');c.width=c.height=n;return c}
// land: flip the read-back into a canvas, find the drawn box, then compose a picture (ink line, soft shadow) or a silhouette (warm taupe, soft edge), encode, hand to the cells
function fmbLand(P){const t1=performance.now();if(P.gen!==FMB.gen){FMB.want.delete(P.k);return}const w=P.w;FMB.want.delete(P.k);
  try{if(!FMB.c1){FMB.c1=fmbCv(512);FMB.c2=fmbCv(256);FMB.out=fmbCv(256);FMB.row=new Uint8Array(2048)}const g1=FMB.c1.getContext('2d'),d=FMB.buf,row=FMB.row;
    for(let y=0;y<256;y++){const a=y*2048,b=(511-y)*2048;row.set(d.subarray(a,a+2048));d.copyWithin(a,b,b+2048);d.set(row,b)}// the read-back is bottom-up: flip it in place
    let x0=512,x1=-1,y0=512,y1=-1;for(let y=0;y<512;y++){const o=y*2048;for(let x=0;x<512;x+=4)if(d[o+x*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;y1=y}}
    g1.putImageData(FMB.id,0,0);const bb=x1<0?[128,128,384,384]:[x0,y0,x1+4,y1+1];
    for(const vr of w.vars){fmbCompose(vr==='s',bb,P.it);const vk=P.k+'.'+vr,gen=FMB.gen,ts=P.t0,lm=performance.now()-t1;FMB.n++;FMB.fly.add(vk);
      FMB.out.toBlob(bl=>{FMB.fly.delete(vk);if(!bl||gen!==FMB.gen)return;const u=URL.createObjectURL(bl);const old=FMB.url.get(vk);if(old){URL.revokeObjectURL(old.u);FMB.bytes-=old.b}FMB.url.set(vk,{u,b:bl.size});FMB.bytes+=bl.size;FMB.peak=Math.max(FMB.peak,FMB.bytes);
        FMB.st.push([+P.rms.toFixed(2),+lm.toFixed(2),+(performance.now()-ts).toFixed(1),bl.size]);if(FMB.st.length>200)FMB.st.shift();
        document.querySelectorAll('img.fmbI[data-fmb="'+vk+'"]').forEach(im=>{im.src=u;const p=im.parentNode;if(p)p.classList.remove('wait')})},'image/webp',.9)}}
  catch(e){fmbE('land',e)}
  if(!FMB.q.length)fmbScratch()}
function fmbCompose(sil,bb,it){const c1=FMB.c1,c2=FMB.c2,g2=c2.getContext('2d'),g=FMB.out.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,256,256);g.globalAlpha=1;g.shadowColor='transparent';
  g2.globalCompositeOperation='source-over';g2.clearRect(0,0,256,256);g2.drawImage(c1,0,0,256,256);g2.globalCompositeOperation='source-in';
  if(sil){const gr=g2.createLinearGradient(0,bb[1]/2,0,bb[3]/2);gr.addColorStop(0,'#CDB89B');gr.addColorStop(1,'#A28A6F');g2.fillStyle=gr}else g2.fillStyle='#4A3226';g2.fillRect(0,0,256,256);g2.globalCompositeOperation='source-over';
  const c=it.cat,ground=!/^(wall|wpap|rec|rug|flor)$/.test(c);
  if(ground){const cx=(bb[0]+bb[2])/4,cy=bb[3]/2,rx=Math.max(14,(bb[2]-bb[0])/4*.52),ry=Math.max(4,rx*.2),gr=g.createRadialGradient(cx,cy,1,cx,cy,rx);gr.addColorStop(0,sil?'rgba(94,74,60,.16)':'rgba(70,46,32,.26)');gr.addColorStop(1,'rgba(70,46,32,0)');
    g.save();g.translate(cx,cy);g.scale(1,ry/rx);g.translate(-cx,-cy);g.fillStyle=gr;g.beginPath();g.arc(cx,cy,rx,0,Math.PI*2);g.fill();g.restore()}
  if(sil){g.shadowColor='rgba(58,36,32,.2)';g.shadowBlur=6;g.shadowOffsetY=2;g.globalAlpha=.92;g.drawImage(c2,0,0);g.shadowColor='transparent';g.globalAlpha=1;return}
  g.shadowColor='rgba(58,36,32,.24)';g.shadowBlur=7;g.shadowOffsetY=3;g.globalAlpha=.5;g.drawImage(c2,0,0);g.shadowColor='transparent';g.globalAlpha=.78;
  for(let k=0;k<8;k++){const a=k*Math.PI/4;g.drawImage(c2,Math.cos(a)*1.3,Math.sin(a)*1.3)}g.globalAlpha=1;g.drawImage(c1,0,0,256,256)}
function fmbScratch(){FMB.c1=FMB.c2=FMB.out=null;FMB.id=null;FMB.buf=null;FMB.row=null}
function fmbWant(vk,front){if(FMB.url.has(vk)||FMB.fly.has(vk))return true;const i=vk.lastIndexOf('.'),k=vk.slice(0,i),vr=vk.slice(i+1),j=k.lastIndexOf('.'),code=k.slice(0,j),v=+k.slice(j+1);if(!CAT.by[code])return false;
  let w=FMB.want.get(k);if(!w){w={code,v,vars:new Set()};FMB.want.set(k,w)}w.vars.add(vr);const qi=FMB.q.indexOf(k);if(qi<0){if(front)FMB.q.unshift(k);else FMB.q.push(k)}else if(front&&qi>0){FMB.q.splice(qi,1);FMB.q.unshift(k)}
  if(FMB.q.length>160)FMB.want.delete(FMB.q.pop());if(FMB.url.size>180){const [k0,v0]=FMB.url.entries().next().value;URL.revokeObjectURL(v0.u);FMB.bytes-=v0.b;FMB.url.delete(k0)}try{GOV.poke(600,'pictures')}catch(e){}return false}
function fmbTick(){if(document.hidden)return;if(FMB.pend){fmbPoll();if(FMB.pend)return}if(FMB.q.length)fmbRender()}
try{GOV.every('fmb',4,fmbTick,()=>FMB.q.length>0||!!FMB.pend)}catch(e){fmbE('gov',e)}
function fmbIO(el){const root=el.closest('.tab')||null;if(FMB.io&&FMB.ioRoot===root)return FMB.io;if(FMB.io)FMB.io.disconnect();FMB.ioRoot=root;
  try{FMB.io=new IntersectionObserver(es=>{for(let i=es.length-1;i>=0;i--){const e=es[i];if(!e.isIntersecting)continue;const im=e.target,vk=im.dataset.fmb;FMB.io.unobserve(im);if(!vk)continue;const u=FMB.url.get(vk);if(u){im.src=u.u;if(im.parentNode)im.parentNode.classList.remove('wait')}else fmbWant(vk,true)}},{root,rootMargin:'160px 0px'})}catch(e){FMB.io=null}return FMB.io}
function fmbTip(b,i){const g=b.parentNode;if(!g)return;const old=g.querySelector('.fmbTip'),same=old&&old.dataset.for===b.dataset.code;if(old)old.remove();if(same)return;
  const C=[...g.querySelectorAll('.catCell')],top=b.offsetTop;let last=b;for(const c of C)if(Math.abs(c.offsetTop-top)<4)last=c;const d=document.createElement('div');d.className='fmbTip';d.setAttribute('role','status');d.dataset.for=b.dataset.code;
  d.innerHTML=i.innerHTML;last.after(d);try{const sc=g.closest('.tab'),r=d.getBoundingClientRect(),R2=sc.getBoundingClientRect();if(r.bottom>R2.bottom-8)sc.scrollTop+=r.bottom-R2.bottom+12}catch(e){}}
// the THB 128 px cell catPage just asked for is not needed any more (only when nothing else on the page wants the same thing)
function fmbUnTHB(k){if(THB.cache.has(k))return;const w=THB.want.get(k);if(!w||w.cbs.length>1)return;THB.want.delete(k);const i=THB.q.indexOf(k);if(i>=0)THB.q.splice(i,1)}
function fmbCat(){const el=$('#catPg');if(!el||!CAT)return 0;el.classList.add('fmbCat');try{fmbScanStart()}catch(e){}const io=fmbIO(el);let n=0;
  el.querySelectorAll('.catCell').forEach(b=>{const it=CAT.by[b.dataset.code];if(!it||b.querySelector('.fmbP'))return;const st=catState(it),sil=st==='sil',key=it.code+'.0',vk=key+(sil?'.s':'.c');
    const old=b.querySelector(':scope>canvas,:scope>img');if(old)fmbUnTHB(key);const P=document.createElement('span');P.className='fmbP';P.setAttribute('aria-hidden','true');const im=document.createElement('img');im.className='fmbI';im.alt='';im.decoding='async';im.draggable=false;im.dataset.fmb=vk;
    const u=FMB.url.get(vk);if(u)im.src=u.u;else{P.classList.add('wait');if(io)io.observe(im);else fmbWant(vk,false)}P.appendChild(im);if(old)old.replaceWith(P);else b.prepend(P);
    const sp=b.querySelector(':scope>span:not(.fmbP)');if(sp){if(sil){sp.className='fmbH';sp.textContent=fmbHint(it)}else sp.className='fmbN'}
    if(st==='own'&&!b.querySelector('.fmbOwn'))b.insertAdjacentHTML('beforeend','<i class="fmbOwn" aria-hidden="true">✓</i>');
    b.setAttribute('aria-label',sil?'not found yet. '+fmbHintLong(it).replace(/^Not found yet\. /,''):it.name+(st==='own'?', you have one':''));
    b.addEventListener('click',()=>{const i=$('#catInfo');if(!i)return;if(sil)i.textContent=fmbHintLong(it);fmbTip(b,i)});n++});
  const S2=el.querySelector('.catCats'),on=S2&&S2.querySelector('.catC.on');if(on&&S2.scrollWidth>S2.clientWidth){const l=on.offsetLeft-S2.offsetLeft-16;if(l<S2.scrollLeft||on.offsetLeft-S2.offsetLeft+on.offsetWidth>S2.scrollLeft+S2.clientWidth)S2.scrollLeft=Math.max(0,l)}
  const inf=el.querySelector('#catInfo');if(inf&&!inf.dataset.fmb){inf.dataset.fmb=1;inf.textContent=inf.textContent.replace('Things you spot on shop shelves get filled in.','The soft shapes are still to find: tap one to hear where to look.')}return n}
{const f0=catPage;catPage=function(){const keep=(()=>{const s=document.querySelector('#catPg .catCats');return s?s.scrollLeft:0})();const r=f0.apply(this,arguments);try{const s=document.querySelector('#catPg .catCats');if(s)s.scrollLeft=keep;fmbCat()}catch(e){fmbE('cat',e)}return r}}
// the old boot prefetch also drew all 150 catalog things into the 128 px atlas (10 pages, about 10 MB) for a page that no longer reads it: keep its pockets,
//  storage, wishlist and nearby-shop part, drop the catalog tail (catalog things are always the last CAT.items.length entries)
{const f0=thPrefetch;thPrefetch=function(){const r=f0.apply(this,arguments);try{if(CAT&&LF3.thPre&&LF3.thPre.length>=CAT.items.length){LF3.thPre.length-=CAT.items.length;FMB.preCut=CAT.items.length;return LF3.thPre.length}}catch(e){fmbE('pre',e)}return r}}
// the book closes: every picture file, the read-back buffer and the scratch canvases go; the cells ask again (lazily) when it opens
function fmbFree(){FMB.gen++;document.querySelectorAll('#catPg img.fmbI[src]').forEach(im=>{im.removeAttribute('src');const p=im.parentNode;if(p)p.classList.add('wait')});for(const v of FMB.url.values())URL.revokeObjectURL(v.u);FMB.url.clear();FMB.bytes=0;
  FMB.q.length=0;FMB.want.clear();FMB.fly.clear();FMB.pend=null;try{const gl=renderer.getContext();if(FMB.sync){gl.deleteSync(FMB.sync);FMB.sync=null}if(FMB.pbo){gl.deleteBuffer(FMB.pbo);FMB.pbo=null}}catch(e){}fmbScratch();if(FMB.io){FMB.io.disconnect();FMB.io=null;FMB.ioRoot=null}FMB.freed++}
function fmbRescan(){const el=$('#catPg');if(!el)return;const io=fmbIO(el);el.querySelectorAll('img.fmbI').forEach(im=>{if(im.getAttribute('src'))return;const u=FMB.url.get(im.dataset.fmb);if(u)im.src=u.u;else if(io)io.observe(im);else fmbWant(im.dataset.fmb,false)})}
{const pn=$('#panel');if(pn){FMB.hid=pn.classList.contains('hidden');new MutationObserver(()=>{const h=pn.classList.contains('hidden');if(h===FMB.hid)return;FMB.hid=h;try{if(h)fmbFree();else{fmbRescan();fmbScanStart()}}catch(e){fmbE('panel',e)}}).observe(pn,{attributes:true,attributeFilter:['class']})}}
// ---- the shop card in words: "a floor for your cabin · Gothic Parlor set" (was "floors · Gothic Parlor · 0.5×0.5×0.1 m · furniture · 30-160")
const FMBK={seat:'a seat for your cabin',tabl:'a table for your cabin',bed:'a bed for your cabin',stor:'storage for your cabin',misc:'a big piece for your cabin',lite:'a light for your cabin',plnt:'a plant for your cabin',
  rug:'a rug for your cabin',wall:'something for your walls',kit:'for your kitchen',elec:'a gadget for your cabin',toy:'a little thing to keep',seas:'a seasonal decoration',wpap:'wallpaper for your cabin',flor:'a floor for your cabin',
  clo:'something to wear',food:'something to eat',rec:'a record to play',seed:'seeds for your garden'};
function fmbKind(it){return FMBK[it.cat]||'a thing for your cabin'}
function fmbShopWords(){if(SHOP.mode!=='card'||!SHOP.card||!SHOP.el)return 0;const m=SHOP.el.querySelector('.ishM'),it=CAT.by[SHOP.card.code];if(!m||!it)return 0;
  const T=SHOP.el.querySelector('.ishH>.ishT');if(T&&!YOUX[it.code]){const vk=it.code+'.'+(SHOP.card.v|0)+'.c',P=document.createElement('span');P.className='fmbP fmbShop ishT';P.setAttribute('role','img');P.setAttribute('aria-label',it.name);const im=document.createElement('img');im.className='fmbI';im.alt='';im.decoding='async';im.dataset.fmb=vk;const u=FMB.url.get(vk);if(u)im.src=u.u;else{P.classList.add('wait');fmbWant(vk,true)}P.appendChild(im);T.replaceWith(P)}
  const sets=it.sets.map(s=>`<span class="ishSet">${esc(CATSET[s]||s)}</span>`);m.innerHTML=esc(fmbKind(it))+(sets.length?' · '+sets.join(' and ')+(sets.length>1?'\u00a0sets':'\u00a0set'):'')+(it.price>=200?' · a rare one':'');FMB.shopN++;return 1}
{const f0=shRender;shRender=function(){const r=f0.apply(this,arguments);try{fmbShopWords()}catch(e){fmbE('shop',e)}return r}}
// ---- the Gazette says what it is: "📰 the Gazette came, with 21 coins inside" (toast, the Today card and the ledger; display only)
const FMBGZ=/Jot left the Rain City Gazette in your mailbox · Neighbor Dividend \+(\d+) 🪙/;
function fmbSay(t){return typeof t==='string'&&FMBGZ.test(t)?t.replace(FMBGZ,(m,n)=>`the Gazette came, with ${n} coins inside`):t}
{const t0=toast;toast=function(t,o){try{const s=fmbSay(t);if(s!==t)FMB.toastN++;t=s}catch(e){}return t0.call(this,t,o)}}
try{FMW.push([new RegExp(FMBGZ.source,'g'),(m,n)=>`the Gazette came, with ${n} coins inside`]);LEDN.div='the Gazette came 📰'}catch(e){fmbE('words',e)}
// ---- one stylesheet
{const st=document.createElement('style');st.id='fmbCss';st.textContent=`
#catPg.fmbCat .catCats{flex-wrap:nowrap;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;padding:2px 2px 6px;margin:6px -2px 2px;-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 30px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 30px),transparent)}
#catPg.fmbCat .catCats::-webkit-scrollbar{display:none}
#catPg.fmbCat .catC{flex:0 0 auto;white-space:nowrap;font-size:13px}
#catPg.fmbCat .catCats::after{content:'';flex:0 0 22px}
#catPg.fmbCat .catGrid{grid-template-columns:repeat(auto-fill,minmax(102px,1fr));gap:8px}
#panel #catPg.fmbCat .catCell{position:relative;justify-content:flex-start;gap:4px;padding:8px 5px 9px;border-radius:14px;background:#fffaf2;border:1px solid #E7D3AF;box-shadow:0 1px 0 rgba(58,36,32,.08);color:#3A2420;font:700 12.5px/1.22 ui-rounded,system-ui,sans-serif;cursor:pointer}
#panel #catPg.fmbCat .catCell.own{border-color:#2c736e;box-shadow:inset 0 0 0 1px #2c736e}
#catPg .fmbP{position:relative;display:block;width:84px;height:84px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#FFF8EB 0,#F7ECD6 58%,#EFE0C4 100%);flex:0 0 auto}
#catPg .catCell.sil .fmbP{background:radial-gradient(circle at 50% 42%,#F8EEDC 0,#F0E3CA 70%,#EADBBF 100%)}
#catPg .fmbP.wait::after{content:'';position:absolute;left:30px;top:30px;width:24px;height:24px;border-radius:50%;background:#E7D3AF;opacity:.7;animation:fmbPulse 1.2s ease-in-out infinite alternate}
@keyframes fmbPulse{from{transform:scale(.7)}to{transform:scale(1)}}
#catPg img.fmbI,.fmbShop img.fmbI{display:block;width:84px;height:84px;opacity:1!important;-webkit-user-select:none;user-select:none}
img.fmbI:not([src]){visibility:hidden}
.fmbP.fmbShop{position:relative;display:block;width:84px;height:84px;flex:none;border-radius:14px;background:radial-gradient(circle at 50% 40%,#FFF8EB 0,#F7ECD6 58%,#EFE0C4 100%)}
.fmbShop.wait::after{content:'';position:absolute;left:30px;top:30px;width:24px;height:24px;border-radius:50%;background:#E7D3AF;opacity:.7}
#panel #catPg .catCell .fmbN{color:#3A2420}
#panel #catPg .catCell.sil .fmbH{color:#5E4A3C;font:italic 600 12.5px/1.25 Georgia,'Iowan Old Style',serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#catPg .fmbOwn{position:absolute;top:6px;right:6px;width:22px;height:22px;border-radius:50%;background:#2c736e;color:#fff;font:800 13px/22px ui-rounded,system-ui,sans-serif;font-style:normal;text-align:center}
#catPg #catInfo{font-size:13px;line-height:1.4;color:#5E4A3C}
#catPg .fmbTip{grid-column:1/-1;margin:-2px 0 2px;padding:9px 12px;border-radius:12px;background:#F6EAD2;border:1px solid #E2CBA3;color:#3A2420;font:500 13px/1.4 ui-rounded,system-ui,sans-serif;position:relative}
#catPg .fmbTip b{font-weight:800}
.b35card.b35book .b35sz{font-size:12.5px;opacity:1;color:#5E4A3C}
.b35card.b35book .fmbFnTip{margin:2px 0 6px;font:italic 500 12.5px/1.35 Georgia,serif;color:#5E4A3C}
.b35card.b35book .b35st{font-size:12.5px}
.b35card.b35book .b35st span{font-size:12.5px;line-height:1.3}
.b35card.b35book .b35no.fmbNo{opacity:1;justify-content:flex-start;gap:3px;border:1px dashed rgba(94,74,60,.45);background:rgba(255,250,242,.35);min-height:60px;padding:6px 4px 7px}
.b35card.b35book .b35no.fmbNo img{width:52px;height:52px}
.b35card.b35book .b35no.fmbNo span{color:#5E4A3C;font:italic 500 12.5px/1.3 Georgia,serif}
#ish .ishM{font-size:12.5px;line-height:1.35;color:#5E4A3C}
@media (prefers-reduced-motion:reduce){#catPg .fmbP.wait::after{animation:none}}
html.fmCalm #catPg .fmbP.wait::after{animation:none}`;document.head.appendChild(st)}
// ---- hooks for tests
try{Object.assign(window.__mocha,{fmb:{
  state:()=>({preCut:FMB.preCut,scan:FMB.sc?{i:FMB.sc.i,done:FMB.sc.done,ms:+FMB.sc.ms.toFixed(1),wall:FMB.sc.t1?Math.round(FMB.sc.t1-FMB.sc.t0):0,k0:FMB.sc.k0}:null,cached:FMB.url.size,gc:FMB.gc,gd:FMB.gd,bytes:FMB.bytes,peak:FMB.peak,queued:FMB.q.length,pend:!!FMB.pend,made:FMB.n,freed:FMB.freed,scratch:!!FMB.c1,buf:!!FMB.buf,pbo:!!FMB.pbo,err:FMB.err.slice(),shopN:FMB.shopN,toastN:FMB.toastN,fs:FMB.fs.size,
    st:FMB.st.slice(),thb:{cache:THB.cache.size,pages:THB.pages.length,q:THB.q.length},programs:renderer.info.programs.length,tex:renderer.info.memory.textures,geo:renderer.info.memory.geometries}),
  hint:c=>{const it=CAT.by[c];return it?{short:fmbHint(it),long:fmbHintLong(it),where:fmbWhere(it)}:null},hints:()=>CAT.items.map(it=>[it.code,it.name,fmbHint(it),fmbHintLong(it)]),
  fnHints:()=>Object.keys(FN).filter(c=>c!=='bttl').map(c=>[c,FN[c][0],FMBF[c]||null]),kind:c=>CAT.by[c]?fmbKind(CAT.by[c]):null,say:t=>fmbSay(t),free:()=>fmbFree(),scanNow:()=>{fmbScanStart();while(!FMB.sc.done)fmbScanStep(50);return FMB.sc.ms},days:()=>FMB.sc?FMB.sc.days:null,memKeys:()=>Object.keys(SHOP.mem).length,rescan:()=>fmbRescan(),
  want:vk=>fmbWant(vk,true),init:()=>{thInit();return renderer.info.memory.textures},thbKeys:()=>[...THB.cache.keys()],fn:()=>fmbFN(),cat:()=>fmbCat()}})}catch(e){fmbE('hook',e)}
// ==== FEEL-3B END ====
