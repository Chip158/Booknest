// ---- LIFE 3: THE TALK CARD. Three pages, his face in the picture, a body that answers ----
function krlTalkShot(dt){if(!TK.open||TK.id!=='krampus'||IN.on||V21P.arv&&!V21P.arv.end)return null;const now=performance.now();let k=KL.tk;if(!k){let m={bad:1};try{m=krlAim(4.6,.55,1)}catch(e){}k=KL.tk={m,t:0,rb:.66}}if(k.m.bad)return null;
 if(now>k.t){k.t=now+260;const r=CARD.getBoundingClientRect(),w=r.width>innerWidth*.75;if(r.height){k.rb=Math.min(k.rb,clamp((r.top-6)/innerHeight,.42,w?.66:.85));if(!w){k.rb=.98;k.px=r.left+r.width/2>innerWidth/2?r.left/2/innerWidth:(r.right+innerWidth)/2/innerWidth}else k.px=null}}
 const g=KR.ps&&/^(give|private|write|list)$/.test(KR.ps.n);return{a:k.m.a,lat:k.m.l*.5,solo:1,px:k.px,h:2.15,rt:.135,rb:k.rb,bot:g?.85:.62,w:g?2.8:2.45,s:3.2}}
const krlHook=f=>()=>{KL.hook=performance.now();talkClose(true);setTimeout(()=>{try{f()}catch(e){krE(e,'button')}},90)};
const krlCan=()=>!IN.on&&!KR.on&&!KR.pos().in;
// what he does with his body while he says it: [pose, seconds]
const KRLPO={scary:['boo',2.6],boo:['hide',2.8],kind:['shy',4.5],compliment:['shy',4.5],thanks:['shy',3.6],about:['private',3.4],bye:['wave',2.4],name:['list',5],joke:['list',5],'new':['write',4.6],howareyou:['write',4.6],story:['shy',3.4],rec:['point',3],weather:['point',2.8],pal:['write',4.2],mocha:['shy',2.6],merry:['shy',4.2],trip:['shy',4]};
{const n0=npcReply;npcReply=function(id,k,ctx){const r=n0.apply(this,arguments);if(id==='krampus'&&TK.open&&TK.id===id&&!KR.on)try{const q=KRLPO[k==='krask'?(ctx&&ctx.po)||'point':k];if(q&&(k!=='about'||(p21S().ab.krampus|0)>2))KR.pose(q[0],q[1],q[0]==='list'?{up:1}:undefined);if(k==='kind'||k==='compliment'||k==='thanks')emote(KR.o,'sweat',1.6)}catch(e){krE(e,'pose')}return r}}
// ---- more he can be asked about when you type. All of it true for him; no line twice ----
KRX.ask.unshift([/punish|kidnap|\b(eat|take|steal|hurt)\b.*(people|kids?|children|child|me)\b/,"no. never. that is an old story and the man who told it had been in a cellar with cheese. i eat soup"],
 [/(what|say).*your name|who are you/,"i am Krampus. nobody has ever asked for the rest. there is no rest"]);
KRX.ask.push(
 [/merry christmas|happy christmas|happy holidays/,"yes. that. you too. ...i practised saying it. it came out by itself"],
 [/happy new year/,"thank you. it is very clean. i am holding it by the edges"],
 [/\blist\b|\bbook\b|naughty|\bnice list/,"volume nine. the first eight are propping up my bed. they are very small crimes. it is a very low bed"],
 [/\bhorns?\b/,"they are real. they are also where i keep a sock in winter. do not ask me to hold wreaths. ...fine. one wreath"],
 [/\bgoat\b|what are you|are you (a|an|real)\b/,"half goat, half opinion. on forms i write 'mountain spirit'. marigold has a stamp for it"],
 [/how old|your age/,"i stopped counting at the invention of the doorbell. it took the surprise out of the work"],
 [/caboose|where.*(live|sleep)|your (house|home)|curtain/,"behind the station. red. the doormat says GO AWAY. please ignore it. everybody does"],
 [/\btrain\b|ticket/,"i have a ticket for january sixth. one way. it is a very nice ticket. i have forty of them"],
 [/licorice/,"the bad coal. black, a little salty, sticks to everything. we have a lot in common"],
 [/family|mother|father|brother|sister|parents/,"i have a mother in the mountains. she knits. she asks every year if i have frightened anybody nice"],
 [/love you|like you|best friend|\bfriends?\b/,"i. what. ...that is not a crime. i do not know where to write it down. i am going to need a third book"],
 [/\bsorry\b|apolog/,"accepted. it is crossed out. it was a small one. i had written it in pencil on purpose"],
 [/\bsing\b|\bsong\b|carol/,"four bells, one song. it goes jing, jing, jing, and then somebody says 'come in, Krampus'"],
 [/\bdance\b/,"with these feet. one goes left and the other one is a hoof. ...only when nobody is looking. at five"],
 [/lonely|alone|miss (home|the mountains)/,"in the mountains it is quiet and everybody is afraid of you. here somebody brings soup. i have thought about it carefully. soup"],
 [/tamarack/,"he tells people i am loud. i tell people he is small. we have been doing this for a hundred years. do not stop us"],
 [/\bkids?\b|children|child/,"small people are not afraid of me. they ask if they may pull the bell. it is a queue now. it goes round the fountain"],
 [/christmas|\beve\b/,"my colleague does the roofs. i do the steps. one of us has a sleigh and one of us has knees"],
 [/present|gift/,"i give coal. it is warm, it is honest, and it never needs batteries"],
 [/weather|\brain\b|\bsnow\b/,"i have filed it. it is a thick file. this is a rainy town"],
 [/\bsoup\b/,"it appears on my step. i have opened an investigation. the witness is a leek"]);
{const A=KRX.ask,mv=[/merry christmas/,/happy new year/];// a greeting wins over the single word in it
 for(const re of mv.reverse()){const i=A.findIndex(q=>String(q[0]).includes(re.source));if(i>0)A.unshift(A.splice(i,1)[0])}}
{const i0=tkIntent;tkIntent=function(id,text){if(id==='krampus'){const m=String(text).toLowerCase();if(/\b(my|your) page\b|read me|what.*(wrote|written).*(about|on) me/.test(m)&&krlCan())return{k:'krpage',ctx:{}};if(/basket|carry me|\bride\b|climb in/.test(m)&&typeof KR.ride==='function'&&krlCan()&&!/what|why/.test(m))return{k:'krride',ctx:{}};if(/throw|\brings?\b/.test(m)&&typeof KR.rings==='function'&&krlCan())return{k:'krrings',ctx:{}};
   if(!/how'?s|where/.test(m)){for(const q of P21W.krampus.n)if(CASTB[q[0]]&&q[0]!=='tamarack'&&new RegExp('\\b'+krlFirst(q[0]).toLowerCase()+'\\b').test(m))return{k:'pal',ctx:{pal:q[0]}}}
   if(/what do you do|your (job|work)|\b(in|this) (summer|winter|spring|autumn|fall)\b/.test(m)){const s=/summer/.test(m)?'summer':/spring/.test(m)?'spring':/autumn|fall/.test(m)?'autumn':/winter/.test(m)?'winter':krSeason(Date.now());return{k:'krsea',ctx:{s}}}
   if(/good ?bye|\bbye\b|see you|good ?night/.test(m))return{k:'bye',ctx:{}};if(/^\W*(boo+|buh)\b/.test(m))return{k:'boo',ctx:{}}}return i0.apply(this,arguments)}}
{const n0=npcReply;npcReply=function(id,k,ctx){if(id==='krampus'&&k==='krsea'){const t=krPlain(p21Pick(KRX.sea[ctx&&ctx.s]||KRX.sea.winter));return{text:t,raw:t,src:'kr',intent:k}}if(id==='krampus'&&/^(krpage|krride|krrings)$/.test(k)){const f=k==='krpage'?()=>KR.page():k==='krride'?()=>KR.ride():()=>KR.rings();setTimeout(()=>{if(TK.open&&TK.id===id)krlHook(f)()},1500);const t=k==='krpage'?'one moment. i know it by heart. but it sounds better from the book':k==='krride'?'you may just get in. mind the twigs':'stand over there. i will pretend that i am a post';return{text:t,raw:t,src:'kr',intent:k}}
 if(id==='krampus'&&k==='hug'&&TK.open&&!KR.on&&krlCan()){setTimeout(()=>{if(TK.open&&TK.id===id)krlHook(krlHug)()},700);const t='why are your arms like that';return{text:t,raw:t,src:'kr',intent:k}}return n0.apply(this,arguments)}}
// ---- the hug: he does not know what to do for a second and a half. Then he does ----
function krlHug(){if(KR.on||!KR.o||KR.pos().hide)return false;const p=KR.pos(),d=dkey(Date.now());if(KR.hugD!==d){KR.hugD=d;KR.hugs=0}KR.hugs++;KR.mark('hg');const again=KR.hugs>2,L=again?KRX.hugAgain[0]:p21Pick(KRX.hug.concat(["i do not know where to put my horns. ...like this. oh. it is warm in here"]));
 // you step round him until the lens can see both of you from the side
 const b0=Math.atan2(YOU.x-p.x,YOU.z-p.z);let a0=b0,m=null;for(const da of [0,.5,-.5,1,-1,1.5,-1.5,2.1,-2.1]){const b=b0+da,x=p.x+Math.sin(b)*1.02,z=p.z+Math.cos(b)*1.02;if(!walkable(x,z)||!krOpen(x,z))continue;const q=krlPick(b,[[[6.2,5.4,4.7],[1.25,-1.25,1,-1]]],null,1.8,1,1);if(q){a0=b;m=q;break}}
 if(!m)m=krlPick(a0,[[[5.8,5],[.7,-.7,1.8,-1.8,.45,-.45,0]]],{a:1.25,D:5.4},1.8);const am=-Math.sin(m.a)*.5;
 const x=p.x+Math.sin(a0)*1.02,z=p.z+Math.cos(a0)*1.02,sx=YOU.x,sz=YOU.z;KR.face(sx,sz);
 return KR.start('hug',{sec:14,cine:1,s:0,shot:()=>({ang:a0+m.a,D:m.D,h:1.8,lat:am,aim:am,rt:.19,s:3.2}),
  you(dt,R){const k=Math.min(1,R.t/.75),e=k*k*(3-2*k);YOU.x=sx+(x-sx)*e;YOU.z=sz+(z-sz)*e;YOU.yaw=a0+Math.PI;YOU.moving=k<1?.5:0;visitor.position.set(YOU.x,navFloor(YOU.x,YOU.z),YOU.z);visitor.rotation.y=YOU.yaw;try{animateVisitor(T,YOU.moving)}catch(e){}return true},
  next:R=>{if(R.s>=3&&R.t>4.6)R.t=Math.max(R.t,R.te||0)},
  frame(dt,R){KR.face(YOU.x,YOU.z,1);if(R.s===0&&R.t>.55){R.s=1;KR.pose('hug');try{youGesture('hug',0)}catch(e){}krlSub(again?'again.':'...')}
   else if(R.s===1&&R.t>2.5){R.s=2;KR.ring();try{emote(visitor,'heart',2)}catch(e){}krlSub(null)}
   else if(R.s===2&&R.t>3){R.s=3;const P=krlCut(again?'i have started a page for these. it is not a bad page':L,66);R.te=R.t+P.reduce((a,b)=>a+KL.time(b),0)+.5;KL.q=P.map(q=>[q,KL.time(q)]);KL.qs=true;krlNext()}
   else if(R.s===3&&R.t>R.te)KR.stop('done')},
  end(){krlHush();Y18.g=null;YOU.x=x+(x-p.x)*.35;YOU.z=z+(z-p.z)*.35;if(!(walkable(YOU.x,YOU.z)&&youFree(YOU.x,YOU.z))){YOU.x=sx;YOU.z=sz}KR.pose('shy',4);try{youRelAdd('krampus',1)}catch(e){}setTimeout(()=>{try{if(!KR.on)emote(KR.o,'heart',1.6)}catch(e){}},1500)}})}
KR.hug=krlHug;
// ---- the pages ----
// the special button of the day, once it is said the page is the usual one again
function krlDayBtn(){const md=KL.md(),h=hourAt(Date.now()),K=KR.S(),y=new Date().getFullYear();
 if(md===1224&&h>=16&&typeof KR.lastRound==='function'&&(K.ev.eve|0)!==y&&krlCan())return{l:'The last round',f:krlHook(()=>KR.lastRound())};
 if(md===1225&&(K.ev.merry|0)!==y)return{l:'Merry Christmas',f:()=>{KR.mark('ev.merry');KR.pose('shy',4.2);try{emote(KR.o,'sweat',1.6)}catch(e){}tkSay(KRMORE.merry,{src:'kr'});tkChipsRender()}};
 if(md>=1230&&md<=1231&&(K.ev.nye|0)!==y)return{l:'Happy New Year',f:()=>{KR.mark('ev.nye');tkSay(KRX.hol.nye[0],{src:'kr'});tkChipsRender()}};
 if(md===106&&(K.ev.trip|0)!==y&&h<18.4)return{l:'Have a good trip',f:()=>{KR.mark('ev.trip');tkSay(KRMORE.trip,{src:'kr'});tkChipsRender()}};
 if(typeof krlSmokeNow==='function'){const i=krlSmokeNow();if(i>=0&&!((K.sm|0)&(1<<i))&&krlCan())return{l:'Wave the smoke in',f:krlHook(()=>KR.smoke())}}
 const g=tkSit('krampus');return g||null}
// neighbours one after the other: another name each time you ask, so you can hear about all of them
function krlPal(){const L=P21W.krampus.n.filter(q=>CASTB[q[0]]),d=dkey(Date.now());if(KL.palD!==d){KL.palD=d;KL.palN=0}const R=seeded(wxHash('krp'+d)),I=L.map((_,i)=>i),o=[];while(I.length)o.push(I.splice(Math.floor(R()*I.length),1)[0]);return L[o[KL.palN%o.length]][0]}
const krlFirst=id=>q19First(id);
function krlStory(){const k=p21S().sp.krampus|0,W=P21W.krampus;return{l:k===0?'Tell me a story':W.sq[k-1]||'And then?',f:()=>{tkAsk('krampus','story');tkChipsRender()}}}
function krlAbout(){const k=p21S().ab.krampus|0;return{l:k===0?'About you…':k===1?'What else?':k===2?'Tell me a secret?':'How are you, really?',f:()=>{tkAsk('krampus','about');tkChipsRender()}}}
function krlChips(pg){const T=KL.today(),K=KR.S(),out=krlCan(),day=krlDayBtn(),L=[],more={l:'More…',f:()=>{TK.page=(pg+1)%3;tkChipsRender()}},nw={l:(KL.said.nw===T?'Anything else?':"What's new?"),f:()=>{const a=KL.said.nw===T;KL.said.nw=T;tkAsk('krampus',a?'howareyou':'new');tkChipsRender()}};
 const nov=KL.md()===1101||KL.md()===1102,read=(K.rk.krpage|0)===T;let page=null;if(out)page=nov?{l:'Read me my page',f:()=>{tkSay(KRMORE.noList,{src:'kr'})}}:!read?{l:'Read me my page',f:krlHook(()=>KR.page())}:{l:'Read me the List',f:()=>{krlRead();tkChipsRender()}};
 const ride=out&&typeof KR.ride==='function'?{l:'Climb in the basket',f:krlHook(()=>KR.ride())}:null;
 if(pg===0){if(out&&krlCoal())L.push({l:'Look at the coal',f:krlHook(()=>krlOpen())});if(day)L.push(day);if(page)L.push(page);if(ride)L.push(ride);if(!day||!ride)L.push(nw);if(L.length<3)L.push(krlStory());return L.slice(0,3).concat([more,{l:'Say something…',f:()=>tkInput(true)}])}
 if(pg===1){if(day&&ride)L.push(nw);else L.push(krlStory());if(out&&typeof KR.rings==='function')L.push({l:'Throw rings on your horns',f:krlHook(()=>KR.rings())});if(out&&typeof KR.coal==='function')L.push({l:krSeason(Date.now())==='summer'?'Any hot steps?':'Any cold stoves?',f:krlHook(()=>KR.coal())});
  if(out)L.push({l:'Hug him',f:krlHook(krlHug)});if(L.length<4&&L[0].l!==krlStory().l)L.push(krlStory());if(L.length<4)L.push(krlAbout());return L.slice(0,4).concat([more])}
 const pal=krlPal();if(day&&ride)L.push(krlStory());else L.push(krlAbout());L.push({l:`What do you think of ${krlFirst(pal)}?`,f:()=>{tkAsk('krampus','pal',{pal});KL.palN++;tkChipsRender()}},{l:"How's Mocha?",f:()=>{tkAsk('krampus','mocha');tkChipsRender()}},{l:'Give…',f:()=>tkAsk('krampus','give')});return L.concat([{l:'Back',f:()=>{TK.page=0;tkChipsRender()}}])}
{const c0=npcChips;npcChips=function(id){if(id!=='krampus'||TK.gv===id||!(KR.S().fl&2))return c0.apply(this,arguments);try{return krlChips(TK.page===1?1:TK.page===2?2:0)}catch(e){krE(e,'chips');return c0.apply(this,arguments)}}}
// ---- "Read me the List": one tiny crime after the other. After fifteen, once: his own page ----
function krlRead(){const K=KR.S(),n=(K.rl|0)+1;KR.pose('list',7,{up:0});try{sfx('page',{g:.7})}catch(e){}if(n>15&&!KL.bit(8)){KL.set(8);const t='the last page. i did not mean to open that. '+KRSELF.map(s=>'"'+s+'"').join(' ');KR.pose('private',6);tkSay(krPlain(t),{src:'kr',raw:t});return}
 const R=seeded(wxHash('krl'+(+S.born||0))),I=KRLIST.map((_,i)=>i),o=[];while(I.length)o.push(I.splice(Math.floor(R()*I.length),1)[0]);const i=o[(n-1)%o.length],q=KRLIST[i];if(n<99)KR.mark('rl');else KR.mark('rl',84);
 const t=(n%5===0&&!KR.rlD?'':'')+`page ${krlNum(3+(i*7)%96)}. somebody ${q[0]}. ...${q[1]}`;tkSay(krPlain(t),{src:'kr',raw:t})}
const KRNW='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),KRTN=',,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(',');
function krlNum(n){n|=0;return n<20?KRNW[n]:n<100?KRTN[Math.floor(n/10)]+(n%10?'-'+KRNW[n%10]:''):String(n)}
// something he has no answer for: he writes it down
const KRLFB=['i have written that down. i do not know yet under what','noted. slowly. i write with a paw','please say it again. i was looking frightening just then','that is not on the List. i have looked. i will make room','hm. i will ask the pigeon. page twelve owes me an answer'];
{const r0=tkRef;tkRef=function(id){return id==='krampus'&&Math.random()<.72?p21Pick(KRLFB):r0.apply(this,arguments)}}
// opening the card: a new line for the camera; his own question waits until the first page has been read or the third talk
{const o0=talkOpen;talkOpen=function(id){if(id==='krampus'){KL.tk=null;KL.palT=0}return o0.apply(this,arguments)}}
{const f0=tkFirst;tkFirst=function(id){return id==='krampus'?`you are ${youName()}. i am Krampus. i have a page about you.`:f0.apply(this,arguments)}}
{const q0=tkQDue;tkQDue=function(id){if(id==='krampus'){const K=KR.S();if(!(K.pgn|0)&&dkey(K.met||Date.now())===KL.today()||KL.hi)return null}return q0.apply(this,arguments)}}
// KL.hi = one line he says first the next time the card opens (a scene leads into the talk with it)
{const n0=npcReply;npcReply=function(id,k){if(id==='krampus'&&(k==='hi'||k==='first')&&KL.hi){const t=krPlain(krFill(KL.hi));KL.hi=null;KR.metNow();return{text:t,raw:t,src:'kr',intent:k}}return n0.apply(this,arguments)}}
await BOOT.r();
