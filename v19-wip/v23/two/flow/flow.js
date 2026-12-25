// ==== V23 FLOW ==== One voice at a time. The town has many people who want to tell him something: Mocha, the lamp, somebody with horns, a paper about the day, a lump of coal, the post. Everything that asks goes through one narrow door here:
// 1. what he has in his hands (a talk, a hand, a ride, a scene) is never interrupted · 2. the story of the evening comes first: the lamp, Mocha's one wish, the place itself · 3. what waits comes later, one by one, with a rest between · 4. small news do not come on the screen, they go into the bag and its number.
const FLW=window.__FLW={n:0,err:'',q:{},w:'',we:-1e9,still:0,cam:0,st:'',log:[]};
(()=>{const F=FLW,M=LMP,hy=Math.hypot,pn=()=>performance.now(),B=document.body.classList,er=(w,e)=>{if(!F.err){F.err=w+': '+(e&&e.message||e);console.warn('V23 flow',w,e)}},tr=(f,d)=>{try{return f()}catch(e){return d}},day=()=>dkey(Date.now()-5*36e5),hr=()=>hourAt(Date.now());
const note=k=>{F.log.push([Date.now(),k]);if(F.log.length>60)F.log.shift()};
// ---------- 1. his hands are full
const full=F.full=()=>!!(BOOT.el||M.on||M.arr===1||M.arr===0||KR.on||TK.open||HH.on||HG.ph||V2D.on||PU.on||DOR.on||P21R.on||V21P.arv||V21P.cd||IN.ph!=='idle'||wdL.on||wdL.arm||B.contains('krcine')||B.contains('drcine')||popBusy()||p21Busy()||SK.on||LAD.on||LTE.on||tr(()=>FSH.on)||tr(()=>SNW.busy()||SNW.sc)||tr(()=>GN.Q||HRT.qf)||tr(()=>YR.ny.s!=null&&YR.ny.s>-150&&YR.ny.s<140)||CAM.cur&&CAM.cur.prio>=3&&!/^(hhi|hh|room)$/.test(CAM.cur.owner));
// ---------- 2. who is asking at this moment? '' = nobody
const card=()=>{const a=V21P.ask,e=a&&a.el;return e&&e.isConnected&&e.id!=='p21help'&&e.classList.contains('on')&&!e.classList.contains('sm')};
const who=F.who=()=>M.bo?'lamp':HH.inv?'hand':card()?'card':F6.on?'today':HQ.on?'q':'';
// the story: the lamp waits and he stands near it · Mocha is about to say his wish · on the way · the first minutes there
const near=(x,z,r)=>hy(YOU.x-x,YOU.z-z)<r,mine=a=>!!(a&&(a.fx==='lmpt'||a.flw));
const story=F.story=()=>camS.mode!=='walk'?'':M.un&&near(M.p[0],M.p[1],26)?'lamp':M.ask||F.wish&&!F.wish.said&&pn()-F.wish.t0<9e4?'ask':mine(G.act)&&G.mode==='travel'&&hhD()<24?'way':F.at&&pn()-F.at.t<15e4&&near(F.at.x,F.at.z,16)?'place':'';
// a card he has left alone folds into a small round picture. It waits there, but it asks nobody any more: his hands are free again (else Mocha never came back that evening)
{const f=p21Busy;p21Busy=function(){const a=V21P.ask;if(!(a&&a.el&&a.el.classList.contains('sm')))return f.apply(this,arguments);V21P.ask=null;try{return f.apply(this,arguments)}finally{V21P.ask=a}}}
// may this one speak now? hand = Mocha holds out his hand · card = a question on paper · today = the paper of the day
const REST={hand:4e4,card:9e4,today:7e4};
const may=F.may=k=>{const w=who();if(w&&w!==k||full())return false;const s=story();if(s&&!(k==='hand'&&(s==='ask'||s==='way')))return false;const n=pn();if(k==='hand')return n-F.we>(F.wl==='lamp'?0:REST.hand);
 return n-F.we>REST[k]&&n-(M.s0||0)>6e4&&F.still>3&&bubbleT<=0&&n-(F.tk||-1e9)>2e4&&STICK.id===null};
F.md=()=>IN.on&&IN.pid==='cabin'&&may('card');
// his own "i'm off to the bakery, come with me?": never into something else, and never for the walk that has its own words
{const f=hhAsk;hhAsk=function(){if(mine(G.act)||!may('hand')||F.wish&&!F.wish.done&&pn()-F.wish.t0<6e4)return false;return f.apply(this,arguments)}}
// ---------- 3. the questions on paper wait here, the most important first: somebody with horns, then the coal
{const f=p21AskCard,RX=/horns is standing|is ringing|gone warm/;p21AskCard=function(t,...r){if(!RX.test(String(t))||F.go)return f.apply(this,arguments);const A={el:document.createElement('div')},k=/horns/.test(t)?'kr':'coal';F.q[k]={a:[t,...r],A,t:pn()};return A};
 F.next=()=>{if(V21P.ask)return;/* one at a time, also when it lies there folded */for(const k of ['kr','coal']){const w=F.q[k];if(!w)continue;if(pn()-w.t>18e5||(k==='kr'?KR.met():KL.ask!==w.A)){delete F.q[k];continue}/* the horns only when the thing of tonight has had its time */if(k==='kr'&&F.wish&&!F.wish.done||!may('card'))return;delete F.q[k];F.go=1;try{const A=f(...w.a);if(k==='coal')KL.ask=A}catch(e){er('card',e)}F.go=0;F.we=pn();note(k);return}}}
// ---------- the paper of the day: at most three short lines. In the evening Mocha tells what is on, so then it lies in the bag; by day it comes when he stands still
/* (when he is away on a trip nobody tells it: then the paper comes in the evening too) */const eve=()=>G.mode!=='trip'&&!S.trip&&hr()>=15,paper=()=>{F.day=null;try{const k=dkey(Date.now());f6Fix(S);S.f6.d=k;S.f6.t=Date.now();save()}catch(e){er('paper',e)}F.n++};
{const f=f6Busy;f6Busy=function(){if(F6.auto||F6.pend){if(!may('today')){if(F6.pend&&camS.mode==='walk'&&eve()&&!full()&&M.arr>1){F6.pend=0;F6.auto=0;paper();return true}F6.tries=0;return true}if(eve()){F6.pend=0;F6.auto=0;paper();return true}}return f.apply(this,arguments)}}
// ---------- 4. small news: into the bag, unless his own finger asked for them
{F.tap=-1e9;addEventListener('click',e=>{if(!(e.target&&e.target.id==='c'))F.tap=pn()},true);const NEWS=/^(🎨|🎬|🎤|❓|📖|🧺|🌙|💬|📮|📬|📰|💼|🎁|🛍|💎|🧣|🎯|🪙 Mocha|🎶|🔨|📦|📋|📱)|\bMocha\b(?! is (away|at))|Gazette|Dividend|care package|stamp card|counts you as|% of|catalog/u,STAY=/^(🔒|🚧|🚪|🎣|📷|😋|🐟)/u,f=toast;
 F.bag=t=>{flLately(t);if(!/^💬/.test(t))F.n++;note('bag '+String(t).slice(0,40))};
 toast=function(t,o){const s=String(t==null?'':t);if(!s||isQuiet||!F2U.on||camS.mode!=='walk'&&M.arr>1||F.lk||pn()-F.tap<3200||STAY.test(s))return f.apply(this,arguments);if(NEWS.test(s)||story()){F.bag(s);return}return f.apply(this,arguments)}}
// the number on the bag: letters he has not read and news he has not seen. Opened, the bag shows them, newest first
{const f=flTick;flTick=function(){const r=f.apply(this,arguments);try{if(F2U.on&&camS.mode==='walk'){const n=(F2U.un||0)+F.n,e=F2U.sat.querySelector('em'),t=n>9?'9+':n?String(n):'';if(e.textContent!==t){e.textContent=t;e.classList.toggle('on',n>0)}}}catch(e){er('bag',e)}return r}}
{const g=()=>{const f=F2U.foot;if(!f||f.querySelector('.flT'))return;const b=document.createElement('button');b.type='button';b.className='flL flT';b.innerHTML='<b>Today</b><span></span>';b.onclick=()=>{flFan(0);try{f6Show({noAway:1})}catch(e){er('today',e)}};f.insertBefore(b,f.firstChild)};
 const f=flFan;flFan=function(on){const r=f.apply(this,arguments);try{if(F2U.fan&&on){g();const t=F2U.foot.querySelector('.flT span');if(t){if(!F.day)F.day=f6Compose({noAway:1}).L.sort((a,b)=>/^yr:/.test(b.k)-/^yr:/.test(a.k)).slice(0,3).map(c=>c.e).join(' ');t.textContent=F.day?'what is on  '+F.day:'all is quiet'}if(F.n>1&&!F2U.all){F2U.all=1;F2U.foot.classList.add('all');flFoot(1)}F.n=0}}catch(e){er('fan',e)}return r}}
// ---------- while somebody asks, no other tag hangs in the picture; while he holds out his hand only this one
{const f=tagHide;tagHide=function(){if(f.apply(this,arguments))return 1;const w=who();return w==='card'||w==='today'||w==='lamp'&&!TG.on?1:0}}
/* (on the dock the plane stood in front of his hand, and nobody could take it) */{const f=v21Act;v21Act=function(x,z){if(HH.inv){const a=V21.act.find(q=>q.id==='hh');if(a&&a.near(x,z))return a}return f.apply(this,arguments)}}
{const f=tagList;tagList=function(){const O=f.apply(this,arguments);if(HH.inv){const i=O.find(q=>q[2]&&q[2].id==='hh');O.length=0;if(i)O.push(i)}/* "Go see Mocha": once in four minutes is enough, his little ghost at the edge of the picture shows the way all the time */const j=O.findIndex(q=>q[0]==='in'&&q[2]==='mocha'),n=pn();if(j>=0){if(F.come||n-(F.gs||-1e9)>12e3&&n-(F.gs||-1e9)<24e4)O.splice(j,1);else if(n-(F.gs||-1e9)>12e3)F.gs=n}return O}}
{const st=document.createElement('style');st.textContent='body.flwask #uiGo,body.flwask #hint{opacity:0!important;pointer-events:none!important}#f6card{max-width:348px;padding:12px 14px 14px!important}#f6card .b29mast{border:0!important;margin:0 0 2px!important;padding:0!important}#f6card .b29mast b{font-size:17px!important}#f6card .f6go{min-height:52px;padding:8px 13px;margin-top:7px;font-size:15.5px;line-height:1.28}#f6card .f6go small{display:none}.flF .flT{color:inherit}';document.head.appendChild(st)}
// ---------- Mocha says nothing twice within ten minutes, and while the evening tells its story he does not talk about his hobbies in between
{const N=new Map(),key=t=>String(t).toLowerCase().replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim().slice(0,46),NOTE=/✨|more things?!$|\(level \d|new hobby|^the other day|^a week ago|^getting better at/i,f=say;let nt=-1e9;
 say=function(t,d,k){try{if(t&&camS.mode==='walk'&&!M.on&&!HH.inv&&!V2D.on){const s=String(t),q=key(s),n=pn();if(q.length>7){const a=N.get(q);if(a!=null&&n-a<6e5&&n-a>30)return}if(NOTE.test(s)&&!HH.my){if(story()||who()||n-nt<3e5)return;nt=n}if(!HH.my&&F.at&&pn()-F.at.t<4e4)return;const b=bubble.textContent,r=f.apply(this,arguments);if(q.length>7&&bubble.textContent!==b)N.set(q,n);if(N.size>90)N.delete(N.keys().next().value);return r}}catch(e){er('say',e)}return f.apply(this,arguments)}}
F.tell=(t,d)=>{HH.my=1;try{say(t,d||Math.max(3,2+t.length*.052))}finally{HH.my=0}};
{const f=q12Welcome;q12Welcome=function(){return may('card')&&pn()-(M.s0||pn())>3e5?f.apply(this,arguments):false}}
// the red "!" over the heads of people who have some news: not every five seconds, and not while something else is going on
// "while you were away" as a whole page only when he opens it himself; by itself it is one line in the bag
{const f=dispatch;dispatch=function(){const e=$('#b29dsp'),h=e&&e.classList.contains('hidden'),r=f.apply(this,arguments);try{if(!F6.q&&h&&pn()-F.tap>3200){e.classList.add('hidden');if(r&&r.hl)F.bag('📰 '+f6One(r.hl))}}catch(x){er('dispatch',x)}return r}}
F.tick=dt=>{const n=pn(),w=who();if(TK.open)F.tk=n;if(w||story()||HH.on)TK.bangT=Date.now();else if(TK.bangT!==F.bt)F.bt=TK.bangT+=2e4;if(w==='card'&&F.w!==w){GLQ.card=n;/* it never catches a thumb that was already on its way down */const e=V21P.ask.el.style;e.pointerEvents='none';setTimeout(()=>{e.pointerEvents=''},550)}if(w){F.w=w;F.wl=w;F.we=n;if(w==='hand')F.ht=n}else F.w='';F.still=YOU.moving>.05||STICK.id!==null||camS.mode!=='walk'?0:F.still+dt;const a=w==='card'||w==='hand'||w==='lamp'||w==='today'||F.come>0;/* (he is on his way already) */if(a!==F.ba){F.ba=a;B.toggle('flwask',!!a)}if((F.nt=(F.nt||0)-dt)<=0){F.nt=1;F.next()}};
V21.tick.push(dt=>{try{F.tick(Math.min(.12,dt||0))}catch(e){er('tick',e)}});
window.__mocha.flow=()=>({w:who(),st:story(),full:full(),n:F.n,q:Object.keys(F.q),still:+F.still.toFixed(1),since:Math.round((pn()-F.we)/1e3),err:F.err,wish:F.wish&&[F.wish.id,F.wish.said?1:0,F.wish.done?1:0],at:F.at&&F.at.id,log:F.log.slice(-14)});
})();
// ==== V23 FLOW END ====
