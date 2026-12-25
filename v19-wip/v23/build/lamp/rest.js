// ==== V23 LAMP D ==== the quiet of the first minute, cards that stand beside him instead of on him, the night without power more often, one line in the settings
{const M=LMP,bad=M.bad,hy=Math.hypot;
 // ---- for the first minute only the lamp may speak: small notices wait in line and come afterwards, the newest two
 {const Q=[];let fl=0;const calm=M.calm=()=>BOOT.el||M.arr===1||M.on||M.s0&&(M.cq||0)<(M.un?60:M.wk?0:20)&&camS.mode==='walk'&&!IN.on,f=toast;
  toast=function(...a){if(!calm()||typeof a[0]!=='string'||performance.now()-(M.tap||-1e9)<2500)return f.apply(this,a);Q.push(a);if(Q.length>2)Q.shift()};addEventListener('click',()=>{M.tap=performance.now()},true);/* what answers his own finger comes at once */
  V21.tick.push(dt=>{if(M.s0&&M.arr>1)M.cq=(M.cq||0)+Math.min(.12,dt||0);if(M.s0&&!M.wk&&M.arr===2&&YOU.moving>.1)M.wk=1;/* by day the quiet ends with his first steps */if(!Q.length||calm())return;const n=performance.now();if(n<fl)return;fl=n+4200;try{f.apply(null,Q.shift())}catch(e){bad(e,'toast')}})}
 // the first touch: watching Mocha begins as a picture, without the text field and the buttons
 {const st=document.createElement('style');st.textContent='body.lmpold :is(#chatwrap,#dock,#zoom,.hudS){opacity:0!important;pointer-events:none!important}:is(#chatwrap,#dock,#zoom,.hudS){transition:opacity .6s}.p21ask:not(#p21help){left:auto;right:8px;bottom:calc(112px + env(safe-area-inset-bottom));min-width:0;width:152px;box-sizing:border-box;padding:11px 10px 10px;transform:translate(14px,0)}.p21ask:not(#p21help).on{transform:none}.p21ask:not(#p21help) div{flex-direction:column;align-items:stretch}.p21ask:not(#p21help) p{font-size:14.5px;line-height:1.32}.p21ask.sm{width:56px!important;height:56px;padding:0!important;border-radius:28px;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 12px rgba(58,42,34,.3)}.p21ask.sm>*{display:none!important}.p21ask.sm:after{content:attr(data-i);font-size:25px;line-height:1}@media (orientation:landscape){.p21ask:not(#p21help){width:230px}}';document.head.appendChild(st)}
 // ---- questions nobody asked for wait until he has stood still for three seconds. What he did not answer becomes a small round sign after eight
 {const ASK=/horns is standing|is ringing|gone warm/;let W=null,still=0,sh=null;const f=p21AskCard,ic=t=>/horns/.test(t)?'📖':/ring|warm/.test(t)?'🔔':/🪙|coin/.test(t)?'🪙':'💬';
  const show=a=>{const A=f.apply(null,a);if(A&&A.el&&V21P.ask===A){const el=A.el;el.dataset.i=ic(String(a[0]));sh={el,t:0};el.addEventListener('click',e=>{if(el.classList.contains('sm')){e.stopPropagation();e.preventDefault();el.classList.remove('sm');sh={el,t:-8}}},true)}return A};
  p21AskCard=function(...a){if(!ASK.test(String(a[0])))return show(a);const A={el:document.createElement('div')};W={a,A,t:performance.now()};return A};
  V21.tick.push(dt=>{dt=Math.min(.12,dt||0);still=YOU.moving>.05||STICK.id!==null||camS.mode!=='walk'?0:still+dt;
   if(W&&still>3&&!M.calm()&&!glQuiet(performance.now())&&performance.now()-GLQ.card>12e4&&!F6.on&&!HH.on&&!HH.inv&&!DOR.on&&!M.on&&!KR.on&&!TK.open&&!V21P.ask&&!popBusy()){const w=W;W=null;let own=null;try{own=KL.ask}catch(e){}if(/ring|warm/.test(w.a[0])&&own!==w.A||performance.now()-w.t>6e5)return;const A=show(w.a);try{if(own===w.A)KL.ask=A}catch(e){}}
   if(sh){if(!sh.el.isConnected||!sh.el.classList.contains('on')&&sh.t>1)sh=null;else if((sh.t+=dt)>8&&!sh.el.classList.contains('sm')&&!sh.el.id)sh.el.classList.add('sm')}})}
 // Today comes to somebody who stands, never to a thumb on the stick
 {const f=f6Busy;f6Busy=function(){return STICK.id!==null||YOU.moving>.08||M.calm()||f.apply(this,arguments)}}
 // ---- the night without power: on the third evening of every town, then every fourteen days in wind and rain, now also later in the evening. Still a pure sum of the date and the town's birthday, so the diary can look back
 {const C={},no=d=>{const m=d.getMonth()+1,n=d.getDate();return m===12&&(n===24||n===25||n===31)||m===1&&n===1||m===10&&n===31},D=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),cand=wdOutCand;
  wdOutCand=function(d){return!no(d)&&cand(d)};
  const third=b=>{let d=D(new Date(b-5*36e5),2);while(no(d))d=D(d,1);const m=d.getMonth();return m>=9||m<=3?d:null};// (a summer evening is too light for it)
  wdOut=function(key){key=+key;const b=+S.born||0,ck=key+':'+b;if(ck in C)return C[ck];const d0=dFromKey(key),m=d0.getMonth(),b3=b?third(b):null;let hit=!!b3&&+b3===+d0;
   if(!hit&&(m>=10||m<=2)){const y=m>=10?d0.getFullYear():d0.getFullYear()-1;let last=-1e15;for(let d=y===2026?new Date(2026,11,22):new Date(y,10,1);+d<=+d0;d=D(d,1)){if(b3&&+d===+b3){last=+d;continue}if(+d-last<14*864e5-72e5||b3&&+b3>+d&&+b3-+d<8*864e5||!wdOutCand(d))continue;last=+d;if(+d===+d0)hit=true}}
   if(!hit)return C[ck]=null;const q=seeded(wxHash('out'+key)),a=m>=10||m<=1?0:m===2||m===9?60:118,t0=+new Date(d0.getFullYear(),m,d0.getDate(),19,10)+Math.floor(a+q()*(140-a))*6e4;return C[ck]={key,t0,t1:t0+Math.round(50+q()*40)*6e4}};
  const f=wdOutAt;wdOutAt=function(t){const c=S.hc&&S.hc.i;return c>=1&&c<=7?null:f.apply(this,arguments)}}
 // ---- settings: what the game opens with
 {const f=tierRow;tierRow=function(){const v=SET.open===1?1:0;return f.apply(this,arguments)+`<div class="set" style="display:block" id="openRow"><div>When I open the game<small>The town from above, then down into your street. Or straight to wherever Mocha is.</small></div><div class="seg">${[[0,'the town from above'],[1,'Mocha']].map(([k,l])=>`<button data-open="${k}" class="${v===k?'on':''}">${l}</button>`).join('')}</div></div>`}}
 {const f=tierWire;tierWire=function(host){const r=f.apply(this,arguments),h=host&&host.querySelector('#openRow');if(h)h.onclick=e=>{const b=e.target.closest('[data-open]');if(!b)return;SET.open=+b.dataset.open;saveSet();h.querySelectorAll('[data-open]').forEach(q=>q.classList.toggle('on',q===b))};return r}}
 {const f=fmSetKind;fmSetKind=function(r){return r&&r.id==='openRow'?'look':f.apply(this,arguments)}}
}
// ==== V23 LAMP D END ====
