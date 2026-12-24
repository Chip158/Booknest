// ==== V21 PLAY B ==== behaviour
// v21 play: the town answers. Arrival pictures (V21.arrive), Mocha's feelings layer and body answers (overlays + one weighted candidate of his own),
// the neighbours' own words, the fogged glass as a gift, one honest button, buying and giving you can feel, rides with him, small answers in the world.
// House rule kept here: nothing below writes G.act, G.target or G.mode. His "comes over" is a candidate in his own localChoose (musCands slot) that a userBias term
// makes likelier; every body answer is drawn on top of what he is doing (moV habits, a lean, a turn) and changes nothing he plans.
const V21P={err:0,v:new THREE.Vector3(),w:new THREE.Vector3(),q:new THREE.Vector3(),arv:null,cf:null,body:null,ride:null,fog:{on:0,end:0,tap:0},seen:{},used:{},tapMs:[],oopT:0,ask:null};
function p21E(e,w){if(V21P.err++<8)console.error('V21 play',w||'',e)}
// S.p21: one short save field. d day key, u hashes of lines said today (cap 200), fd fog day, ft first fog tap done, cd catalog day, cq catalog news waiting, sp story part per neighbour
function p21Fix(s){s=s||S;if(!s||typeof s!=='object')return s;let P=s.p21;if(!P||typeof P!=='object'||Array.isArray(P))P={};const str=v=>typeof v==='string'||typeof v==='number'?String(v).slice(0,10):'';const o={d:str(P.d),u:Array.isArray(P.u)?P.u.filter(x=>typeof x==='number').slice(-200):[],fd:str(P.fd),ft:P.ft?1:0,
  cd:str(P.cd),cq:Array.isArray(P.cq)?P.cq.filter(x=>typeof x==='string').map(x=>x.slice(0,60)).slice(-6):[],sp:{},ab:{}};
  if(P.sp&&typeof P.sp==='object')for(const k in P.sp)if(CASTB[k])o.sp[k]=Math.max(0,Math.min(9,P.sp[k]|0));if(P.ab&&typeof P.ab==='object')for(const k in P.ab)if(CASTB[k])o.ab[k]=Math.max(0,Math.min(9,P.ab[k]|0));s.p21=o;return s}
function p21S(){if(!S.p21||!Array.isArray(S.p21.u))p21Fix(S);const P=S.p21,d=String(dkey(Date.now()));if(P.d!==d){P.d=d;P.u.length=0}return P}
function p21H(s){let h=7;s=String(s);for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return h}
// a line not said yet today (falls back to the least recent); {n} = your name
function p21Pick(L){const P=p21S(),U=P.u;L=(L||[]).filter(Boolean);if(!L.length)return'';let f=L.filter(s=>!U.includes(p21H(s))),s;if(f.length)s=f[Math.floor(Math.random()*f.length)];else{let bi=1e9;for(const x of L){const i=U.lastIndexOf(p21H(x));if(i<bi){bi=i;s=x}}U.splice(bi,1)}U.push(p21H(s));if(U.length>200)U.shift();return s.replace(/\{n\}/g,p21Name())}
// one name, never asked again
function p21Name(){return(S.you&&S.you.name)||(S.mem&&S.mem.userName)||'friend'}
// anything that covers the town: a card, the talk box, a sheet, the map, the Today card, the first card
function p21Busy(){try{if(popBusy())return true}catch(e){}try{if(F6.on||R16.on)return true}catch(e){}try{if(wdL.on)return true}catch(e){}return!!V21P.ask}
p21Fix(S);
// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// 10.4 THE FOGGED GLASS IS A GIFT: only in his house, at most once a day, never in the first two days, never under a card. It creeps in from the edges to about a
// quarter of the screen, stays 60 to 90 s, and a palm wipe (one long stroke across) clears it. The first time ever, he taps the glass from his side.
{const w0=wdFWant;wdFWant=function(){const F=V21P.fog,r=w0.apply(this,arguments);if(!r){if(F.on&&!IN.on)F.on=0;return r}if(wdF.force)return r;
  if(!IN.on||IN.pid!=='home')return 0;if(Date.now()-(+S.born||0)<2*864e5)return 0;if(p21Busy()&&!(wdF.k>0))return 0;
  const P=p21S(),d=P.d;if(!F.on){if(P.fd===d)return 0;P.fd=d;F.on=1;F.end=0;F.t0=Date.now()}
  if(F.end&&Date.now()>F.end){F.on=0;return 0}return 1}}
// clear in the middle, thick only along the rim (top band a little deeper, where his drawings go)
{const d0=wdFDens;wdFDens=function(x,y){if(wdF.force)return d0.apply(this,arguments);x+=wdF.ox;const por=innerHeight>innerWidth,ex=por?.07:.055,et=por?.1:.14,eb=por?.045:.07;
  const e=Math.min(x/ex,(1-x)/ex,y/et,(1-y)/eb),u=wdE(1.25-e*.9);return u*(.9+.06*Math.sin(x*9+y*5)+.04*Math.sin(y*17-x*6+1))}}
{const t0=wdFTick;wdFTick=function(dt){const r=t0.apply(this,arguments);try{const F=V21P.fog,W=wdF,now=Date.now();if(!F.on||wdF.force)return r;
   if(W.k>=1&&!F.end)F.end=now+6e4+Math.random()*3e4;
   if(p21Busy()&&W.k>0&&!W.P.size){F.end=Math.min(F.end||now,now)}// a card opened: the glass dries
   if(W.k>.55&&!p21S().ft&&!F.tap){F.tap=1;p21S().ft=1;p21FogTap()}}catch(e){p21E(e,'fog')}return r}}
// his three little taps from the inside: three clear dots near him, a soft knock
function p21FogTap(){try{const v=V21P.v.set(G.x,G.y+.9,G.z).project(camera),x=(v.x*.5+.5)*innerWidth,y=(-v.y*.5+.5)*innerHeight,top=Math.min(innerHeight*.08,y-80);
  [0,1,2].forEach(i=>setTimeout(()=>{try{const s=wdFStroke(innerWidth*.5+(i-1)*26,Math.max(26,top)+(i%2)*6,9,'mo');s.p.push(s.p[0]+.3,s.p[1]);s.n=2;wdF.dirty=1;sfx('tok',{g:.35,k:1.25+i*.05})}catch(e){}},500+i*260));
  setTimeout(()=>{try{moSign('!')}catch(e){}},1400)}catch(e){p21E(e,'fogtap')}}
// a palm wipe clears it: one long quick stroke sideways that touches the mist anywhere (it may start in the clear middle), or a few rubs to and fro. Slow curly lines stay drawings.
// A stroke that starts in thick mist belongs to the glass (its own line is measured when it ends); one that starts in the clear is only listened to, the view still turns
const P21WP={id:-1,p:[],t:0};
function p21IsWipe(p,n,k,t){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,L=0,fog=0,a=p[0]*k,d=0,tn=0;const W=innerWidth;for(let i=0;i<n;i++){const x=p[i*2]*k,y=p[i*2+1]*k;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);if(i)L+=Math.hypot(x-p[i*2-2]*k,y-p[i*2-1]*k);if(wdFAt(x,y)>.3)fog=1;
   if(Math.abs(x-a)>W*.13){const e=x>a?1:-1;if(d&&e!==d)tn++;d=e;a=x}else if(d&&(x-a)*d>0)a=x}const w=x1-x0;return!!fog&&(w>W*.4&&y1-y0<w*.75&&L<w*1.35&&t<2200||tn>1&&L>W*.8&&t<4200)}
{const s0=wdFStroke;wdFStroke=function(x,y,w,by){const s=s0.apply(this,arguments);if(by==='you')s.t0=performance.now();return s}}
{const a0=wdFAsk;wdFAsk=function(){try{const F=wdF,s=F.sess[F.sess.length-1];if(s&&s.by==='you'&&s.t0&&p21IsWipe(s.p,s.n,2,performance.now()-s.t0))return p21Wipe()}catch(e){p21E(e,'wipe')}return a0.apply(this,arguments)}}
addEventListener('pointerdown',e=>{const W=P21WP;W.id=-1;if(!wdF.on||wdF.k<.35||e.target!==cv||camS.mode!=='follow'||e.button>0)return;W.id=e.pointerId;W.t=performance.now();W.p.length=0;W.p.push(e.clientX,e.clientY)},true);
addEventListener('pointermove',e=>{const W=P21WP;if(e.pointerId===W.id&&W.p.length<800)W.p.push(e.clientX,e.clientY)},true);
addEventListener('pointerup',e=>{const W=P21WP;if(e.pointerId!==W.id)return;W.id=-1;if(p21IsWipe(W.p,W.p.length>>1,1,performance.now()-W.t))p21Wipe()},true);
{const t0=wdFTell;wdFTell=function(){const r=t0.apply(this,arguments);try{const e=document.getElementById('wdftag'),w=e&&document.createTreeWalker(e,4);let n;while(w&&(n=w.nextNode()))if(/draw on it with a finger/.test(n.data))n.data=n.data.replace('draw on it with a finger','draw on it, or wipe it clear')}catch(e){}return r}}
function p21Wipe(){const F=wdF;V21P.fog.end=Date.now();F.k=Math.min(F.k,.42);F.S.length=0;F.sess.length=0;F.dirty=1;F.due=0;F.job=null;F.ck=0;try{sfx('swish',{g:.5})}catch(e){}}
// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// 10.5 ONE HONEST BUTTON: a person within 2.2 counts even when you do not face him; anything that costs coins asks first; no "(over his shoulder)";
// within one room you speak, you do not text; the catalog news goes into the book quietly, once a day; his words go in the talk card OR a bubble, not both.
{const s0=talkScan;talkScan=function(){const r=s0.apply(this,arguments);if(r||camS.mode!=='walk'||TK.open||YOU.seat)return r;let best=null,bd=2.2;
  const t=(id,x,z)=>{const d=Math.hypot(x-YOU.x,z-YOU.z);if(d<bd&&d>.05){bd=d;best=id}};for(const c of CAST){if(!tkVis(c))continue;c.obj.getWorldPosition(V21P.w);t(c.id,V21P.w.x,V21P.w.z)}if(mocha.visible&&G.mode!=='trip')t('mocha',G.x,G.z);
  if(best)TK.near={id:best,name:tkName(best).split(' ')[0]};return TK.near}}
{const m0=mochaReply;mochaReply=function(){const r=m0.apply(this,arguments);return typeof r==='string'?r.replace(/\(over his shoulder\)\s*/g,''):r}}
{const c0=chatMode;chatMode=function(){const r=c0.apply(this,arguments);try{if(r==='text'&&IN.on&&IN.see('mocha')&&G.mode!=='trip')return'person'}catch(e){}return r}}
{const t0=tkSay;tkSay=function(text,o){o=o||{};if(TK.id==='mocha'&&!o.noBub){o=Object.assign({},o,{noBub:1});try{G.talk=Math.min(2,Math.max(1,String(text||'').length/20));babble&&babble('mocha',String(text))}catch(e){}}return t0.call(this,text,o)}}
{const s0=say;say=function(t,dur,think){if(!think&&TK.open&&TK.id==='mocha'&&document.body.classList.contains('talking')){G.talk=Math.min(dur||2,2);return}return s0.apply(this,arguments)}}
// coins: ask first (the Hearth Jar, and any V21.act with a cost)
function p21AskCard(text,yes,no,on){const old=V21P.ask;if(old)try{old.el.remove()}catch(e){}const el=document.createElement('div');el.className='p21ask';el.setAttribute('role','dialog');
  el.innerHTML=`<p>${esc(text)}</p><div><button class="y">${esc(yes||'Yes')}</button><button class="n">${esc(no||'Not now')}</button></div>`;document.body.appendChild(el);const A=V21P.ask={el};
  const end=v=>{if(V21P.ask!==A)return;V21P.ask=null;el.classList.remove('on');setTimeout(()=>el.remove(),260);try{on(v)}catch(e){p21E(e,'ask')}};el.querySelector('.y').onclick=e=>{e.stopPropagation();end(true)};el.querySelector('.n').onclick=e=>{e.stopPropagation();end(false)};
  requestAnimationFrame(()=>el.classList.add('on'));sfx('pop',{g:.5});return A}
{const c0=cabinAct;cabinAct=function(i,o){const a=typeof i==='object'?i:CB.A&&CB.A[i];o=o||{};if(a&&a.act==='jar'&&!o.p21ok){p21AskCard('Drop 10 coins in the Hearth Jar?','Drop 10 🪙','Not now',v=>{if(v)c0.call(this,i,Object.assign({},o,{p21ok:1}))});return{ok:false,why:'asked'}}return c0.apply(this,arguments)}}
function p21Run(a){if(a&&a.cost&&!a.p21ok){p21AskCard(`${typeof a.label==='function'?a.label():a.label}: ${a.cost} coins?`,`Yes, ${a.cost} 🪙`,'Not now',v=>{if(v){a.p21ok=1;try{a.run(a)}finally{a.p21ok=0}}});return}a.run(a)}
// the catalog: no shout, no percent; once a day a quiet line in the book
{const c0=catMilestones;catMilestones=function(){const t0=toast,keep=[];toast=function(m){if(/catalog|found!|%/.test(String(m)))keep.push(String(m));else return t0.apply(this,arguments)};let r;try{r=c0.apply(this,arguments)}finally{toast=t0}
  try{if(keep.length){const P=p21S();for(const m of keep){const q=m.match(/of (.+?) found/i);if(q)P.cq.push(q[1].slice(0,40))}if(P.cq.length>6)P.cq.splice(0,P.cq.length-6);
    if(P.cd!==P.d&&P.cq.length){P.cd=P.d;const L=[...new Set(P.cq)];P.cq.length=0;addEntry('Friends',`${p21Name()} has been finding things for the catalog lately (${L.slice(0,3).join(', ').toLowerCase()}). I keep a page for it, in the back of the book.`,'',Date.now())}}}catch(e){p21E(e,'cat')}return r}}
