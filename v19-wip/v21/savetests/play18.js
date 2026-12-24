// plays v18 for several game days in one browser storage; keeps every key of the storage in s18-play.json (and photos)
const {rig,fs,W,KEY}=require('./rig.js');const P=process.argv[2]||'s18-play',DAYS=(process.argv[3]||'0,1,2,3,5,8').split(',').map(Number),T0=Date.parse('2026-12-01T10:12:00-08:00'),prev=process.argv[4];
(async()=>{const R=await rig(),D=await R.dev('PLAY',{ver:'old',acct:false});if(prev)await D.seed(JSON.parse(fs.readFileSync(W+prev,'utf8')));
for(const d of DAYS){D.now=T0+d*864e5+(d%3)*3.1*36e5;const p=await D.open(2500);
 if(d===0){await p.evaluate(()=>{const s=document.querySelector('#say');s.value='my name is Sam';document.querySelector('#chat').requestSubmit()});await p.waitForTimeout(600);await p.evaluate(()=>{const s=document.querySelector('#say');s.value='i like oysters and rainy walks';document.querySelector('#chat').requestSubmit()});}
 const log=await D.ev(`(()=>{const out=[],t=(n,f)=>{try{const r=f();out.push(n+':'+(typeof r==='object'?JSON.stringify(r):r).toString().slice(0,70))}catch(e){out.push(n+' ERR '+e.message)}},d=${d};
 S.coins=Math.max(S.coins,400);S.you.coins=Math.max(S.you.coins,3000);
 if(d===0){t('phone',()=>buyGear('phone',{color:'#8fb7d9'},Date.now(),false));t('bike',()=>buyGear('bike',{},Date.now(),false));t('name',()=>{S.you.name='Sam';S.you.hometown='Tacoma';return 1})}
 for(const pl of ['oddments','evergreen','antiques','thrift','books','petstore','vinyl','records','kitchen','clothes','market','toys','hardware','plants'])t('buy '+pl,()=>{const L=stockFor(pl)||[];return L.slice(0,3).map(e=>{const r=buySlot(pl,e.slot,{force:1});return r.ok?e.code:r.why}).join()});
 t('shops',()=>Object.keys(DISPLAY).filter(k=>(stockFor(k)||[]).length).map(k=>{const L=stockFor(k);const r=buySlot(k,L[d%L.length].slot,{force:1});return k+' '+(r.ok?L[d%L.length].code:r.why)}).join());
 t('order',()=>orderBuy(ORDER[d%3][1]));
 t('look',()=>{const L=S.you.look.slice();L[4]=(L[4]+3)%19;L[5]=(d*2)%13;L[11]=d%12;applyLook(L);if(d>=2)S.you.outfits=[L.slice(),L.slice(),null];return L.join()});
 t('ow',()=>owBuy(d%RAINY.length));
 t('selfie',()=>takeSelfie('day '+d,byId.cafe.name,true));t('album',()=>youPhoto());t('album2',()=>d<4?youPhoto():0);
 t('text',()=>sendText(['good morning ghost','what are you doing','i saw a heron today','do you like soup','come over later','happy friday'][d%6]));
 t('letter',()=>{const b=(S.mail||[]).filter(l=>!l.reply);return b.length});
 t('discover',()=>{for(const id of ['hill','gumwall','lighthouse'].slice(0,1+d))discover(byId[id]);return S.discovered.join()});
 t('cup',()=>{S.you.home.lv=Math.max(S.you.home.lv,[1,2,3,4,5,6][Math.min(5,d)]);return S.you.home.lv});
 t('cab',()=>{const L=stk(S.you.store);const rooms=CABIN_ROOMS[Math.max(1,S.you.home.lv)]||CABIN_ROOMS[6];let n=0;for(const e of L){if(n>=5)break;const it=CAT.by[e.code];if(!dPlaceable(it))continue;const r=rooms[n%rooms.length];const x=r.x0+1+((n*1.7+d*.9)%Math.max(1,(r.x1-r.x0)-2)),z=r.z0+1+((n*1.3+d*.6)%Math.max(1,(r.z1-r.z0)-2));const k=cabPlace(e.code,e.v,x,z,n&3,r.id);if(k){n++;e.n--}}S.you.store=stkS(L.filter(e=>e.n>0));cabBuild();return n});
 t('wall',()=>{const g=S.you.home.rooms.great;g.wp=1+d%4;g.fl=1+d%3;S.you.home.paint=d&1;return g.wp});
 t('rec',()=>recBuy(Object.keys(RECBY)[d]));t('pet',()=>d===1?adoptPet({species:'cat',name:'Olive'},Date.now(),'pet store'):0);t('decor',()=>buyDecor(Object.keys(DECOR)[d%9]));
 t('wend',()=>{S.wend.caps+=2;return S.metW=true});t('paint',()=>{const f=makePainting;return typeof f});
 t('pin',()=>{const id=(S.posts||[]).find(p=>!p.kind);return id&&typeof pinPhoto==='function'?pinPhoto(id.id):0});
 t('goal',()=>JSON.stringify(S.goal));
 return out})()`);console.log('day',d,JSON.stringify(log).slice(0,1700));
 for(let i=0;i<3;i++){await p.evaluate(()=>{for(let k=0;k<4;k++)try{__mocha.tick(40,.05)}catch(e){}});await p.waitForTimeout(500)}
 await p.evaluate(()=>{try{__mocha.openMail()}catch(e){}});await D.ev(`(()=>{const b=(S.mail||[])[0];if(b&&!b.reply){try{writeBack(b.id,'thank you, it made my day')}catch(e){}}Object.assign(SET,{pace:'slow',lookS:'fast',dots:true});if(SET.snd)SET.snd.v=.4;saveSet();return 1})()`);
 await p.waitForTimeout(9000);const s=await D.lsv();console.log('  after',s.diary.length,'diary',s.items.length,'items',s.coins,s.you.coins,'album',s.you.album.length,'posts',s.posts.length,'texts',s.texts.length,'mail',s.mail.length,'errs',D.errs.length,D.errs.slice(0,3));await D.shut(p)}
const L=await D.ls();fs.writeFileSync(W+P+'.json',JSON.stringify(L));console.log(Object.entries(L).map(([k,v])=>k+':'+v.length).join(' '));await R.close();process.exit(0)})().catch(e=>{console.error(e);process.exit(1)})
