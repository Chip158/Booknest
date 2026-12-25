// ==== V23 ANSWERS: what he taps in a talk he also says with his hands, and the other one takes it in before he answers. Heavy things get no gesture at all: both just stand there and listen ====
{const RE=[['thanks',/\bthank|\bthanks\b|\bcheers\b|appreciate|that('s| is) (very |so )?(kind|sweet)|you('re| are) the best/i],
 ['no',/^(no|nope|nah|never|not (now|today|yet|really|for me)|ask me later|maybe later|later|i('m| am) (good|fine|okay)|i (did|do|would|could|can)(n't| not)|neither|none|nothing)\b/i],
 ['joke',/\bjoke|\briddle|\bfunny|\bha(ha)+|tongue|are you a goat|\bboo\b|\bpun\b|knock knock|\bprank|\bsilly|i would do it again|i am innocent/i],
 ['yes',/^(yes|yep|yeah|yup|sure|of course|okay|ok|deal|honest|always|both|absolutely|i do\b|i will|let's|why not)\b/i],
 ['kind',/^(hi|hello|hey|good (morning|evening|night|afternoon)|merry|happy)\b|you look|\bi like\b|\bi love\b|love (it|this|your)|\bnice\b|beautiful|lovely|\bproud\b|give…|can i help|need a hand|hang out|\bhug\b|for you|join you|sit with|keep you company|miss(ed)? you|well done|congrat/i],
 ['ask',/\?\s*(❗|~|\d|$)|\?$|^(tell me|about you|how|what|who|where|why|when|any|do you|are you|say something nice)/i]];
const HARD=/\b(sad|died|dead|dying|death|funeral|lonely|alone|cry(ing)?|hurts?|hurting|scared|afraid|sick|hospital|lost (my|our|him|her)|miss (him|her|them)|grief|sorry for|cancer|broke up|hate myself|hopeless|give up|worthless|depress\w*|anxious|panic|suicid\w*|kill)\b/i;
let care=-1e9,last='',lt=-1e9,Q=[];/* what comes next: [when, what] in the town's own time */{const f=BDY.feed;BDY.feed=function(W,t){f(W,t);if(Q.length){if(!TK.open)Q=[];const L=Q.filter(q=>q[0]<=T);if(L.length){Q=Q.filter(q=>q[0]>T);for(const q of L)q[1]()}}}}const quiet=()=>T-care<75&&T>care-1;
const tag=l=>{l=String(l||'').trim();if(!l||l.length>90)return'';if(HARD.test(l))return'hard';for(const [k,re] of RE)if(re.test(l))return k;return''};
{const f=p21Care;p21Care=function(){care=T;Q=[];return f.apply(this,arguments)}}
// what the other one does with it. When both his hands are full a nod or a laugh says it
const BACK={thanks:['touched','bow','nod'],no:['nod','bow'],joke:['laugh'],yes:['nod','bow'],kind:['touched','notice','bow'],ask:['think','think','nod']};
const say_=(l,typed)=>{if(!TK.open||!BDY.on)return'';let k=tag(l);if(k==='hard'){care=T;return''}if(!k||quiet()||BDY.W.sc)return'';/* the same thing three times in a row is a machine */if(k===last&&T-lt<9&&Math.random()<.55)return k;last=k;lt=T;
 try{Y18.g=null}catch(e){}const me=visitor,g=TK.c&&TK.c.obj;Q.push([T+(typed?.1:0),()=>{if(!BDY.do(me,k==='no'?'nope':k))BDY.do(me,k==='joke'?'laugh':k==='no'?'notice':k==='ask'?'notice':'nod')}]);
 if(g&&g.userData&&g.userData.wk){const L=BACK[k],r=L[Math.random()*L.length|0];Q.push([T+(k==='ask'?.45:k==='joke'?1.15:.85),()=>{if(TK.c&&TK.c.obj===g&&!BDY.do(g,r))BDY.do(g,k==='joke'?'laugh':'nod')}])}return k};
{const f=tkPick;tkPick=function(i){const c=TK.chips[i];if(c&&!c.bye)try{say_(c.l)}catch(e){}return f.apply(this,arguments)}}
{const f=talkSubmit;talkSubmit=function(){try{const t=TKI.value.trim();if(t)say_(t,1)}catch(e){}return f.apply(this,arguments)}}
BDY.tag=tag;BDY.careT=()=>care}
