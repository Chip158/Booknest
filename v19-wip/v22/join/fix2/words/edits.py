# python3 -I edits.py IN OUT : what is said and when (round 2, area "words"). Small exact replacements + one block (block.js beside this file) before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:print('NOT',n,a[:120]);sys.exit(1)
    s=s.replace(a,b)
# --- long lines: pages end where a sentence or a phrase ends, and stay as long as they take to read
one("function popSplit(t){const W=t.split(/\\s+/),P=[];let c='';for(const w of W){if(c&&(c+' '+w).length>52){P.push(c);c=w}else c=c?c+' '+w:w}if(c)P.push(c);return P.length?P:[t]}",
"""function popSplit(t){t=String(t).replace(/\\s+/g,' ').trim();const MX=84,S=[];
  const half=x=>{if(x.length<=MX)return[x];let b=-1,bs=1e9;for(const m of x.matchAll(/[,;:…)] |[-–] | (?=(?:and|but|because|so|then|when|while|which|who|where|until|with|if|or|like|for|in|at|on|to|from|of)\\b)| /g)){const i=m.index+(m[0].length>1?1:0),q=m[0].length>1?(m[0][0]===','||m[0][0]===')'?0:-6):/^(?:and|but|because|so|then|when|while|which|who|where|until|with|if|or)\\b/.test(x.slice(m.index+1))?5:/^(?:like|for|in|at|on|to|from|of)\\b/.test(x.slice(m.index+1))?14:40;if(i<14||x.length-i<14)continue;const k=Math.ceil(x.length/MX),v=q+Math.abs(i-x.length/k*(i<x.length/2||k<3?1:k-1))*.7+(i>MX?60:0);if(v<bs){bs=v;b=i}}
    if(b<0)return[x];return half(x.slice(0,b).trim()).concat(half(x.slice(b).trim()))};
  {let i=0;const Z=[...t.matchAll(/[.!?]+["'”’)*]*(?:\\s*(?:\\p{Extended_Pictographic}|[\\uFE0F\\u200D♪]|[\\u{1F3FB}-\\u{1F3FF}])+)*(?=\\s|$)/gu)].map(m=>m.index+m[0].length).concat(t.length);for(const e of Z){const x=t.slice(i,e).trim();i=e;if(!x)continue;if(!/[a-z0-9]/i.test(x)&&S.length)S[S.length-1]+=' '+x;else S.push(...half(x))}}
  const P=[];for(const x of S){const l=P[P.length-1];if(l&&(l+' '+x).length<=(l.length<16||x.length<16?MX:62))P[P.length-1]=l+' '+x;else P.push(x)}return P.join(' ').replace(/\\s+/g,'')===t.replace(/\\s+/g,'')&&P.length?P:[t]}
const popT=x=>clamp(1.3+String(x||'').length*.046,2.2,5.2);""")
one("el.textContent=el._pgS;el._w=el._h=0;bubNow(el);el._pt=2.6;if(last)el.classList.remove('pg')}","el.textContent=el._pgS;el._w=el._h=0;bubNow(el);el._pt=popT(el._pgS);if(last)el.classList.remove('pg')}")
one("if(tx.length>58){const P=popSplit(tx);el._pg=P;el._pi=0;el._pgS=P[0]+' ›';el.textContent=el._pgS;el._w=el._h=0;bubNow(el);el._pt=2.6;el.classList.add('pg');popExt(s,P.length*2.6+.4)}","const P=tx.length>58?popSplit(tx):null;if(P&&P.length>1){el._pg=P;el._pi=0;el._pgS=P[0]+' ›';el.textContent=el._pgS;el._w=el._h=0;bubNow(el);el._pt=popT(P[0]);el.classList.add('pg');popExt(s,P.reduce((a,x)=>a+popT(x),.6))}")
# --- a story he tells by himself went out as it was cut in the save ("9:25am train to Leavenworth! Window s"); it goes through the story teller now, and one a minute is enough
one("if(near&&Array.isArray(S.toTell)&&S.toTell.length&&!G.sleep){let q=S.toTell.shift();","if(near&&Array.isArray(S.toTell)&&S.toTell.length&&!G.sleep&&!(at-(+F1.vT||0)<75e3&&at>=F1.vT)){F1.vT=at;let q=S.toTell.shift();")
one("if(q){try{say(q.x,5)}catch(e){}const th=q.id&&","if(q){try{if(q.k==='th')say(q.x,5);else f1Say(f1Story(q,at))}catch(e){}const th=q.id&&")
one("x:String(text).slice(0,90).replace(/^I /,'i ').replace(/^./,c=>c.toLowerCase())+' ✨'","x:lzTell(text,130).replace(/^I /,'i ').replace(/^./,c=>c.toLowerCase())+' ✨'")
one("s=s.replace(/\\s*✨\\s*$/,'');if(s.length>96){s=s.slice(0,96);cut=true}else if(big&&s.length>=89)cut=true;\n  if(cut){const m=s.match(/^[\\s\\S]*[.!?…](?=\\s|$)/);if(m&&m[0].length>=30)s=m[0];else{const i=s.lastIndexOf(' ');s=(i>40?s.slice(0,i):s).replace(/[\\s,;:(\\-]+$/,'')+'…'}}",
"s=s.replace(/\\s*✨\\s*$/,'');if(s.length>150)cut=true;else if(big&&s.length>=88&&!/[.!?…)\"”’*]$/.test(s))cut=true;\n  if(cut)s=lzTell(s+(s.length>150?'':' #cut'),Math.min(150,s.length));s=lzLow(s);")
one("bubbleT<=0&&now-B29P.tellT>4e3){B29P.tellT=now;f1Tell(now)}","bubbleT<=0&&now-B29P.tellT>45e3&&now-(+F1.vT||0)>3e4){B29P.tellT=now;f1Tell(now)}")
one("replace(/\\btonight\\b/gi,'that night');return s+(big?' ✨':'')}","replace(/\\btonight\\b/gi,'that night');return s+(big?' ✨':'')}\n// the diary leaves the 'I' out (\"Bought a ticket\"); a story told to somebody has one\nfunction lzI(s){return String(s).replace(/^((?:finally |just |also |only )?)(?!(?:need|seed|speed|indeed|hundred|tired|red|bed|shed|worried)\\b)([a-z]{2,}ed|bought|brought|built|came|caught|drew|fell|felt|found|gave|got|had|heard|held|kept|knew|left|lost|made|met|ran|read|rode|said|sang|sat|saw|slept|spent|stood|swam|taught|thought|told|took|tried|went|woke|won|wore|wrote)\\b/,'i $1$2')}")
one("if(now-(+q.o||+q.t||now)>864e5)s='the other day, '+s.replace(","s=lzI(s);if(now-(+q.o||+q.t||now)>864e5)s='the other day, '+s.replace(")
# --- a memory in one line: it ends where a sentence or a phrase ends
one("if(x.length<=n)return x;const c=x.slice(0,n),i=Math.max(c.lastIndexOf(' '),20);return c.slice(0,i).replace(/[\\s,;:(]+$/,'')+'…'}",
"""if(x.length<=n)return x;return lzEnd(x.slice(0,n))}
// the front part of a line that was cut: back to the last comma or "and", never inside a word, never ending on "and a little"
function lzEnd(c){c=String(c);const at=(re,k)=>{const L=[...c.matchAll(re)].map(m=>m.index+(/[.!?]/.test(m[0])?m[0].length:0)).filter(i=>i>=Math.max(16,c.length*k));return L[L.length-1]},i=at(/[.!?]+["”’)]*(?= )/g,.4)||at(/[,;:] | (?=(?:and|but|because|so|which|while|when|where|then|until|before|after)\\b)/g,.42)||at(/ (?=(?:with|for|from|in|at|on|to)\\b)/g,.42)||Math.max(c.lastIndexOf(' '),12);return c.slice(0,i).replace(/[\\s,;:(\\-]+$/,'').replace(/\\s+(?:a|an|the|and|with|of|to|in|on|at|for|my|his|her|their|some|so|but)$/i,'')}
// as many whole sentences as fit in n letters; if not even one fits, one whole phrase
function lzTell(x,n){x=String(x==null?'':x).replace(/\\s+/g,' ').trim();if(x.length<=n)return x;const m=x.slice(0,n+1).match(/^[\\s\\S]*[.!?…]["”’)]*(?=\\s)/);return m&&m[0].length>=30?m[0].trim():lzEnd(x.slice(0,n))}
// written with capitals, spoken without: only names keep theirs
let lzNM=null;function lzLow(x){if(!lzNM){lzNM=new Set('Mom Dad BOB Santa Seattle Leavenworth Portland Main Maple Salmon Christmas Halloween Thanksgiving January February March April May June July August September October November December Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split(' '));try{for(const c of CAST)for(const w of String(c.name).split(' '))lzNM.add(w)}catch(e){}try{for(const p of PLACES)if(p.name){const w=p.name.replace(/^The /,'').split(' ')[0];if(w.length>4)lzNM.add(w)}}catch(e){}}
  let me='';try{me=S.mem.userName||youName()}catch(e){}return String(x).replace(/\\bI(?=\\b|')/g,'i').replace(/(^|[.!?…]["”’)]*\\s+)(\\(?)([A-Z][\\w']*)(?=(\\s+[A-Z])?)/g,(m,a,p,w,n)=>lzNM.has(w.replace(/'s$/,''))||w===me||/^[A-Z]{2,}/.test(w)||n&&!/^(The|A|An|My|His|Her|This|That|And|But|So|Then|When|No|We)$/.test(w)?m:a+p+w[0].toLowerCase()+w.slice(1))}""")
one("lzCut(x.x,84).replace(/^I /,'i ').toLowerCase()}`","lzCut(x.x,84).replace(/^I /,'i ').toLowerCase().replace(/\\bthis (morning|afternoon|evening)\\b/g,'that $1').replace(/\\btonight\\b/g,'that night').replace(/\\btoday\\b/g,'that day')}`")
# --- three more places that cut a line in the middle of a word: an answer over the counter, a neighbour's answer with the AI, a day in the calendar
one("kSay(k,String(r.asked.answer).slice(0,140),6)","kSay(k,lzTell(r.asked.answer,170),6)")
one(".join(' ').trim().slice(0,160);if(!t)return null;",".join(' ').trim();t=lzTell(t,170);if(!t)return null;")
one("esc(e.text.length>120?e.text.slice(0,118)+'…':e.text)","esc(e.text.length>120?lzEnd(e.text.slice(0,118)).replace(/[.!?…]+$/,'')+'…':e.text)")
# --- a quieter ghost: a thought every 36 to 66 seconds, small words a little rarer, and he no longer reads his own act aloud three times in ten
one("musingT=rand(25,45);const m=lzMuse(muse)","musingT=rand(36,66);const m=lzMuse(muse)")
one("if(now<s.nb)return;s.nb=now+(s.a.wsFr?rand(14,22):rand(25,45))*1e3","if(now<s.nb)return;if(bubbleT>0){s.nb=now+3e3;return}/* never into the middle of a story */s.nb=now+(s.a.wsFr?rand(14,22):rand(34,60))*1e3")
one("const x=pick(L);s.said.push(x);say(x,2.6,true);return}}","const x=lzBag('bw'+(s.k||''),L);s.said.push(x);say(x,2.6,true);return}}")
one("say(Math.random()<.3?lzDo(a.doing)+'…':lzHere(a),2.5,true)}","bubbleT>.6&&bubble._pg||say(Math.random()<.06?lzDo(a.doing)+'…':lzHere(a),2.5,true)}")
one("s.said.push('rain');say(pick(WSBRAIN),2.8,true);return}","s.said.push('rain');say(lzBag('bwr',WSBRAIN),2.8,true);return}")
one("say(near==='you'?pick(['oh! hi 👋','hi!! 👋']):'👋',2.4,false)","say(near==='you'?lzBag('bwy',['oh! hi 👋','hi!! 👋','you again! good','hello, you 👋','oh! it\\'s you','*tiny wave*','hey hey 👋','there you are']):'👋',2.4,false)")
# --- Market Morning sold tomatoes and asked for their water in December
one("Gus, Hank, pumpkins, honey, and Wendell's tomatoes. I just walked around smelling everything.","${(m=>m>=6&&m<=9?\"Gus, Hank, pumpkins, honey, and Wendell's tomatoes\":m>=10||m<2?'Gus, Hank, winter apples, honey, and leeks as long as your arm':'Gus, Hank, rhubarb, honey, and radishes with their hats on')(new Date(t).getMonth())}. I just walked around smelling everything.")
one("water:`water ${nm}'s tomatoes`","water:`water ${nm}'s garden`")
# --- two shopkeepers on their day off said the same six words two minutes apart: one bag for all of them
one("lzBag((w?'h':'o')+k.id,w?","lzBag(w?'h'+k.id:'off',w?")
# --- "this clouds reminds me of the year the river froze"
one("clear:'sunshine',cloudy:'clouds',storm:'a storm'}[k]||k||'weather'}","clear:'sunshine',cloudy:'grey sky',storm:'storm'}[k]||k||'weather'}")
# --- frost on the bridge rail in the middle of July
one("'Took {bike} the long way round the lake. Frost on the bridge rail. I wrote hi in it.'","{x:'Took {bike} the long way round the lake. Frost on the bridge rail. I wrote hi in it.',mo:[11,12,1,2]},'Took {bike} the long way round the lake. A duck looked at us the whole time. I rang once, to be polite.'")
# --- "once upon a today, i got back from tacoma!. the end."
one("?`okay. once upon a today, ${l}. the end.`:","?`okay. once upon a today, ${String(l).replace(/[.!\\s]+$/,'')}. the end.`:")
# --- no children on the street between half past nine in the evening and half past six
one("m=pk(F.filter(k=>k!==p));kid(m,rnd()<.4);","m=pk(F.filter(k=>k!==p));kid(m,townHour()>=6.5&&townHour()<21.5&&rnd()<.4);")
# --- everybody in town wished the same two things all winter
one("if(ids.includes('christmas'))L.push('merry christmas, mocha! 🎄','happy holidays! ❄️');","if(ids.includes('christmas'))L.push('merry christmas, mocha! 🎄','happy holidays! ❄️','merry christmas! did you sleep at all? i didn\\'t','merry christmas! there\\'s gingerbread. help yourself','a very merry christmas to you 🎄');")
one("else if(th==='winter')L.push('happy holidays! ❄️','stay warm out there 🧣');","else if(th==='winter')L.push('happy holidays! ❄️','stay warm out there 🧣','mind the icy bit by the step','short days, long evenings. i don\\'t mind','there\\'s cocoa somewhere with your name on it','is that a new scarf? it looks warm','careful with the snow on the awning. it waits for people');")
# --- the people in the street: more to say in passing
one("'say hi to Mocha for me','i like this corner best']","'say hi to Mocha for me','i like this corner best','i had a plan. it went the other way','excuse me, are you the one with the cabin?','somebody baked something. i am following it','i know a shortcut. it is longer','left pocket, right pocket. ah. hat','do i know you? i would like to','my sister says hello. she says it to everybody','i am early for something. i forget what','you dropped nothing. i checked','that is a good jacket for standing in']")
one("'have you eaten? you look like soup']","'have you eaten? you look like soup','i put my gloves somewhere warm. i am still looking','mind the step, it is thinking about ice','the lamps came on just for me. i was the only one here','hot water bottle at home. he is waiting','one more corner and then socks']")
one("'i have been humming all morning','warm hands, warm heart']","'i have been humming since breakfast','warm hands, warm heart','there is tape on my elbow. still','two kinds of cookies. for research','somebody put a bow on the lamp post. it suits him']")
# --- quotes inside quotes, and a full stop before an exclamation mark
one("told me: \"${fact}\" ","told me: \"${String(fact).replace(/\"/g,\"'\")}\" ")
one("`oh, mocha! did you hear? ${yn[2]}!`","(()=>{const t=String(yn[2]).replace(/[.!]+$/,''),o=k.shop&&byId[k.shop]?byId[k.shop].name:'';if(o&&t.startsWith(o)){const r=t.slice(o.length);if(/^: /.test(r))return`oh, mocha! ${r.slice(2)}, let me tell you!`;if(/^ (fixed|got|has|had|is|made|won|sold|opened)\\b/.test(r))return`oh, mocha! look, we${r.replace(/^ is\\b/,' are').replace(/^ has\\b/,' have')}!`}return`oh, mocha! did you hear? ${t}!`})()")
one("`${k.name} told me ${yn[2]}. I didn't know that!","`${k.name} told me ${String(yn[2]).replace(/[.!]+$/,'')}. I didn't know that!")
# --- every shop "fixed up the inside: new shelves along the back wall" first: now each begins with something else
one("const i=nb[0];b[4]|=1<<i;b[0]-=E[0]*3;b[3]='reno'","const i=nb[wxHash(pid+'reno')%nb.length];b[4]|=1<<i;b[0]-=E[0]*3;b[3]='reno'")
# --- "The lamps came on all at once" at seven in the morning (he had just come back to a dark street); goals: his own words in his own mouth, and never the same goal straight again
one("if(dir>0&&!isQuiet&&G.mode!=='trip'&&!inHome(G.x,G.z)&&!PLACES.some(","if(dir>0&&!isQuiet&&hourAt(Date.now())>14&&G.mode!=='trip'&&!inHome(G.x,G.z)&&!PLACES.some(")
one("`i did it!! ${d.text} ✅`","`i did it!! i wanted to ${String(d.text).replace(/^./,c=>c.toLowerCase()).replace(/\\bI\\b/g,'i')}, and i did ✅`")
one("toast(`🎯 Mocha reached his goal: ${g.text}`)","toast(`🎯 Mocha reached his goal: ${String(g.text).replace(/\\bI've\\b/g,\"he's\").replace(/\\bmy\\b/g,'his').replace(/\\bme\\b/g,'him')}`)")
one("const g=pick(opts);S.goal={...g,progress:0,since:t};","const oldG=o=>(S.diary||[]).some(e=>e&&e.tag==='Goal'&&t-e.t<4*864e5&&/^Did it/.test(e.text)&&e.text.includes(o.text)),g=pick(opts.some(o=>!oldG(o))?opts.filter(o=>!oldG(o)):opts);S.goal={...g,progress:0,since:t};")
# --- a new hobby in the morning and another one five minutes later: three days between two of them (the wish does not go away, it only waits)
one("||hobbyByName(h.name)||S.hobbies.length>=12)return;const place=","||hobbyByName(h.name)||S.hobbies.length>=12||S.hobbies.some(x=>t>=+x.since&&t-x.since<3*864e5))return;const place=")
# --- the little tram sleeps when it does not run (it stood lit with passengers at five in the morning), and after half past ten it drives off to its shed instead of standing there for as long as somebody looks
one("if(!TR.out&&TR.t<0&&!(near(70)&&PX.seen(TR.x,0,4))){TR.out=1;while(TR.rid.length)alight();","if(!TR.out&&(!TR.n0||TR.t<0&&!(near(70)&&PX.seen(TR.x,0,4)))){TR.out=1;if(!TR.n0)for(const p of TR.rid.splice(0)){p.role=null;p.fix=0;p.y0=null;p.ps=null;p.u.st.pose=null;PX.off_(p)}while(TR.rid.length)alight();")
one("g.visible=false;if(TR.drv)TR.drv.vis0=1}}\n   else if(TR.out)","g.visible=false;if(TR.drv)TR.drv.vis0=1}else if(!TR.out&&TR.t<-3&&!TR.waits()){const n=STOPS.length-1,z=PX.seen(STOPS[n][0],0,4)&&!PX.seen(STOPS[0][0],0,4)?0:n,e=STOPS[TR.s+Math.sign(z-TR.s)];if(e&&z!==TR.s){TR.st='go';TR.s=STOPS.indexOf(e);TR.dir=e[0]>TR.x?1:-1}}}\n   else if(TR.out)")
one("else if(TR.out){if(!near(70)||!PX.seen(TR.x,0,4)){TR.out=0;TR.t=5}}","else if(TR.out){if(!near(70)||!PX.seen(TR.x,0,4)){TR.out=0;TR.t=5}else{const f=PX.foc||[0,0],i=STOPS.findIndex(q=>Math.hypot(q[0]-f[0],f[1])>=70||!PX.seen(q[0],0,4));if(i>=0){TR.s=i;TR.x=STOPS[i][0]}}/* he looks at the empty stop at half past six: the first tram comes from round the corner */}")
one("if(TR.rid.length<5)board();if(TR.rid.length<4&&Math.random()<.5)board()}","if(TR.rid.length<5&&runs())board();if(TR.rid.length<4&&runs()&&Math.random()<.5)board()}")
one(" TR.y=navFloor(TR.x,0);g.position.set(TR.x,TR.y+"," TR.n0=1;TR.y=navFloor(TR.x,0);g.position.set(TR.x,TR.y+")
B=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'block.js'),encoding='utf8').read()
i=s.rindex("BOOT.done();");s=s[:i]+B+s[i:]
open(sys.argv[2],'w',encoding='utf8').write(s);print('words ok')
