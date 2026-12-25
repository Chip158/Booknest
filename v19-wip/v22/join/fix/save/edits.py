#!/usr/bin/env python3
# python3 -I edits.py IN OUT : repairs of "save" (saves, dates, serious messages, texts) on the joined town v22. Every replacement must fit exactly once (or as often as said).
import sys
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:110]);s=s.replace(a,b)
def txt(a,b,n=1):
    # words only: when somebody before me changed the same sentence, his stays and this one is only reported
    global s
    c=s.count(a)
    if c!=n:print('save: words not placed',c,a[:90]);return
    s=s.replace(a,b)
# ---- 1 Dec 5: the Krampus run has no scene yet, so nothing speaks of it: his day, his greeting, the paper, the letter, the Today card. He waits on the platform instead (Tamarack comes with that train) ----
one("1715-1810 krplat krwait;1810-1915 krsq krrun;1915-2200 krsq krcake'","1715-1810 krplat krwait;1810-2115 krsq krlurk'")
one('''dec5:["TONIGHT. bells at half past six, by the fountain. bring a pot and a spoon. you may run away from me if you have time",
   "Krampus night. i frighten the town and the town gives me cake. it is an old arrangement"]''','''dec5:["december fifth. on this day i came to frighten the town for one night. it has been a long night",
   "Tamarack comes down for the winter today, on the evening train. i do not wait for people. i only like that platform"]''')
one('dec6:["yesterday i was terrifying. today i am sweeping up after it. nobody tells you about the sixth"]','dec6:["yesterday was december fifth. today i sweep. nobody tells you about the sixth"]')
one("[2,1205,8,.5,'news','run'],[3,1206,8,2,'news','ran'],","")
one("[9,1201,9,4,'mail','dec1'],","")
one(" if(md===1205&&h>=7&&h<21)return['run','Krampus night! Bells at half past six, by the fountain. Bring a pot and a spoon.','go and see him',1];\n","")
# Jan 6: once he has missed the train, nobody says that he is about to take it
one("if(md===106&&h>=8&&h<18.6)return['train'","if(md===106&&h>=8&&h<18.6&&(K.ev.miss|0)!==new Date(now).getFullYear())return['train'")
one("L[h>=18.7?1:0]","L[h>=18.7||(krS().ev.miss|0)===new Date(now).getFullYear()?1:0]")
# ---- 2 texts: right time, right place, true ----
txt('it is five o\'clock and i am already sleepy','i will be asleep by six')
txt('good morning. i was only passing. i have been passing since six"','i was only passing. i have been passing since six this morning"')
txt('half past five, by the bakery. it smells best there','a quarter to five, by the fountain. one can smell the bakery from there')
one('return p21Pick(KRX.evening)','return p21Pick(nightAmt>.2?KRX.evening:KRX.evening.slice(0,1))')
txt('The twelve smoky nights begin.','The twelve smoky nights have begun.')
txt('`Tonight at half past five Krampus walks the smoke past ${krlDoor(i)}. It smells like fir and oranges.`','`Tonight from half past five Krampus walks the smoke past ${krlDoor(i)}. It smells like fir and oranges.`')
txt('three cold steps to go. He is at the big tree until nine.','three cold steps to go. He is on Lantern Square until nine.')
txt('Krampus is at the big tree until nine tonight. He says he is not looking at it.','Krampus is on Lantern Square until nine tonight, across from the big tree. He says he is not looking at it.')
txt('i am at the big tree until nine. i am not looking at it. i am only standing where it is','i am on the square until nine, across from the big tree. i am not looking at it. i am only facing that way')
txt('two rolls are hidden under the cloth. you did not hear it from the List','the rolls are still warm then. you did not hear it from the List')
txt('the third prize was a ham. nobody can finish a ham alone. this is not an invitation. sunday. -Krampus','somebody left a ham on my step, for the best costume in town. i was not wearing one. nobody can finish a ham alone. i have come very close. -Krampus')
txt('i have been saying so all day. i won third prize','i have been saying so all day. a child asked where i bought the feet')
txt('Third prize in the costume contest went to Krampus, who says he was not in it','Everybody agrees that Krampus had the best costume last night. Krampus says he was not wearing one')
txt('see you in december, you big fool','see you in december, you big rug')
txt("'number 13 up there says hello when i look away'","'one lantern in there only swings when i look away'")
txt("'dark at four. so, cocoa at four'","'dark so early. so, cocoa early'")
txt('The seat by the window is free.','There is room for you at the back, where the bell is.')
txt("'PUMPKINS! THEY HAVE NO BONES!'","([8,9,10].includes(new Date().getMonth())?'PUMPKINS':'POTATOES')+'! THEY HAVE NO BONES!'")
one("are going skating tonight, around ${fmtH(","are going skating ${Math.max(b[0][0],b[1][0])>=17?'tonight':'this afternoon'}, around ${fmtH(")
one("${e.info.split('. ')[0].replace(/\\.$/,'').replace(/ \\(.*$/,'')}.`","${e.id==='artwalk'&&!tevFirstThu(Date.now())?'Three easels on Lantern Square, and Sol beside them':e.info.split('. ')[0].replace(/\\.$/,'').replace(/ \\(.*$/,'')}.`")
txt("x:'Somebody hung lights over all of Main Street last night. It took one ladder and eleven opinions.'","x:'The Christmas lights are up, over all of Main Street. It took one ladder and eleven opinions.'")
txt('They took the lights and the tall tree down this morning. Main Street looks like it lost its hat','They took the tall tree and the Christmas lights down this morning. Main Street looks like it lost its hat')
one("when:t=>ylMD(t)===107,e:","when:t=>ylMD(t)===107&&ylHour(t)>=5,e:")
txt('They took the lights on Main Street down this morning. Mocha said goodbye to every single bulb.','The Christmas lights came down this morning, and the plain warm ones went up. Mocha said goodbye to every single bulb.')
one("m<8?HHL.sum:HHL.fal}","m<8?HHL.sum.filter(x=>x[0]!=='t'||nightAmt<.35&&new Date().getHours()>17):HHL.fal}")
txt("'this one is called Gerald. do not tell the others'","'this one is called Marjorie. do not tell the others'")
txt('it appears on my step. i have opened an investigation. the witness is a leek','it appears on my step. nobody rings. i have eaten the evidence')
one("const nm=id=>String((CASTB[id]||{}).name||'').split(' ')[0],door=","const nm=id=>{try{return q19First(id)}catch(e){return String((CASTB[id]||{}).name||'').split(' ')[0]}},door=")
one("const nm=c.name.split(' ')[0];T.gifts++","const nm=q19First(id);T.gifts++")
# (what is only true today, the carols on Dec 24 or the lights taken down on Jan 7, comes before what is true every day)
one("if(L.length){const r=seeded(dk*3+17),i=Math.floor(r()*L.length),q=L[i];","if(L.length){const Y=L.filter(q=>/^yl:/.test(q.k));if(Y.length)L.splice(0,L.length,...Y);const r=seeded(dk*3+17),i=Math.floor(r()*L.length),q=L[i];")
# a story that is cut short never ends in "from Mom" (and Dad)
one(r"/^([\s\S]*) (?:and|with|but|because|so) /",r"/^([\s\S]*) (?:and|with|but|because|so) (?![A-Z])/")
one("replace(/^the other day, (?=new goal|i think|i have|my )/i,'')","replace(/^the other day, (?=new goal|i think|i have|my |leavenworth in|christmas morning|everything |there's |there is )/i,'').replace(/\\bleavenworth\\b/g,'Leavenworth')")
# a game that began after Christmas has its presents on the second morning: then nobody says "Christmas morning"
txt("toast('🎄 Christmas morning. The fire is going, and it snowed')","toast(ylMD(Date.now())===1225?'🎄 Christmas morning. The fire is going, and it snowed':'🎄 Good morning. The fire is going, and there is something under the tree')")
txt("`merry christmas ${ylMe().toLowerCase()}!! can i come in?","`${ylMD(Date.now())===1225?'merry christmas':'good morning'} ${ylMe().toLowerCase()}!! can i come in?")
txt("'Later':'Merry Christmas'","'Later':ylMD(Date.now())<1227&&ylMD(Date.now())>1223?'Merry Christmas':'Thank you, everybody'")
# on Dec 24 Sol sings under the tall tree: no art walk and no skating of his is promised
one("!(new Date().getMonth()===11&&new Date().getDate()===25)?e:null","!(new Date().getMonth()===11&&/^2[45]$/.test(new Date().getDate()))?e:null")
one("q[1][0]&&q[1][1]&&q[1][0][0]>H()+.3","q[1][0]&&q[1][1]&&q[1][0][0]>H()+.3&&!(q[0][0]==='sol'&&new Date().getMonth()===11&&new Date().getDate()===24)")
one("if(ev&&camS.mode==='walk'){const p=ev.at||(byId[ev.p]","if(ev&&camS.mode==='walk'&&!(new Date(now).getMonth()===11&&/^2[45]$/.test(new Date(now).getDate()))){const p=ev.at||(byId[ev.p]")
# (not everybody comes from Kansas)
txt("'home is a rectangle'","'four corners and not one hill'")
# (on Dec 6 he sweeps the square, in spring the chimneys)
txt("krsweep:'sweeping a chimney'","krsweep:'busy with his broom'")
# ---- 3 American English ----
txt('i practised my growl','i practiced my growl');txt('i practised it on the train','i practiced it on the train',2);txt('i practised saying it','i practiced saying it');txt('I practised my word','I practiced my word')
txt("without a licence","without a license");txt('He gave me a biscuit.','He gave me a cookie.');txt('his only crime is one biscuit','his only crime is one cookie');txt('the last biscuit. asked','the last cookie. asked');txt('the last biscuit. then looks','the last cookie. then looks');txt("or a biscuit'","or a cookie'")
txt('a paper heart in my letterbox','a paper heart in my mailbox');txt('it is a queue now. it goes round the fountain','it is a line now. it goes around the fountain');txt('one time round the fountain first','one time around the fountain first')
txt('they went round the table','they went around the table');txt('The smoke goes round me','The smoke goes around me');txt('until you are round the corner','until you are around the corner');txt('i went round twice','i went around twice')
txt('took a short cut across','took a shortcut across');txt('went through my bins. then he came back and sorted them','went through my trash. then he came back and sorted it');txt('fell asleep in the film','fell asleep in the movie')
txt("the lake is still going round'","the lake is still spinning'");txt('The lake was still going round a while later','The lake was still spinning a while later')
txt('part of the pavement. it','part of the sidewalk. it');txt('with a moustache after','with a mustache after')
# ---- 4 the save: damaged numbers do not become "everything has happened"; the ladder before is the better of both phones ----
one("c:I(d.c,65535),l:I(d.l,99999)","c:+d.c<65536?I(d.c,65535):0,l:I(d.l,99999)")
one("try{drS()}catch(e){drErr(e,'fix')}","try{drFix(S);drS()}catch(e){drErr(e,'fix')}")
one("o:I(q.o,65535)","o:+q.o<65536?I(q.o,65535):0")
one("{m.yd=o.d;m.yt=o.t}","{m.yd=o.d;m.yt=o.t}else if(m.yd===o.d){m.yt=Math.max(m.yt,o.t)}")
one("{m.t=Math.max(p.t,q.t);m.w=p.w|q.w}","{m.t=Math.max(p.t,q.t);m.w=p.w|q.w;if(o.yd>m.yd||o.yd===m.yd&&o.yt>m.yt){m.yd=o.yd;m.yt=o.yt}}")
# ---- 5 what you say to him is always answered, also hand in hand, while his own question is open and in the scenes with the small door ----
one("say(reply,Math.max(3.5,reply.length/13))","try{hqOff();HH.my=V2D.my=1}catch(e){}say(reply,Math.max(3.5,reply.length/13));try{HH.my=V2D.my=0;HH.myT=T+Math.min(7,Math.max(3.5,reply.length/13))}catch(e){}")
one("const t=p21Pick(P21NL[g])","const t=p21Pick(g==='sad'&&(id==='krampus'&&P21NL.kr||P21NL['sad_'+f.k])||P21NL[g])")
one("body.kron .p21ask{display:none}","body.kron .p21ask:not(#p21help){display:none}")
# his own camera button says so (a ride takes its picture without him): see THE ALBUM below
one("emoteB18(v,'sparkle',1.3);return youPhoto()","emoteB18(v,'sparkle',1.3);return youPhoto(1)")
BLOCK=r"""// ==== V22 FIX SAVE ====
(()=>{
// two phones: his ice, his machine, his cups and his longest fish of BOTH copies, also when one side is taken over whole (svOwn)
{const u=svUnion,K=['ice','arc','cup','fb'];svUnion=function(a,b){let k=null;try{const y=a&&b&&a!==b&&a.born===b.born&&a.you;if(y&&b.you){k={};for(const q of K)if(y[q]&&typeof y[q]==='object')k[q]=JSON.parse(JSON.stringify(y[q]))}}catch(e){k=null}
 const r=u.apply(this,arguments);if(k&&Object.keys(k).length&&K.some(q=>k[q]&&JSON.stringify(k[q])!==JSON.stringify(a.you[q])))try{const n=SV.n.union;u.call(this,a,{born:a.born,you:k});SV.n.union=n}catch(e){}return r}}
// THE ALBUM holds thirty. The rides take a picture by themselves (tram, basket, wheel, Needle, ferry): those make room first, never one he took. S.you.au = the ids of the pictures that took themselves
{const pid=x=>typeof x==='string'?x:x&&x.id,au=y=>Array.isArray(y&&y.au)?y.au.filter(x=>typeof x==='string').slice(-30):[],hard=()=>new Set((S.pins||[]).concat((S.paintings||[]).map(p=>p&&p.ph)));
 const thin=(L,A,max)=>{let n=L.length-max;if(n<=0||!A.length)return L;const P=hard();return L.filter(x=>{const i=pid(x);if(n>0&&A.includes(i)&&!P.has(i)){n--;return false}return true})};
 const room=()=>{const y=S.you;if(!y||!Array.isArray(y.album)||y.album.length<30)return true;const A=au(y),L=thin(y.album,A,29);if(L.length<y.album.length){y.album=L;y.au=A.filter(i=>L.some(x=>pid(x)===i));return true}return false};
 let full=0;
 {const f=youPhoto;youPhoto=function(o){const own=o===1/* he pressed the button himself */,ok=room();if(!own&&!ok){full=Date.now();return null}const id=f.apply(this,arguments);if(id&&!own&&S.you){S.you.au=au(S.you).filter(i=>S.you.album.some(x=>pid(x)===i)).concat(id);save()}return id}}
 {const f=toast;toast=function(m){if(full&&Date.now()-full<9e5&&/: in your album$/.test(String(m))){full=0;return f.call(this,'🖼 Your album is full of your own pictures. They stay, this one was only for looking')}return f.apply(this,arguments)}}
 let t=0;V21.tick.push(dt=>{if((t-=dt)>0)return;t=6;try{if(S.you&&S.you.album&&S.you.album.length>29&&au(S.you).length&&room()){savePhotos();save()}}catch(e){}});
 // two phones with more than thirty together: the same rule
 {const u=svUnion;svUnion=function(a,b){let L=null,A=null;try{if(a&&b&&a!==b&&a.born===b.born&&a.you&&b.you){A=[...new Set(au(a.you).concat(au(b.you)))];const h=new Map();for(const x of (a.you.album||[]).concat(b.you.album||[]))if(pid(x)&&!h.has(pid(x)))h.set(pid(x),x);L=[...h.values()].sort((p,q)=>parseInt(String(pid(p)).slice(1),36)-parseInt(String(pid(q)).slice(1),36)||0)}}catch(e){L=null}
  const had=L&&(!Array.isArray(arguments[4]&&arguments[4].you&&arguments[4].you.album)),r=u.apply(this,arguments);try{if(A&&A.length){if(had&&L.length>30)a.you.album=thin(L,A,30).slice(-30);a.you.au=A.filter(i=>a.you.album.some(x=>pid(x)===i))}}catch(e){}return r}}}
// SAD AND SERIOUS THINGS. More words for them than p21 knew, so nobody answers with a joke or "say that again"; and for a while afterwards nobody is silly: no riddles, no stories, no soup
const X=[['grief',/\b(we|i) (just |recently )?lost (the|our|my|a) (baby|child|twins?|kid|mom|dad|mum|grand\w+|husband|wife|friend|son|daughter|brother|sister|dog|cat)\b|\b(my|our) [a-z' ]{2,30}(death|suicide)\b(?! (metal|star|valley|scene|by))|\banniversary of (my|our|her|his|the) .*(death|passing)\b|\bwould have (been|turned) (my|his|her|our|their|\d+)\b.{0,30}(birthday|anniversary|today|this (year|week|month)|$)|\b(he|she|they)('s| is|'re| are)? (dead|dying|passed away|died)\b(?! (tired|serious|right|wrong|asleep|last|laughing|of|to|her|his|their|for)\b)|\b(my|our) (mom|mum|dad|mother|father|brother|sister|son|daughter|wife|husband|partner|friend|best friend|dog|cat|baby|grand\w+|uncle|aunt)('s| is) (dead|gone)\b(?! to)|\b(was|were|be|been|got) put (down|to sleep)\b|\b(my|our) (?!phone|game|computer|laptop|character)[a-z' ]{2,24} (was|got) (killed|murdered|shot)\b|\bstillborn\b|\bhospice\b|\bwidow(er|ed)?\b|\bburied (my|our|him|her)\b|\bmiss(ing)? (my|our) (late )?(mom|mum|dad|mother|father|brother|sister|son|daughter|wife|husband|grand\w+)\b.*\b(died|gone|heaven|passed)\b/],
 ['hard',/\b(left|leaving|dumped|divorcing|cheated on|abandoned) me(?= *($|[.,!?]| (for|today|yesterday|last|this|after|because|and|tonight|again|now|when)\b))|\bdivorced\b|\b(in|to|out of) (jail|prison)\b|\b(in|had|was in) (a |an )?(bad |terrible |car )*(accident|crash)\b|\b(house|home|apartment) (burned|burnt) down\b|\bhomeless\b|\bbiopsy\b|\btumou?rs?\b|\bchemo\b|\bsurgery\b|\bhad a (stroke|heart attack|seizure)\b|\brelapsed?\b|\bbankrupt\b|\blost (everything|the house|our (house|home)|my (house|home|savings|business|sobriety))\b|\b(being|getting|got|gets|was|am|i'm|is) bullied\b|\bdementia\b|\balzheimer'?s?\b|\bterminal(ly ill| cancer| illness)\b|\b(is|it's|i'm) terminal\b|\bdeport/],
 ['self',/\b(nobody|no ?one) (loves|wants|needs|likes) me\b|\bi'm (so )?(hopeless(?! at)|broken|a disappointment|disgusting|unlovable|nothing)\b|\bhate (who i am|my life|myself)\b|\bi don't matter\b|\blet every(one|body) down\b/],
 ['lonely',/\b(nobody|no ?one) to (talk to|call|eat with|be with)\b|\b(alone|by myself) (on|for|at|this|over|again)? ?(the )?(christmas|thanksgiving|new year'?s?|my birthday|holidays?|tonight)\b|\b(christmas|thanksgiving|new year'?s?|my birthday|the holidays?|tonight) (all )?(alone|by myself)\b|\b(have|got) no (family|friends|one)\b|\bnobody (came|called|remembered)\b/],
 ['rough',/\bhopeless\b(?! at)|\bpointless\b|\bwhat('s| is) the point( of (it all|anything|any of this)| anymore)?[?.! ]*$|\b(can't|don't) see a way (out|forward)\b|\bgiving up on (everything|myself|life)\b|\bdepression\b|\b(can't|cannot) stop crying\b|\bkeep crying\b|\bheart ?broken\b|\bin a (really |very |pretty )?(bad|dark) place\b|\bi can't (anymore|any more)\b|\bptsd\b|\btrauma/]],
 FUN=/\b(lol|lmao|rofl|haha\w*|jk|just kidding)\b|😂|🤣|\bmy (phone|laptop|battery|computer|car|game)\b|\bby accident\b|\b(in|the|a|this|that|my) (video ?)?(game|movie|film|show|book|episode|song|level)\b/,SERIOUS=/^(grief|hard|self|rough|lonely|scared|sick|dis)$/;
const HEAVY=["oh, {n}. come here. i'm not going anywhere","that sounds really heavy, {n}. i'm right here","you don't have to be okay right now. i'll float right here","i'm so glad you told me. is there somebody you trust you could tell, too?","thank you for telling me. we can just sit, for as long as you like"];
{const f=p21Feel;p21Feel=function(raw){if(/\b(crying|dying|dead) (laughing|with laughter|from laughing)\b/i.test(String(raw)))return null;const r=f.apply(this,arguments);try{if(r&&r.b&&r.b.care&&!/^(come|tired|angry|missing)$/.test(r.k))return r;const m=p21Norm(raw);if(FUN.test(m))return r;for(const [k,re] of X)if(re.test(m)){const q=P21F.find(q=>q[0]===k);if(q)return{k,t:p21Pick(k==='rough'?HEAVY:q[2]),b:q[3]}}}catch(e){p21E(e,'feel3')}return r}}
// the neighbours: loss and hard news get their own words (never "days like that do end"), and Krampus his
Object.assign(P21NL,{sad_grief:["oh, {n}. i'm so sorry. i'd like to hear about them, whenever you want to","i'm so sorry, {n}. you don't have to say anything else","i'm so sorry. have you got somebody with you today?","that's a big one, {n}. i'm sorry. the whole street is here if you need it"],
 sad_hard:["oh, {n}. i'm sorry. that's a lot for one person","i'm sorry. you don't have to be brave about it here","thank you for telling me, {n}. is somebody helping you with it?","i'm sorry, {n}. does Mocha know? he'd want to"],
 kr:["oh. i am sorry, {n}. i have closed the book","i do not write this down. this belongs to you. i am sorry","sit here, {n}. i will stand next to you and say nothing. i am good at that","that is heavy. i carry heavy things. give me one end of it","i am sorry, {n}. does Mocha know? he would want to"]});
let care=0,n=0;const on=()=>Date.now()-care<15e4;
{const f=p21Care;p21Care=function(k,w){if(SERIOUS.test(w||'')){care=Date.now();n=0;try{hqOff()}catch(e){}}return f.apply(this,arguments)}}
// hand in hand he is quiet then: now and then one small sentence, nothing else
const SOFT=["i'm right here","we don't have to talk. we can just walk","your hand is safe with me","slow is fine. we have the whole street"];
{const f=hhChat;hhChat=function(dt){if(!on())return f.apply(this,arguments);if((HH.talk-=dt)>0||bubbleT>0||PU.on)return;HH.talk=24+Math.random()*12;if(n<SOFT.length)hhTell(SOFT[n++],4)}}
{const f=hqAsk;hqAsk=function(){return on()?0:f.apply(this,arguments)}}
{const f=f1Tell;f1Tell=function(){return on()?'':f.apply(this,arguments)}}
{const f=v2Threads;v2Threads=function(){return on()?[]:f.apply(this,arguments)}}
{const f=say;say=function(t,d,k){if(k&&on())return;return f.apply(this,arguments)}}
// and his face goes with it: no grin while he says he is sorry (a proud or giddy mood has laughing eyes)
let SF=null;const low=()=>Date.now()-care<14e3&&!G.sleep;
{const f=b29Frame;b29Frame=function(){const P=G.moodP;if(!low()||!P)return f.apply(this,arguments);if(!SF)SF=Object.assign({},MOODS.content,{eyes:'big',mouth:'flat',blush:.5});G.moodP=SF;try{return f.apply(this,arguments)}finally{if(G.moodP===SF)G.moodP=P}}}
{const f=moPost;moPost=function(){if(low()&&moV.cl===2)moV.cl=0;return f.apply(this,arguments)}}
// and no note and no spark over his head
{const G_=/^(note|sparkle|star|bulb|!|\?|puff)$/,f=emoteB18;emoteB18=function(o,id){if(o===mocha&&low()&&G_.test(String(EMO_AL[id]||id)))return null;return f.apply(this,arguments)};
 const g=p21Care;p21Care=function(k,w){const r=g.apply(this,arguments);try{const m=EMOM.get(mocha);if(low()&&m&&m.visible&&G_.test(m.userData.id))m.userData.t=99}catch(e){}return r}}
{const f=npcTyped;npcTyped=async function(id,text){const r=await f.apply(this,arguments);try{if(id==='krampus'&&r&&r.src==='p21'){KR.pass=Math.max(KR.pass||0,Date.now()+15e4);KL.mo=KR.pass}}catch(e){}return r}}
// if he was just setting off, he goes slowly and waits for you, the way he does when you tap him on the road (hand's own way: his plan is not touched)
{const f=hhSay;hhSay=function(L,d){if(on()&&L===HHL.wait)L=L.slice(1);return f.call(this,L,d)}}
{let t=0;V21.tick.push(dt=>{if((t-=dt)>0)return;t=.4;try{if(Date.now()-care<2e4&&G.mode==='travel'&&!HH.on&&HH.tg<=0&&hhCan()&&hhD()<12){HH.tg=20;HH.wait=0}}catch(e){}})}
// THE LAST MINUTES OF THE YEAR belong to the sky: from 23:52 to 0:05 no card asks for anything. Krampus's coal goes back into the pocket and rings again afterwards
const fest=()=>{const d=new Date(),h=d.getHours()+d.getMinutes()/60;return d.getMonth()===11&&d.getDate()===31&&h>=23.86||d.getMonth()===0&&d.getDate()===1&&h<.09};
let ft=0;V21.tick.push(dt=>{if((ft-=dt)>0)return;ft=1;try{if(!fest())return;GLQ.card=performance.now();if(KL.ask&&V21P.ask===KL.ask){krlUnask();KR.mark('od',0);KR.mark('oc',Math.max(0,(KR.S().oc|0)-1))}}catch(e){}});
try{window.__mocha.fxs={care:v=>{if(v!=null)care=v;return on()}}}catch(e){}
})();
// ==== V22 FIX SAVE END ====
BOOT.done();"""
c=s.count('\nBOOT.done();');assert c==1,c
s=s.replace('\nBOOT.done();','\n'+BLOCK)
open(sys.argv[2],'w',encoding='utf8').write(s);print('save ok')
