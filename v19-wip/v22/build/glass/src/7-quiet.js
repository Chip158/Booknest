// ==== GLASS 7: ONE THING AT A TIME ==== for the first minute nothing asks for anything. Then one card, and at least two minutes before another one
const GLQ={t0:performance.now(),card:-1e9,ask:null,n:0},glQuiet=now=>now-GLQ.t0<6e4,GLASK=/horns is standing|is ringing|gone warm/;
{const f=f6Busy;f6Busy=function(){if(F6.auto||F6.pend){const n=performance.now();if(glQuiet(n)||n-GLQ.card<12e4||V21P.ask||P21R.on||HH.on||HH.inv||DOR.on){F6.tries=0;return true}}return f.apply(this,arguments)}}
{const f=f6Show;f6Show=function(){GLQ.card=performance.now();return f.apply(this,arguments)}}
{const f=f6Close;f6Close=function(){if(F6.on)GLQ.card=performance.now();return f.apply(this,arguments)}}
{const f=p21AskCard;p21AskCard=function(text,yes,no,on){const now=performance.now();if(!GLASK.test(String(text)))return f.apply(this,arguments);
  if(glQuiet(now)||now-GLQ.card<12e4||F6.on||HH.on||HH.inv||DOR.on||GLP.el&&!GLP.small){const el=document.createElement('div'),A={el};GLQ.ask=/ringing|warm/.test(text)?{a:[text,yes,no,on],A,t:now}:null;return A}
  GLQ.card=now;GLQ.n++;const A=f.apply(this,arguments);/* it never catches a thumb that was already on its way down */if(A&&A.el){A.el.style.pointerEvents='none';setTimeout(()=>{A.el.style.pointerEvents=''},550)}return A}}
// the coal rings only once a day: its question waits here until there is room for it
function quietTick(now){const q=GLQ.ask;if(!q||now<(GLQ.ck||0))return;GLQ.ck=now+900;let own=null;try{own=KL.ask}catch(e){}if(own!==q.A||now-q.t>6e5){GLQ.ask=null;return}if(glQuiet(now)||now-GLQ.card<12e4||F6.on||HH.on||HH.inv||DOR.on||POP.busy||V21P.ask||KR.on||YOU.moving>.08)return;GLQ.ask=null;const A=p21AskCard(...q.a);try{KL.ask=A}catch(e){}}
// "while you were away" waits as well
{const f=dispatch;dispatch=function(){const n=performance.now(),a=arguments;if(glQuiet(n)){clearTimeout(GLQ.dt);GLQ.dt=setTimeout(()=>{if(F6.on||F6.pend||performance.now()-GLQ.card<12e4||POP.busy||TK.open||KR.on||camS.mode==='walk'&&YOU.moving>.08)return;GLQ.card=performance.now();try{f.apply(null,a)}catch(e){}},Math.max(500,6e4-(n-GLQ.t0)+400));return}return f.apply(this,a)}}
