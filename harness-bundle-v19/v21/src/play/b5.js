// ---------------------------------------------------------------------------------------------------------------------------------------------------------------
// 10.6 GIVING AND BUYING ARE FELT. Buy: the thing hops into a paper bag, coins ring one by one, the keeper's own line, then eat it now / keep it / it's for Mocha.
// Give: you hold it out, he floats up a little, takes it in both hands (the real thing, in front of him), sniffs, answers with his whole body, eats it (crumbs) or
// carries it off to his shelf. Food can be eaten on any bench, halved with him if he sits beside you. Draws: the held thing only (1 to 3), while it is held.
function p21Bag(code,v,said,kp,where,pid){let el=document.getElementById('p21bag');if(el)el.remove();el=document.createElement('div');el.id='p21bag';el.setAttribute('role','status');
  const it=catItem(code)||{},food=p21Food(it),nm=it.name||nameOf(code),mine=where==='pockets';
  el.innerHTML=`<div class="bg"><i class="bk"></i>${thImg(code,v,'it')}<i class="fr"></i></div><div class="tx"><b>${esc(nm)}</b>${said&&kp?`<span class="q">${esc(kp)}: “${esc(said)}”</span>`:''}<div class="ch">${mine&&food?'<button data-q="eat">Eat it now</button>':''}<button data-q="keep">Keep it</button>${mine&&giftOk('mocha',code,v)!=='item'?'<button data-q="mocha">It\'s for Mocha</button>':''}</div></div>`;
  document.body.appendChild(el);try{thFill(el)}catch(e){}const src=document.querySelector('#ish .ishT'),r=src&&src.getBoundingClientRect(),im=el.querySelector('.it');
  if(im&&r&&r.width){const b=el.querySelector('.bg').getBoundingClientRect();im.style.setProperty('--fx',(r.left+r.width/2-(b.left+b.width/2))+'px');im.style.setProperty('--fy',(r.top+r.height/2-(b.top+b.height*.35))+'px')}
  requestAnimationFrame(()=>el.classList.add('on'));const close=()=>{el.classList.remove('on');setTimeout(()=>el.remove(),300)};let t=setTimeout(close,9000);
  el.addEventListener('click',e=>{const q=e.target.closest('button');if(!q)return;e.stopPropagation();clearTimeout(t);const k=q.dataset.q;
   if(k==='eat'){if(takeItem('pk',code,v)){const t=p21Eat(nm,null,1);save();el.querySelector('.tx').innerHTML=`<b>😋 ${esc(t)}</b>`;el.querySelector('.bg').style.opacity=.35;setTimeout(close,2600);return}}else if(k==='mocha'){const near=mocha.visible&&G.mode!=='trip'&&Math.hypot(G.x-YOU.x,G.z-YOU.z)<9&&camS.mode==='walk';if(near){const g=giveTo('mocha',code,v);if(g.ok)p21Give(code,v,g);else toast(g.why==='today'?'you already gave him something today. keep it for tomorrow':'it\'s in your pockets for him')}else{V21P.forMo={code,v,t:Date.now()};toast(`🎁 ${nm} is in your pockets, for Mocha. give it when you see him`)}}
   close()});
  // coins, one by one (each ring a beat apart)
  return el}
// too few coins: the keeper says so, kindly, and how many are missing (before, the button did nothing at all)
function p21Short(pid,r){let kp='';try{const k=keeperOf(pid);kp=k?k.name.split(' ')[0]:''}catch(e){}const n=Math.max(1,(r.price|0)-(r.coins|0)),l=pick([`that one's ${r.price}. you've got ${r.coins}. no hurry, come back when you like`,`ooh, ${n} short. it happens to everybody, usually on a Tuesday`,`${n} more and it's yours. a morning's fishing would do it`]);
  p21AskCard(`${kp?kp+': ':''}“${l}”`,'Okay','',()=>{});const b=V21P.ask&&V21P.ask.el.querySelector('.n');if(b)b.remove();try{sfx('tok',{g:.4})}catch(e){}}
{const b0=buySlot;buySlot=function(pid,slot,o){const r=b0.apply(this,arguments);try{if(r&&!r.ok&&r.why==='coins'&&!(o&&o.quiet))p21Short(pid,r);if(r&&r.ok&&!(o&&o.quiet)){const n=Math.max(1,Math.min(6,Math.round((r.price||1)/4)));for(let i=0;i<n;i++)setTimeout(()=>{try{sfx('coin',{g:.55,k:1+i*.04})}catch(e){}},260+i*270);
   setTimeout(()=>{try{sfx('rustle',{g:.6})}catch(e){}},180);let kp='';try{const k=keeperOf(pid);kp=k?k.name.split(' ')[0]:''}catch(e){}p21Bag(r.code,r.v,r.said,kp,r.where,pid);V21P.lastBuy={code:r.code,t:Date.now()}}}catch(e){p21E(e,'buy')}return r}}
// the pink "SOLD" right after your own buy reads as yours, not as an error
{const s0=shRender;shRender=function(){const r=s0.apply(this,arguments);try{const L=V21P.lastBuy;if(L&&Date.now()-L.t<6e4&&SHOP.card&&SHOP.card.code===L.code){const e=SHOP.el.querySelector('.ishSold');if(e&&/SOLD/.test(e.textContent)){e.textContent='✓ in your bag · more tomorrow';e.classList.add('p21mine')}}}catch(e){}return r}}
// you eat it (here, or on a bench): crumbs, a happy face, a sound; halved with him if he sits beside you
function p21Eat(nm,seat,quiet){try{youGesture('inspect',1.2);youExpr&&youExpr('happy',2.5)}catch(e){}try{sfx('chop',{x:YOU.x,z:YOU.z,g:.5})}catch(e){}
  for(let i=0;i<5;i++)setTimeout(()=>{try{moWisp(YOU.x+(Math.random()-.5)*.4,navFloor(YOU.x,YOU.z)+1.5-i*.15,YOU.z+(Math.random()-.5)*.4,.6)}catch(e){}},200+i*120);
  const mo=G.act&&G.act.fx==='benchjoin'&&YOU.seat&&Math.hypot(G.x-YOU.x,G.z-YOU.z)<2.5;const n=String(nm||'it').toLowerCase();
  if(mo){setTimeout(()=>{p21Body('hop',{emo:'heart',dur:2.4});say(p21Pick([`half for me? {n}!! thank you`,`mmm. the ${n} tastes better on a bench`,`we're having a picnic. a tiny one. the best kind`]),3.5)},900);try{addEntry('Bench',`${p21Name()} shared the ${n} with me on the bench. Half each. My half was the best half.`,'',Date.now())}catch(e){}}
  else{const t=`you ate the ${n}. ${pick(['still warm','very good','crumbs everywhere','worth every coin'])}`;if(!quiet)toast('😋 '+t);return t}}
// on a bench: "Eat the …" for the first food in your pockets
function p21EatAct(){if(!YOU.seat)return null;const e=stk(S.you.pk).find(x=>x.n>0&&p21Food(catItem(x.code)));if(!e)return null;const nm=nameOf(e.code);return{id:'p21eat',label:`🍰 Eat the ${nm}`+(G.act&&G.act.fx==='benchjoin'&&Math.hypot(G.x-YOU.x,G.z-YOU.z)<2.5?' together':''),run:()=>{if(takeItem('pk',e.code,e.v)){p21Eat(nm,YOU.seat);save()}}}}
// the give, felt: the real thing in his hands for a few seconds
const P21G={g:null,t:0,ph:0,code:'',r:'',eat:0};
function p21Give(code,v,g){try{const it=catItem(code);if(P21G.g){catFree(P21G.g);P21G.g=null}
  let grp=null;try{if(it&&typeof catMerge==='function'){const s=Math.min(2.6,1.02/Math.max(.05,it.w||.3,it.d||.3),.86/Math.max(.05,it.h||.3));grp=catMerge([{code,v:v|0,x:0,y:0,z:0,ry:0,s}]);grp.name='p21held';grp.visible=false;scene.add(grp)}}catch(e){grp=null}
  P21G.g=grp;P21G.t=0;P21G.code=code;P21G.r=g&&g.r||'liked';P21G.eat=p21Food(it)&&(P21G.r!=='polite');P21G.done=0;
  V21P.hush=Date.now()+6500;try{youGesture('inspect',1.6)}catch(e){}p21Body('',{turn:6,near:.9,dur:6,lean:.08});try{sfx('gift',{x:G.x,z:G.z})}catch(e){}
  setTimeout(()=>{try{sfx('breath',{x:G.x,z:G.z,g:.6})}catch(e){}p21Body('nod',{turn:5,near:.9,dur:5,lean:.1})},1500);// he sniffs it
  setTimeout(()=>{const r=P21G.r;p21Body(r==='treasured'?'twirl':r==='loved'?'hop':r==='liked'?'hum':'sigh',{turn:3.5,near:.6,dur:3.5,emo:r==='polite'?'dots':'heart'});if(r==='treasured')setTimeout(()=>p21Body('hop',{turn:2,near:.5,dur:2}),1000)},2700);
  }catch(e){p21E(e,'give')}}
const p21Food=it=>!!it&&it.cat==='food'&&!/\bjar$/i.test(it.name||'');// a cookie jar is not eaten, its cookies are
const p21A=n=>/^\w+'s /.test(n)?n:(/^[aeiou]/i.test(n)?'an ':'a ')+n.toLowerCase();
{const g0=giveTo;giveTo=function(id,code,v,o){const r=g0.apply(this,arguments);try{const it=catItem(code);if(r&&r.ok&&id==='mocha'&&it&&it.cat==='food'&&r.r!=='polite'){const nm=p21A(String(it.name));r.say=!p21Food(it)?`${nm}!! *opens the lid* …one. okay, three. the jar goes on my shelf, where i can see it`:r.r==='treasured'?`${nm}!! *sniff* oh. oh, it's the good one. i'm eating it right now, all of it 🥹`:r.r==='loved'?`*sniff sniff* ${nm}! can i eat it right now? i'm eating it right now 💛`:`${nm}! thank you!! *sniff* …one bite. okay, three bites`}}catch(e){}try{if(r&&r.ok&&id==='mocha'&&!(o&&o.quiet)&&(mocha.visible||IN.see('mocha')))setTimeout(()=>p21Give(code,v,r),30)}catch(e){p21E(e,'give2')}return r}}
// the held thing rides in front of his hands; food goes in three bites, a thing floats off toward home
{const u0=updateMocha;updateMocha=function(dt,t){const r=u0.apply(this,arguments);const H=P21G;if(H.g){try{H.t+=dt;const g=H.g,yw=G.yaw+body.rotation.y,fx=Math.sin(yw),fz=Math.cos(yw),sc=growScale();
   const up=H.t<.9?H.t/.9:1;g.visible=mocha.visible;g.position.set(mocha.position.x+fx*.98*sc,mocha.position.y+(.34+.06*Math.sin(H.t*2.2))*sc,mocha.position.z+fz*.98*sc);g.rotation.y=yw;
   if(H.t<.9)g.position.lerp(V21P.q.set(YOU.x+fx*-.4,navFloor(YOU.x,YOU.z)+1.25,YOU.z+fz*-.4),1-up);// from your hands to his
   if(H.eat&&H.t>4.2){const k=Math.max(0,1-(H.t-4.2)/1.6),b=Math.floor((H.t-4.2)/.55);g.scale.setScalar(Math.max(.05,k));if(b!==H.ph){H.ph=b;try{sfx('chop',{x:G.x,z:G.z,g:.45});moWisp(g.position.x,g.position.y,g.position.z,.7);moWisp(g.position.x+.1,g.position.y-.05,g.position.z,.5)}catch(e){}}}
   else if(!H.eat&&H.t>4.6){const k=Math.min(1,(H.t-4.6)/1.4);g.position.y+=k*1.2;g.scale.setScalar(Math.max(.05,1-k))}
   if(H.t>6.2){catFree(g);H.g=null;if(H.eat&&!H.done){H.done=1;setTimeout(()=>{if(bubbleT<=0)say(p21Pick(['mm!! crumbs everywhere. worth it','that was SO good. thank you {n}','*happy ghost chewing noises*']),3)},200)}}}catch(e){p21E(e,'held');try{catFree(H.g)}catch(_){}H.g=null}}return r}}
// a gift he is lukewarm about is never "very… apple" (a colour name): a word for what it is
function p21Odd(it){const c=it&&it.cat;return c==='food'?'brave':c==='clo'?'bold':c==='seat'||c==='table'||c==='bed'?'sturdy':c==='deco'||c==='wall'?'loud':c==='plant'?'leafy':'interesting'}
