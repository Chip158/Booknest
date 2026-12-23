// ---- (2) Mocha in the pictures. Each Saturday the Rain City Newsreel is cut from his real week (the diary, Sunday to Saturday): a title card, five scenes, The End.
//  Every scene: a comic intertitle ("OUR HERO MEETS A SANDWICH."), then a black cut-out town with the prop of that place, his co-star and a small white ghost, and the
//  diary's own line in the third person underneath. The people are the WKIT bodies, Mocha is a copy of his own body (face, sheet, size), each drawn once by the game's
//  renderer with the game's own lights on layer 6 (no new program) and kept as a grey cut-out. It plays at the cinema on Saturday from 19:30 (when he goes, and by
//  itself from 20:00 to 22:00 when you look in), on Wendell's late-show TV and on your cabin TV all Sunday. He may choose to go (a weighted act, like any other); in the
//  scene about you he hides behind his popcorn. Nothing announces it.
const wxF={reel:null,wk:'',fig:{},q:[],rt:null,px:null,cam:null,err:null,t1:0,auto:0,last:0,hid:'',tvF:null,cbF:null,n:0,G:new Map(),ms:0};
const WXF_LINE={food:['OUR HERO MEETS A SANDWICH.','OUR HERO AND THE GREAT SOUP.','A HUNGRY GHOST. A BRAVE SPOON.'],read:['OUR HERO READS. THE BOOK WINS.','A GHOST, A BOOK, A RAINY DAY.'],bike:['OUR HERO VERSUS THE HILL.','TWO WHEELS. NO LEGS. NO PROBLEM.'],
 sea:['OUR HERO GAZES AT THE SEA.','THE BOATS WAVE BACK.'],wend:['OUR HERO AND THE MASKED NEIGHBOUR.','TEA WITH A RACCOON. AGAIN.'],you:['OUR HERO HAS A VISITOR!','A FRIEND COMES BY. HE PRETENDS HE WAS NOT WAITING.'],work:['OUR HERO EARNS AN HONEST COIN.','A DAY OF HARD WORK (MOSTLY).'],
 hobby:['OUR HERO PRACTISES. AND PRACTISES.','PRACTICE MAKES ALMOST PERFECT.'],movie:['OUR HERO GOES TO THE PICTURES.'],plant:['OUR HERO AND THE STUBBORN FERN.','A GHOST WITH A GREEN THUMB.'],find:['OUR HERO DISCOVERS A NEW PLACE!','WHERE NO GHOST HAS FLOATED BEFORE.'],
 train:['OUR HERO CATCHES THE TRAIN.','ALL ABOARD!'],rain:['IT RAINED. OUR HERO DID NOT MIND.'],view:['OUR HERO, VERY HIGH UP.','THE WHOLE TOWN, VERY SMALL.'],home:['OUR HERO AT HOME.','A GHOST AND HIS HOUSE.'],music:['OUR HERO HEARS A TUNE.'],shop:['OUR HERO GOES SHOPPING.'],day:['OUR HERO HAS A DAY.'],
 call:['OUR HERO PAYS A CALL.','KNOCK KNOCK. NOBODY HOME.'],dark:['THE NIGHT THE LIGHTS WENT OUT.','OUR HERO GLOWS IN THE DARK.'],mail:['A PARCEL FROM HOME!','MAIL FOR OUR HERO!'],xmas:['A VERY MERRY GHOST.','OUR HERO AND THE BOX FROM HOME.'],
 wish:['OUR HERO HAS A BIG IDEA.','OUR HERO MAKES A PLAN.'],dream:['A DREAM COMES TRUE!'],learn:['OUR HERO LEARNS A THING.','DID YOU KNOW? HE DOES NOW.'],pal:['OUR HERO MAKES A FRIEND.','FRIENDS, OFFICIALLY.'],trip:['OUR HERO GOES AWAY. AND COMES BACK.']};
const WXF_TITLE=["OUR HERO'S WEEK",'THE GHOST OF MAPLE ROW','A SMALL GHOST IN A RAINY TOWN','SEVEN DAYS OF OUR HERO','THE FLOATING ONE'];
// place, tag and words -> [prop, line key]
function wxfKind(pid,tag,txt){const p=String(pid||''),t=String(tag||''),x=String(txt||'');if(/power went out|blackout|lights went out/i.test(x))return['','dark'];if(/Christmas|Holidays/.test(t))return['gift','xmas'];if(/^(Mail|Letters)$/.test(t)||/package from|parcel|box from Mom/i.test(x))return['gift','mail'];
  if(/dream came true|came true/i.test(x))return['star','dream'];if(/^(Dream|Wishes)$/.test(t))return['star','wish'];if(/\bnew hobby\b/i.test(x))return['star','hobby'];if(/^I (think I )?want\b/.test(x))return['star','wish'];if(/^Trip$/.test(t)&&!/\btrain\b/i.test(x))return['bag','trip'];if(/^(Learned|Asked)$/.test(t))return['books','learn'];if(/^Friends$/.test(t)&&/\b(regulars|friends) now\b/.test(x))return['tea','pal'];
  if(/Wendell/.test(x)&&/^(neighbor|home|wendell)?$/.test(p))return['tea','wend'];if(/^(station|train)/.test(p)||/\btrain\b/i.test(x))return['train','train'];
  if(/^(cafe|bakery|market|grocery|diner|deli)/.test(p)||/Food|Cooking/.test(t))return[p==='market'?'fish':'pot','food'];if(/^(library|bookstore)/.test(p)||/Reading/.test(t))return['books','read'];if(/^bikes/.test(p)||/Bikes/.test(t)||/\bbike\b/i.test(x))return['bike','bike'];
  if(/^(promenade|pier|ferry|dock|beach|lake)/.test(p)||/Outside/.test(t))return['boat','sea'];if(/^(needle|hill|wheel|lighthouse)/.test(p)||/Views/.test(t))return['needle','view'];if(/^(nursery|park|conservatory|garden)/.test(p)||/Plants|Garden/.test(t))return['fern','plant'];
  if(/^records/.test(p)||/Music/.test(t))return['disc','music'];if(/^cinema/.test(p)||/Movies/.test(t))return['reel','movie'];if(/Work|Job/.test(t))return['coin','work'];if(/Hobby|Growing/.test(t))return['star','hobby'];if(/Discovery/.test(t))return['flag','find'];
  if(/^home/.test(p))return['house','home'];if(/Bought|Shop/.test(t))return['bag','shop'];return['lamp','day']}
const WXF_V={think:'thinks',want:'wants',have:'has',love:'loves',like:'likes',feel:'feels',need:'needs',hope:'hopes',guess:'guesses',wish:'wishes',know:'knows',mean:'means',miss:'misses',keep:'keeps',forget:'forgets',remember:'remembers',wonder:'wonders',do:'does',go:'goes',try:'tries',am:'is',get:'gets',say:'says',find:'finds',make:'makes',see:'sees',hear:'hears',take:'takes',spend:'spends',sit:'sits',wear:'wears',live:'lives',own:'owns',float:'floats',glow:'glows',walk:'walks',play:'plays',hum:'hums',count:'counts',believe:'believes',look:'looks',write:'writes',drink:'drinks',eat:'eats',watch:'watches',smell:'smells'};
const wxfCap=s=>{let a=String(s||'').replace(/\s*\([^)]*\)/g,'').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu,'').replace(/\s+/g,' ').trim();
  a=a.replace(/\bI'm\b/g,"he's").replace(/\bI've\b/g,"he's").replace(/\bI'd\b/g,"he'd").replace(/\bI'll\b/g,"he'll").replace(/\bI\b/g,'he').replace(/\bmy\b/g,'his').replace(/\bMy\b/g,'His').replace(/\bme\b/g,'him').replace(/\bmyself\b/g,'himself').replace(/\bmine\b/g,'his')
   .replace(/\b(he) (\w+)\b/g,(m,p,v)=>WXF_V[v]?p+' '+WXF_V[v]:m).replace(/\bhe don't\b/g,"he doesn't").replace(/\bhe haven't\b/g,"he hasn't");
  // whole sentences while they fit two lines (a quote is never cut in the middle)
  const P=a.split(/(?<=[.!?…])\s+/),out=[];let q=0;for(const x of P){if(out.length){const even=((out.join(' ').match(/["“”]/g)||[]).length%2)===0;if(even&&q>=46)break;if(q+x.length>92){if(q<30||!even)out.push(x);break}}out.push(x);q+=x.length+1}
  a=out.join(' ');if(a.length>96){a=a.slice(0,94);a=a.slice(0,Math.max(40,a.lastIndexOf(' ')))+'…'}a=a.replace(/[:;,]$/,'');if(!/[.!?…"”]$/.test(a))a+='.';a=a.replace(/([.!?…]\s+)(he|his)\b/g,(m,p,w)=>p+w.charAt(0).toUpperCase()+w.slice(1));return a.charAt(0).toUpperCase()+a.slice(1)};
// the week that ends on the Saturday on or before t (Sunday shows the Saturday before)
function wxfSat(t){const d=new Date(t),w=d.getDay();return new Date(d.getFullYear(),d.getMonth(),d.getDate()-(w===6?0:w+1))}
function wxfReel(t){const sat=wxfSat(t),key=String(dkey(+sat));if(wxF.wk===key)return wxF.reel;wxF.wk=key;wxF.reel=null;
  try{const t1=+sat+19*36e5,t0=+sat-6*864e5,nm=(()=>{try{return youName()}catch(e){return''}})(),R=seeded(catHash('reel:'+key)),nmR=nm&&nm.length>1?new RegExp('(^|[^A-Za-z])'+nm.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'($|[^A-Za-z])'):null;
    const E=(S.diary||[]).filter(e=>e&&e.t>=t0&&e.t<t1&&e.text&&!/^(Weather|Rest|Doodle|While you were away|Posted|Town)$/.test(e.tag||''));if(E.length<3)return null;
    // one scene a day at most; big days, the day you came by and a mix of places first
    const by={};for(const e of E){const d=dkey(e.t),pid=String(e.k||'').split('.')[0]||(PLACES.find(p=>p.name===e.place)||{}).id||'',k=wxfKind(pid,e.tag,e.text),you=!!(nmR&&nmR.test(e.text)),sc=(e.big?3:0)+(you?4:0)+(k[1]!=='day'?1:0)-(/^Getting better at/.test(e.text)?2.5:0)+R()*.5;if(!by[d]||by[d].sc<sc)by[d]={e,pid,k,you,sc}}
    const S0=Object.values(by).sort((a,b)=>b.sc-a.sc),kn=new Set(),L1=[],L2=[];for(const o of S0){(kn.has(o.k[1])?L2:L1).push(o);kn.add(o.k[1])}// a mix of kinds of day first
    const L=L1.concat(L2).slice(0,5).sort((a,b)=>a.e.t-b.e.t);if(L.length<3)return null;
    const used=new Set(),cast=new Set(['mocha']),wx=L.map(o=>{if(o.you&&/\b(went|floated|go|went over) (over )?to [^.]{0,24}cabin|knocked|nobody home/i.test(o.e.text))o.k=['house','call'];const B=WXF_LINE[o.you&&o.k[1]!=='call'?'you':o.k[1]]||WXF_LINE.day;let big=B[Math.floor(R()*B.length)];if(used.has(big))big=B.find(b=>!used.has(b))||WXF_LINE.day[0];used.add(big);
      let co=null;for(const c of CAST){const f=c.name.split(' ')[0];if(f.length>2&&new RegExp('\\b'+f+'\\b').test(o.e.text)&&WKIT.FOLKB[c.id]){co=c.id;break}}if(!co&&o.you&&o.k[1]!=='call')co='guy';if(!co){const k=KEEPERS.find(k=>k.shop===o.pid);if(k&&WKIT.FOLKB[k.id])co=k.id}if(!co&&o.k[1]==='wend')co='wendell';
      if(co)cast.add(co);const h=hourAt(o.e.t);let snow=false;try{snow=WX.at(o.e.t)==='snow'}catch(e){}return{big,cap:wxfCap(o.e.text),prop:o.k[0],co,you:o.you,night:h<7||h>=18||o.k[1]==='dark',dk:o.k[1]==='dark',snow,seed:Math.floor(R()*1e6)}});
    wxF.reel={title:WXF_TITLE[Math.floor(R()*WXF_TITLE.length)],year:sat.getFullYear(),by:'the Rain City Newsreel',theme:'mocha',me:1,wk:key,wx,cast:[...cast],scenes:wx.map(s=>s.big.toLowerCase().replace(/[.!?]+$/,'').replace(/[.!?] /g,', ')),facts:['the ghost in it looks a lot like me','I look taller on the big screen','somebody in the back row clapped at my part','the sandwich was not acting']}}catch(e){wxF.err='reel:'+e.message;wxF.reel=null}
  return wxF.reel}
// reel windows: the cinema on Saturday from 19:30, the TVs all Sunday
function wxfOn(t,where){const d=new Date(t),w=d.getDay(),h=d.getHours()+d.getMinutes()/60;if(where==='cinema')return w===6&&h>=19.5;return w===0}
// ---- the cut-outs: one figure per call, drawn by the game's renderer on layer 6 (the lights see layer 6 only while drawing), read back once
const wxfBox=new THREE.Box3();
function wxfDraw(g,yaw){const W=96,H=128,F=wxF;if(!F.rt){F.rt=new THREE.WebGLRenderTarget(W,H);F.px=new Uint8Array(W*H*4);F.cam=new THREE.PerspectiveCamera(16,W/H,.5,80);F.cam.layers.set(6)}
  g.traverse(o=>o.layers.set(6));g.position.set(0,.3,0);g.rotation.y=yaw;scene.add(g);g.updateMatrixWorld(true);const u=g.userData;let top=u&&u.wk&&u.top*(g.scale?g.scale.y:1);if(!top){wxfBox.setFromObject(g);top=wxfBox.max.y-.3}
  const c=F.cam,sp=Math.max(1.2,top+.25),d=sp/2/Math.tan(8*Math.PI/180),cy=.3+top*.5;c.aspect=W/H;c.position.set(0,cy+d*.05,d);c.lookAt(0,cy,0);c.updateProjectionMatrix();c.updateMatrixWorld();
  const Ls=[];scene.traverse(o=>{if(o.isLight)Ls.push(o)});const K=Ls.map(l=>[l,l.intensity,l.color.clone(),l.groundColor&&l.groundColor.clone(),l.position.clone(),l.layers.mask]);let sn=0;
  for(const l of Ls){l.layers.enable(6);if(l.isHemisphereLight){l.intensity=.7;l.color.set('#dfe3f0');l.groundColor.set('#9a958a')}else if(l.isDirectionalLight&&!sn){sn=1;l.intensity=.5;l.color.set('#fff4e6');l.position.set(l.target.position.x-19,l.target.position.y+77,l.target.position.z+34)}else l.intensity=0}
  const R=renderer,prt=R.getRenderTarget(),pa=R.getClearAlpha(),pc=new THREE.Color();R.getClearColor(pc);const au=R.shadowMap.autoUpdate,nu=R.shadowMap.needsUpdate,bg=scene.background,fg=scene.fog,fn=fg&&fg.near,ff=fg&&fg.far,B=BENDC.clone(),up=BENDUP.clone(),by=BEND.value.y,t0=performance.now();
  R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=false;scene.background=null;if(fg){fg.near=900;fg.far=1e4}BENDC.copy(c.position);BEND.value.y=900;
  try{R.setRenderTarget(F.rt);R.setClearColor(0,0);R.clear();R.render(scene,c);R.readRenderTargetPixels(F.rt,0,0,W,H,F.px)}finally{for(const [l,i,c0,g0,p0,m] of K){l.intensity=i;l.color.copy(c0);if(g0)l.groundColor.copy(g0);l.position.copy(p0);l.layers.mask=m}R.setRenderTarget(prt);R.setClearColor(pc,pa);R.shadowMap.autoUpdate=au;R.shadowMap.needsUpdate=nu;scene.background=bg;if(fg){fg.near=fn;fg.far=ff}BENDC.copy(B);BENDUP.copy(up);BEND.value.y=by;scene.remove(g)}
  F.ms=+(performance.now()-t0).toFixed(1);
  // a silent-film grey: people darker (cut-outs with a little inner detail), the ghost stays pearl white with his dark eyes; y0..y1 = the rows the figure fills
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d'),id=x.createImageData(W,H),P=F.px,me=!!(u&&u.wxMe);let y0=H,y1=0;
  for(let q=0;q<H;q++)for(let p=0;p<W;p++){const i=((H-1-q)*W+p)*4,o=(q*W+p)*4,a=P[i+3];if(!a)continue;const l=(.2126*P[i]+.7152*P[i+1]+.0722*P[i+2])/255,v=me?Math.min(1,.16+1.02*l):Math.min(1,.17+.78*l);id.data[o]=id.data[o+1]=id.data[o+2]=Math.round(v*255);id.data[o+3]=a;if(q<y0)y0=q;if(q>y1)y1=q}
  // a thin dark edge round every cut-out, so a grey figure still reads against the grey town and the white ghost against a pale sky
  const D=id.data,ol=me?52:18,A=(q,p)=>P[((H-1-q)*W+p)*4+3];for(let q=1;q<H-1;q++)for(let p=1;p<W-1;p++){const o=(q*W+p)*4;if(A(q,p)>=128)continue;if(A(q,p+1)>=128||A(q,p-1)>=128||A(q+1,p)>=128||A(q-1,p)>=128){D[o]=D[o+1]=D[o+2]=ol;D[o+3]=Math.max(D[o+3],me?170:230)}}
  x.putImageData(id,0,0);return{cv,top,y0,y1,ppm:H/sp}}
// Mocha: a copy of his own body (sheet, face, cheeks, hat or scarf if he wears them; awake eyes, his smile); the others: the WKIT body of the cast, or your guy
function wxfMake(id){if(id==='mocha'){const g=body.clone(true),B=body.children;for(let i=0;i<B.length&&i<g.children.length;i++){const o=B[i],c=g.children[i];if(sleepEyes.includes(o)||o===mouthO||/^mo:/.test(o.name||''))c.visible=false;else if(eyes.includes(o)||o===smile||moCk.includes(o)||arms.includes(o)||o===shell)c.visible=true}
    g.rotation.set(0,0,0);g.position.set(0,.5,0);g.scale.copy(body.scale);const s=new THREE.Group();s.add(g);s.userData.wxMe=1;if(mocha.scale)s.scale.copy(mocha.scale);return[s,.25]}
  if(id==='guy')return[WKIT.wkMake(WKIT.you.table(),{mat:WKIT.WKY,nofar:1}),-.35];
  return[WKIT.wkMake(id,{nofar:1}),-.42]}
function wxfPrep(id){if(wxF.fig[id])return wxF.fig[id];let g=null;try{const m=wxfMake(id);g=m[0];const u=g.userData;if(u&&u.wk){u.st.mv=0;u.st.pose=null;u.wk.ph=0;u.wk.md='';u.wk.bt=9;u.wk.late=0;if(u.head)u.head.rotation.set(0,0,0);WKIT.wkPose(u,0,1.2)}
    wxF.fig[id]=wxfDraw(g,m[1]);wxF.n++}catch(e){wxF.err='fig:'+id+':'+e.message;wxF.fig[id]={cv:null}}
  // a fresh figure owns its skinned geometry: free it (materials are the town's, shared; Mocha's copy shares his own geometry and is only dropped)
  try{if(g&&id!=='mocha')g.traverse(o=>{if(o.isSkinnedMesh&&o.geometry)o.geometry.dispose()})}catch(e){}return wxF.fig[id]}
function wxfQueue(){const r=wxF.reel;if(!r)return;for(const id of r.cast)if(!wxF.fig[id]&&!wxF.q.includes(id))wxF.q.push(id)}
// ---- drawing: 320 x 180 like the old films (the TVs scale it)
function wxfGrad(g,k,f){let m=wxF.G.get(g);if(!m){m={};wxF.G.set(g,m)}return m[k]||(m[k]=f())}
function wxfProp(g,k,x,y,t){if(!k)return;g.fillStyle='#141414';g.strokeStyle='#141414';const R=(a,b,w,h)=>g.fillRect(x+a,y+b,w,h),C=(a,b,r)=>{g.beginPath();g.arc(x+a,y+b,r,0,7);g.fill()};
  if(k==='train'){R(-40,-34,62,30);R(10,-50,14,18);R(-40,-6,62,4);for(const a of [-30,-10,12])C(a,0,6);g.fillStyle='rgba(60,60,60,.5)';for(let i=0;i<4;i++){g.beginPath();g.arc(x+18-i*12,y-60-i*7+Math.sin(t*2+i)*2,6+i*2,0,7);g.fill()}}
  else if(k==='pot'){R(-22,-26,44,26);R(-28,-28,56,5);R(-30,-20,6,4);R(24,-20,6,4);g.fillStyle='rgba(90,90,90,.55)';for(let i=0;i<3;i++){g.beginPath();g.arc(x-10+i*10,y-40-((t*12+i*9)%22),4+i,0,7);g.fill()}}
  else if(k==='fish'){g.beginPath();g.ellipse(x,y-14,26,10,0,0,7);g.fill();g.beginPath();g.moveTo(x+22,y-14);g.lineTo(x+36,y-24);g.lineTo(x+36,y-4);g.fill();R(-34,-4,68,4)}
  else if(k==='books'){for(let i=0;i<6;i++)R(-24+(i%2)*4,-8-i*8,44-(i%3)*6,7);R(-30,-2,60,3)}
  else if(k==='bike'){g.lineWidth=3;for(const a of [-20,20]){g.beginPath();g.arc(x+a,y-12,12,0,7);g.stroke()}g.beginPath();g.moveTo(x-20,y-12);g.lineTo(x-4,y-30);g.lineTo(x+14,y-30);g.lineTo(x+20,y-12);g.moveTo(x-4,y-30);g.lineTo(x,y-12);g.lineTo(x-20,y-12);g.moveTo(x+14,y-30);g.lineTo(x+12,y-38);g.stroke()}
  else if(k==='boat'){const b=Math.sin(t*1.6)*2;R(-40,-14+b,80,12);R(-10,-32+b,24,18);R(-2,-44+b,5,12);g.strokeStyle='#2a2a2a';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();for(let a=-60;a<=60;a+=6)g.lineTo(x+a,y+2+i*5+Math.sin(a*.12+t*2+i)*1.5);g.stroke()}}
  else if(k==='needle'){R(-3,-88,6,88);g.beginPath();g.ellipse(x,y-80,22,6,0,0,7);g.fill();R(-1,-104,2,18);g.beginPath();g.moveTo(x-16,y);g.lineTo(x,y-50);g.lineTo(x+16,y);g.lineWidth=3;g.stroke()}
  else if(k==='fern'){R(-14,-18,28,18);for(let i=0;i<7;i++){const a=-1.2+i*.4+Math.sin(t+i)*.05;g.beginPath();g.ellipse(x+Math.sin(a)*20,y-30-Math.cos(a)*12,5,18,a,0,7);g.fill()}}
  else if(k==='disc'){C(0,-26,22);g.fillStyle='#9a9a9a';C(0,-26,5)}else if(k==='reel'){C(-14,-40,14);C(16,-40,14);R(-20,-24,40,22)}
  else if(k==='coin'){C(0,-20,16);g.fillStyle='#9a9a9a';C(0,-20,9)}else if(k==='star'){g.beginPath();for(let i=0;i<10;i++){const r=i%2?8:18,a=i*Math.PI/5+t*.4;g.lineTo(x+Math.sin(a)*r,y-26-Math.cos(a)*r)}g.fill()}
  else if(k==='flag'){R(-1,-50,3,50);g.beginPath();g.moveTo(x+2,y-50);g.lineTo(x+28+Math.sin(t*3)*2,y-43);g.lineTo(x+2,y-36);g.fill()}
  else if(k==='house'){R(-26,-30,52,30);g.beginPath();g.moveTo(x-32,y-30);g.lineTo(x,y-52);g.lineTo(x+32,y-30);g.fill();g.fillStyle='#bdbdbd';R(-6,-16,12,16);R(12,-24,8,8)}
  else if(k==='gift'){R(-18,-26,36,26);R(-21,-30,42,6);g.fillStyle='#9a9a9a';R(-3,-30,6,30);g.beginPath();g.ellipse(x-7,y-33,7,4,.4,0,7);g.ellipse(x+7,y-33,7,4,-.4,0,7);g.fill()}
  else if(k==='tea'){R(-16,-20,32,18);R(16,-16,6,8);R(-30,-2,60,3)}else if(k==='bag'){R(-16,-30,32,30);g.lineWidth=3;g.beginPath();g.arc(x,y-30,9,Math.PI,0);g.stroke()}
  else{R(-2,-70,4,70);R(-8,-76,16,8);g.fillStyle='rgba(230,230,230,.35)';C(0,-70,12)}}
// the picture waits on its intertitle until its own cut-outs are drawn (they jump the queue), so no stand-in shapes are ever shown
function wxfNeed(id){if(!id||wxF.fig[id])return true;const i=wxF.q.indexOf(id);if(i>0)wxF.q.splice(i,1);if(i!==0)wxF.q.unshift(id);return false}
function wxfReady(s){const a=wxfNeed(s.co),b=wxfNeed('mocha');return a&&b}
// a cut-out at its true size (34 px a metre), feet at y; until it is drawn, a plain silhouette of the right size
function wxfFig(g,id,x,y,flip){const f=wxF.fig[id];if(!f||!f.cv){if(!f&&!wxF.q.includes(id))wxF.q.push(id);const me=id==='mocha',h=me?40:70;g.fillStyle=me?'#ededed':'#1c1c1c';g.beginPath();g.ellipse(x,y-h*.62,h*.3,h*.4,0,0,7);g.fill();g.fillRect(x-h*.3,y-h*.62,h*.6,h*.62);if(me){g.fillStyle='#222';g.fillRect(x-6,y-h*.72,3,5);g.fillRect(x+3,y-h*.72,3,5)}return}
  const s=34/f.ppm,w=f.cv.width*s,h=f.cv.height*s,base=(f.y1+1)*s;g.save();g.translate(x,y);if(flip)g.scale(-1,1);g.drawImage(f.cv,-w/2,-base,w,h);g.restore()}
// a small seeded random for the cut-out town (no closure per frame)
function wxfR(){wxF.rs=(wxF.rs*1664525+1013904223)>>>0;return wxF.rs/4294967296}
function wxfPic(g,sc,p,dur,t,W,H){wxF.rs=sc.seed>>>0;const k=p/dur,R=wxfR,dark=sc.night;
  g.fillStyle=wxfGrad(g,dark?'sn':'sd',()=>{const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,dark?'#2a2a2a':'#dadada');q.addColorStop(1,dark?'#555':'#8a8a8a');return q});g.fillRect(0,0,W,H);
  const blk=sc.dk;if(dark&&!blk){g.fillStyle='#ddd';g.beginPath();g.arc(250,34,12,0,7);g.fill()}
  // the black cut-out town (seeded per scene), a lit window or two at night
  g.fillStyle='#2b2b2b';let x=0;while(x<W){const w=18+Math.floor(R()*26),h=36+Math.floor(R()*54);g.fillRect(x,H-50-h,w,h+2);if(R()<.4){g.beginPath();g.moveTo(x-2,H-50-h);g.lineTo(x+w/2,H-62-h);g.lineTo(x+w+2,H-50-h);g.fill()}if(dark&&!blk&&R()<.6){g.fillStyle='#bbb';g.fillRect(x+5,H-40-h,5,6);g.fillStyle='#2b2b2b'}x+=w+2}
  g.fillStyle=sc.snow?'#f2f2f2':'#3a3a3a';g.fillRect(0,H-52,W,52);g.fillStyle=sc.snow?'#cfcfcf':'#4a4a4a';g.fillRect(0,H-52,W,2);
  const gy=H-44;wxfProp(g,sc.prop,92,gy,t);
  // the ghost floats in, meets the scene, hops once, floats on; the co-star stands and bobs
  const e=Math.min(1,k/.4),mx=-30+190*(e*e*(3-2*e))+(k>.82?(k-.82)/.18*170:0),hop=k>.5&&k<.6?Math.sin((k-.5)/.1*Math.PI)*10:0,my=gy-2-Math.sin(t*3.2)*2.5-hop-6;
  if(blk){g.fillStyle=wxfGrad(g,'gl',()=>{const q=g.createRadialGradient(0,0,4,0,0,70);q.addColorStop(0,'rgba(255,255,255,.42)');q.addColorStop(1,'rgba(255,255,255,0)');return q});g.save();g.translate(mx,my-40);g.fillRect(-70,-70,140,140);g.restore()}
  // when he floats on past his co-star he goes behind them (drawn first), never through their face
  const cy=gy+2-Math.abs(Math.sin(t*1.4))*1.2,pass=k>.82;if(pass)wxfFig(g,'mocha',mx,my,mx>236);if(sc.co)wxfFig(g,sc.co,236,cy,false);if(!pass)wxfFig(g,'mocha',mx,my,mx>236);
  if(sc.snow){g.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<40;i++)g.fillRect((i*53+t*18)%W,(i*29+t*36)%(H-50),2,2)}}
// the drawFilm branch for theme 'mocha' (the old films are drawn as before)
function wxfFilm(o){const c=byId.cinema,sc=o?o.sc:c&&c.screen,M=o||MOVIE;if(!sc||!M)return;const g=sc.c.getContext('2d'),f=M.film,el=o?o.el:T-MOVIE.start,L=M.len,W=320,H=180;g.save();if(o)g.scale(sc.c.width/W,sc.c.height/H);
  const card=(lines,big)=>{g.fillStyle='#111';g.fillRect(0,0,W,H);g.strokeStyle='#ddd';g.lineWidth=2;g.strokeRect(14,12,W-28,H-24);g.strokeRect(20,18,W-40,H-36);g.fillStyle='#eee';g.textAlign='center';lines.forEach((t,i)=>{g.font=(i===0&&big?'700 21px Georgia,serif':'italic 14px Georgia,serif');g.fillText(t,W/2,H/2-((lines.length-1)*14)+i*28)})};
  if(el<7){card(f.c0||(f.c0=['',String(f.year),'by '+f.by]),true);let fs=21;g.font='700 21px Georgia,serif';while(g.measureText(f.title).width>W-56&&fs>12){fs--;g.font=`700 ${fs}px Georgia,serif`}g.fillText(f.title,W/2,H/2-28)}else if(el>L-6)card(f.c1||(f.c1=['The End']),true);
  else{const n=f.wx.length,seg=(L-13)/n,si=Math.min(n-1,Math.floor((el-7)/seg)),le=el-7-si*seg,s=f.wx[si],it=seg*.28;
    if(le<it||!wxfReady(s)){let L2=s.bl;if(!L2){L2=s.bl=[];let l='';for(const x of s.big.split(' ')){if((l+' '+x).trim().length>22&&l){L2.push(l);l=x}else l=(l+' '+x).trim()}if(l)L2.push(l)}g.fillStyle='#111';g.fillRect(0,0,W,H);g.strokeStyle='#ddd';g.lineWidth=2;g.strokeRect(14,12,W-28,H-24);g.fillStyle='#eee';g.textAlign='center';g.font='700 19px Georgia,serif';L2.forEach((t,i)=>g.fillText(t,W/2,H/2+7-(L2.length-1)*12+i*24))}
    else{wxfPic(g,s,le-it,seg-it,el,W,H);if(s.cap){g.font='italic 12.5px Georgia,serif';if(!s.cl){const L=[];let l='';for(const w of s.cap.split(' ')){const t=l?l+' '+w:w;if(l&&g.measureText(t).width>W-26){L.push(l);l=w}else l=t}if(l)L.push(l);if(L.length>2){L.length=2;L[1]=L[1].replace(/[\s,;:.]*\S*$/,'')+'…'}s.cl=L}
      const n2=s.cl.length,bh=10+n2*15;g.fillStyle='rgba(0,0,0,.7)';g.fillRect(0,H-bh,W,bh);g.fillStyle='#f4f4f4';g.textAlign='center';for(let i=0;i<n2;i++)g.fillText(s.cl[i],W/2,H-bh+16+i*15)}}
    // the scene about you: the small ghost in the seats hides behind his popcorn for a moment (once a showing; his own popcorn hold, lifted to his face)
    try{if(s.you&&!o&&G.act&&G.act.fx==='movie'&&wxF.hid!==f.wk+':'+si&&le>it+1.5){wxF.hid=f.wk+':'+si;wxF.hide=performance.now()}}catch(e){}}
  g.globalAlpha=.08+Math.random()*.06;g.fillStyle='#fff';g.fillRect(0,0,W,H);g.globalAlpha=1;g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1;if(Math.random()<.4){const x=Math.random()*W;g.beginPath();g.moveTo(x,0);g.lineTo(x+Math.random()*4,H);g.stroke()}
  g.fillStyle=wxfGrad(g,'vg',()=>{const q=g.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,W*.65);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.55)');return q});g.fillRect(0,0,W,H);g.restore();sc.t.needsUpdate=true}
{const d0=drawFilm;drawFilm=function(o){const f=o?o.film:MOVIE&&MOVIE.film;if(f&&f.theme==='mocha'){try{return wxfFilm(o)}catch(e){wxF.err='draw:'+e.message;try{(o?o.sc:byId.cinema.screen).c.getContext('2d').restore()}catch(_){}return}}return d0.apply(this,arguments)}}
// the learned-facts list is for real films only
{const a0=addLearned;addLearned=function(topic){try{if(wxF.reel&&String(topic).startsWith(wxF.reel.title))return}catch(e){}return a0.apply(this,arguments)}}
// he goes to the pictures on Saturday evening the way he goes anywhere: one more weighted act (the old movie act stays as it is)
const WXF_ACT={p:'cinema',s:'seat',doing:'watching the Saturday movie',tags:['movies','stories'],need:{fun:40,curious:25},fx:'movie',mind:true,hw:1.6,ok:t=>{if(!wxfOn(t,'cinema')||hourAt(t)>=22.5)return false;const r=wxfReel(t);if(!r)return false;WXF_ACT.film=r;return!(S.seen||[]).slice(-3).includes(r.title)}};
try{ACTS.push(WXF_ACT);I5.acts.push(WXF_ACT)}catch(e){wxF.err='act:'+e.message}
// the popcorn beat: his own popcorn hold (moHold 'corn') lifted up to his eyes for about four seconds, then down again
{const h0=moHold;moHold=function(k,t,V){h0.apply(this,arguments);try{if(k==='corn'&&wxF.hide){const e=(performance.now()-wxF.hide)/1e3;if(e>4.6){wxF.hide=0;return}const u=Math.min(1,e/.45,(4.6-e)/.6),w=u*u*(3-2*u),T=moT;T[1]+=.3*w;T[4]+=.3*w;T[7]+=.3*w;T[8]-=.04*w;T[2]-=.04*w;T[5]-=.04*w}}catch(e){}}}
// during the window, a film he starts at the cinema is the reel
{const s0=startMovie;startMovie=function(a){try{if(a&&a.fx==='movie'&&wxfOn(Date.now(),'cinema')){const r=wxfReel(Date.now());if(r){a.film=r;wxfQueue()}}}catch(e){}return s0.apply(this,arguments)}}
// ---- the slow tick (1 Hz, from the house ticker GOV.every): the reel, the TVs, the cinema when you look in, one cut-out at a time
function wxfTick(){const now=Date.now(),dw=new Date(now).getDay(),sat=dw===6,sun=dw===0,h=hourAt(now);
  const r=(sat&&h>=12)||sun?wxfReel(now):null;if(r){wxfQueue();if(wxF.q.length)wxfPrep(wxF.q.shift())}
  // Sunday: Wendell's late show and your cabin TV play it; any other day they play their old film again
  try{if(sun&&r){if(TV.film!==r){if(TV.film&&!TV.film.me)wxF.tvF=TV.film;TV.film=r}if(typeof CB==='object'&&CB&&CB.film!==r){if(CB.film&&!CB.film.me)wxF.cbF=CB.film;CB.film=r}}
    else{if(TV.film&&TV.film.me)TV.film=wxF.tvF||null;if(typeof CB==='object'&&CB&&CB.film&&CB.film.me)CB.film=wxF.cbF||null}}catch(e){}
  // the cinema plays it by itself from 20:00 to 22:00 while its room is open to the view and nobody started a film
  const c=byId.cinema,on=!!(r&&sat&&h>=20&&h<22&&!MOVIE&&c&&c.screen&&(c.inVis||IN.P===c));if(on){if(!wxF.auto){wxF.auto=1;setMarquee(r.title)}}else if(wxF.auto){wxF.auto=0;if(!MOVIE){try{drawIdleScreen();setMarquee(null)}catch(e){}}}}
function wxfFrame(dt){if(!wxF.auto||(wxF.last+=dt)<.125)return;wxF.last=0;const r=wxF.reel;if(!r)return;if(wxF.tz==null)wxF.tz=new Date().getTimezoneOffset()*6e4;const el=Math.max(0,Math.floor(((Date.now()-wxF.tz)%864e5)/1e3)-72000)%MOVIE_LEN;drawFilm({sc:byId.cinema.screen,film:r,el,len:MOVIE_LEN})}
GOV.every('wxFilm',8,dt=>{try{if((wxF.t1+=dt||0)>=1){wxF.t1=0;wxfTick()}wxfFrame(dt||0)}catch(e){wxF.err='tick:'+e.message}});
