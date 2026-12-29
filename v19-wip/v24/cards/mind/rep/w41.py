from pl import P
p=P();r=p.r
# ---- 1. two boats
r("""M.big_=()=>{""","""/* two boats: which one is 'the boat' */const boats=()=>{const n=tr(()=>window.GRW.step()|0,0);return n?'"The boat", when he or you say it, is the one the two of you build on Corner Green. The little motor boat at the dock is another one, it only goes to the island.':'There is a little motor boat at the dock that goes to the island. The two of you have no boat of your own yet; but something sticks out of the snow on Corner Green, it is a drawer, it is yours, and you would like to show it to him.'};
M.big_=()=>{""")
r(""" if(say_&&ask(/\\b(coins?|""",""" if(say_&&ask(/\\b(boats?|ship|drawer|island)\\b/i))L.push('BOATS: '+boats());
 if(say_&&ask(/\\b(coins?|""")
# ---- his likes change from day to day, and what he has talked about enough he leaves alone
r("""You like spoons, doors, soup, being early, the sound of a paper bag. You do not like balloons, being hurried, or the word "epic".""","""You like many small things; today above all ${likes()}. You do not like balloons, being hurried, or the word "epic".""")
r("""// ---------- 4. who he is""","""// ---------- 4. who he is
const LIKE=['being early','the sound of a paper bag','lids','string','timetables','stairs that nobody uses','other people\\'s shopping lists','the word "nearly"','empty chairs','old maps','bells that ring once','the smell of wet wool','counting','the back sides of things','elevators','radio voices between two stations','the last piece of a puzzle','corners','rubber bands','windows with one light in them','cardboard boxes','pencils that are nearly gone','footprints that stop','soup','doors','spoons'],likes=()=>{const d=day();return[0,1,2,3].map(i=>LIKE[(d*7+i*11)%LIKE.length]).filter((x,i,a)=>a.indexOf(x)===i).join(', ')},
 /* what he has said often enough by now */UW=/\\b(soup|spoons?|doors?|drawer|lamps?|hat|mailbox|fence|sheet|roof|ferry|foghorn|armchair|clams|porch|shoes?)\\b/gi,used_=()=>{const n={};for(const q of (S.chatLog||[]).filter(q=>q.who==='me').slice(-9).map(q=>q.text).concat(M.th.filter(q=>q[0]).map(q=>q[1])))for(const w of new Set((String(q).toLowerCase().match(UW)||[]).map(w=>w.replace(/s$/,''))))n[w]=(n[w]||0)+1;return Object.keys(n).filter(w=>n[w]>1).slice(0,6)};""")
r("""${M.nq?'NO QUESTION IN THIS ONE. Not a small one either.\\n':''}""","""${(u=>u.length&&!u.some(w=>new RegExp('\\\\b'+w,'i').test(t))?'You have spoken enough of these lately, leave them out: '+u.join(', ')+'.\\n':'')(used_())}${M.nq?'NO QUESTION IN THIS ONE. Not a small one either.\\n':''}""")
# ---- 5. a place of his own choice, 7. politics
r("""there is no "come" without a place. By yourself only now and then,""","""there is no "come" without a place. When HE wants to go and names no place, you name one yourself, out loud, and put its id here ("stay" is no place). By yourself only now and then,""")
r("""What is new out there you don't know.""","""What is new out there you don't know. About politicians and quarrels of the big world you have no opinion and make no joke: the radio says this and that.""")
# ---- 8. nothing is nothing
r("""If the talk was nothing (hello and goodbye), "ask" is null: then nothing is due, and that is fine.""","""If the talk was nothing (hello and goodbye, a bit of fooling), everything is null, "ask" and "thing" too: then nothing is due, and that is fine. A thing only when the line needs it.""")
r("""It is over, he has walked on. Tomorrow,""","""It is over, he has walked on. ${M.pr?'YOU HAVE SAID TO HIM: "'+M.pr+'" That was a promise. So this is what you bring or have done tomorrow, nothing else. ':''}Tomorrow,""")
# ---- 9. the pocket names only what is there
r("""bring up something from BEFORE THAT, WHAT YOU KNOW or OPEN BETWEEN YOU, exactly as it was""","""bring up something from BEFORE THAT or WHAT YOU KNOW, exactly as it was""")
r(""""sky":["3 about today's weather or light"]""",""""sky":["2 about today's weather or light"]""")
# ---- 3. 'i will draw it' is a promise, also when the model forgot to write it down
r("""hasDue=()=>{const d=day();return st().L""","""hasDue=()=>{const d=day();return !M.pr&&st().L""")
r("""note('later',r.ask,r.thing||'');tr(save)}catch(e){fail('later',e)}M.lp=0};M.later=later;""","""note('later',r.ask,r.thing||'');M.pr='';tr(save)}catch(e){fail('later',e);prom_()}M.lp=0};M.later=later;
/* his mind has no time for it: then he brings it all the same, with a sentence of his own */const prom_=()=>{const l=M.pr;if(!l)return;M.pr='';const m=l.match(/\\b(spoon|glove|drawing|jar|bun|stone|key|button|feather|letter|cup|candle)\\b/),k=m?m[1]:/\\bdraw/.test(l)?'drawing':/\\bwrit/.test(l)?'letter':'';if(!k)return;const q=M.th.filter(q=>!q[0]).slice(-1)[0];mem('i will bring him the '+k+(q?', because he said: '+q[1]:''),3,'p',{due:1,ask:'here. i said i would.',you:['You did','For me?'],thing:k});tr(save)};""")
r(""" if(!r.lost)keep_(r);
""",""" if(!r.lost){keep_(r);const w=l.match(/[^.!?]*\\bi('ll| will|'m going to) (bring|draw|make|write|paint|find|get|fetch|carry) (?!it back|along)[^.!?]*/);if(w&&!(Array.isArray(r.keep)?r.keep:[]).some(k=>k&&k.k==='promise'&&k.x))M.pr=w[0].trim()}
""")
# ---- 4. a birthday is today. What he brings for it he has with him: he turns round once, and there it is
r("""{"k":"told" or "promise" or "ask" or "joke","x":"what to keep, short, he = ${me()}, i = Mocha","w":1 to 5,"in":days until it should come up, or null,""","""{"k":"told" or "promise" or "ask" or "joke","x":"what to keep, short, he = ${me()}, i = Mocha","w":1 to 5,"in":days until it should come up, or null (a promise with 0 and a thing = you have it with you, behind your back, and give it to him right now: only for something that is only today, like his birthday),""")
r("""keep_=r=>{for(const k of (Array.isArray(r.keep)?r.keep:[]).slice(0,2))if(k&&k.x){const K=""","""keep_=r=>{for(const k of (Array.isArray(r.keep)?r.keep:[]).slice(0,2))if(k&&k.x){if(k.k==='promise'&&k.in!==null&&k.in!==''&&+k.in===0&&thing_(k.thing)){M.now={k:thing_(k.thing),l:line(k.ask||'here.',110),x:k.x};continue}const K=""")
r(""" if(M.hold&&!r.lost){const q=""",""" if(M.now&&!r.lost){const n=M.now;M.now=null;r.then=null;const q=()=>setTimeout(()=>{if(id===M.ab||M.tk)now_(n)},700);if(SP.on)SP.cb=q;else q()}
 if(M.hold&&!r.lost){const q=""")
r("""const COME=/""","""/* he has it with him: he turns his back for a second, and then it is in his hands. The lens near, his sentence, and it is his friend's */const now_=n=>{if(M.tk!==1&&M.tk!==2)return;U.e.classList.add('mnNo','mnBz');act('shy','turn',4);setTimeout(()=>{A.b='';show_(n.k,40,n.l,n.x)},1150);setTimeout(()=>{act('soft','still',7);speak(n.l,{hold:2.4});const f=()=>{if(M.hold)setTimeout(()=>{act('shy','lean',6);give_();M.th.push([1,n.l])},500);setTimeout(()=>{if(U)U.e.classList.remove('mnNo','mnBz');if(M.tk===1)fitCam()},1700)};if(M.tk===1)zoom_(3.6,null,null,f);else setTimeout(f,3600)},1900)};M.now_=now_;
const COME=/""")
r("""const facts=M.facts=o=>{""","""/* his birthday: he says it once, and it is known from then on, also next year */const BM='january february march april may june july august september october november december'.split(' '),bday=t=>{if(!/\\bbirthday\\b/i.test(t)||!/\\b(my|i)\\b/i.test(t)||/\\b(was|his|her|mom|dad|brother|sister|wife|girlfriend)\\b/i.test(t))return;const d=new Date();if(/\\btomorrow\\b/i.test(t))d.setDate(d.getDate()+1);else if(!/\\b(it'?s|today|is my)\\b/i.test(t)||/\\b(on|in|next) \\w/i.test(t)){const m=t.toLowerCase().match(/(january|february|march|april|may|june|july|august|september|october|november|december)\\w* (\\d{1,2})/)||null;if(!m)return;d.setMonth(BM.indexOf(m[1]),+m[2])}st().bd=[d.getMonth(),d.getDate()]},bdIn=()=>{const b=st().bd;if(!Array.isArray(b))return 99;const n=new Date();n.setHours(12,0,0,0);const q=new Date(n.getFullYear(),b[0],b[1],12);if(q-n<-432e5)q.setFullYear(q.getFullYear()+1);return Math.round((q-n)/864e5)};
const facts=M.facts=o=>{""")
r(""" if(o.apart)L.push(`WHERE YOU ARE""",""" {const b=bdIn();if(b<8)L.push(b?`HIS BIRTHDAY IS IN ${b} DAY${b>1?'S':''}.`:`TODAY IS ${me().toUpperCase()}'S BIRTHDAY. That is the biggest thing today. You treat it that way, dead serious.`)}
 if(o.apart)L.push(`WHERE YOU ARE""")
r("""const prompt=M.prompt=(t,o)=>{const hp=M.hapNow();o=o||{};""","""const prompt=M.prompt=(t,o)=>{const hp=M.hapNow();o=o||{};bday(String(t));""")
p.w()
