// ---- LIFE 6: MOCHA AND HIM, letters, notes, news, the line on the Today card. Mocha decides alone: these are weighted candidates like TAMACT, two a day at most ----
// when = the verbs of his day at which it can happen (pure: the clock and his plan decide, so the hours you were away count too)
const KRWHEN={krboo:['krlurk','krlist'],krlist:['krlist'],krcoal:['krcoal'],krsoup:['krsplit','krmend','krsit'],krice:['krice'],krhorn:['krlurk'],krrun:['krrun'],krsmoke:['krsmoke'],krtrain:['krwait']};
function krOk(fx){return t=>{try{const K=S.kr;if(!K||!(fx==='krboo'?K.wt&&t>=K.wt:K.met&&t>=K.met))return false;const d=dkey(t),rk=K.rk;if(rk[fx]===d||Object.values(rk).filter(x=>x===d).length>=2)return false;// two things with him a day at most
  const b=blockAt(tPlan('krampus',t),hourAt(t));if(!b||!KRWHEN[fx].includes(b[5]))return false;const md=d%1e4;if(fx==='krhorn'&&!(md>=1207||md<=106)||fx==='krtrain'&&md!==106)return false;
  const p=TSP[b[3]],a=KRACT.find(x=>x.fx===fx);if(p&&a&&/^(krcoal|krsmoke)$/.test(fx))a.at=[p[0]+(fx==='krcoal'?1.7:-1.7),p[1]+1.2];return true}catch(e){return false}}}
const KRACT=[
 {p:'square',at:[-35.3,31.4],doing:'sneaking up on Krampus to say boo',tags:['people','cozy'],need:{fun:20,social:10},fx:'krboo',hw:4.2},
 {p:'square',at:[-36.2,28.8],doing:'holding the big book for Krampus',tags:['people','reading'],need:{curious:20,social:10},fx:'krlist',hw:3.4},
 {p:'square',at:[-36,30],doing:'carrying coal with Krampus',tags:['people','helping'],need:{social:20,fun:15},fx:'krcoal',hw:3.8},
 {p:'station',at:[138.3,27.4],doing:'having soup at the red caboose',tags:['people','cozy'],need:{social:20,snack:15},fx:'krsoup',hw:3},
 {p:'promenade',at:[-55.6,13.8],doing:"choosing a color at Krampus's ice cart",tags:['people','ocean'],need:{fun:20,snack:5},fx:'krice',hw:4},
 {p:'square',at:[-36,31.8],doing:'hanging a wreath on Krampus',tags:['people','cozy'],need:{fun:15,social:10},fx:'krhorn',hw:3},
 {p:'square',at:[-34.7,33],doing:'running away from Krampus with everybody',tags:['people'],need:{fun:40,social:25},fx:'krrun',hw:9},
 {p:'square',at:[-36,31],doing:'walking with the smoke pan',tags:['people','cozy'],need:{social:20,curious:10},fx:'krsmoke',hw:5},
 {p:'station',s:'platform',doing:'saying goodbye to Krampus, just in case',tags:['trains','people'],need:{social:20},fx:'krtrain',hw:12}];
KRACT.forEach(a=>{a.ok=krOk(a.fx);ACTS.push(a);I5.acts.push(a);LOFX[a.fx]=krLofx});
function krLofx(act,t,live){i5Base(act,t,act.p,act.p+'.'+act.fx);S.kr.rk[act.fx]=dkey(t);if(act.fx==='krlist')S.kr.nl=(S.kr.nl|0)+1;if(act.fx==='krtrain')krlFN(4,t);const first=krMeetMo(t);try{bondAdd('krampus',2,'visit',t)}catch(e){}
 addEntry('Town',p21Pick(KRACTL[act.fx]),act.p==='station'?'Rain City Station':act.p==='promenade'?'Waterfront Promenade':'Lantern Square',t+1,/^kr(run|train)$/.test(act.fx));if(live&&act.fx==='krboo'&&!KR.on&&!TK.open)KR.say('...oh. that was good',3);return{fx:act.fx,first}}
// the first time Mocha is within 10 m of him (or his first activity with him): field note 1, once ever
function krMeetMo(t){const K=S.kr;if(K.mm)return false;K.mm=t;K.fn|=1;addEntry('Note',KRFN[0][0],'Lantern Square',t,true);return true}
// his field notes about Krampus, each once ever: 1 the first time they meet, 2 the tracks (snow or rain, two days later), 3 the book (after he held it four times), 4 April, 5 the train
function krlFN(i,t,place){const K=S.kr;if((K.fn|0)&(1<<i))return false;K.fn=(K.fn|0)|(1<<i);addEntry('Note',KRFN[i][0],place||(i===4?'Rain City Station':'Lantern Square'),t,true);KR.save();return true}
function krlNotes(now){const K=KR.S(),p=KR.pos(),h=hourAt(now);if(G.mode==='trip'||G.sleep)return;if(!K.mm){if(p&&!p.hide&&!p.in&&K.wt&&now>=K.wt&&Math.hypot(G.x-p.x,G.z-p.z)<10)krMeetMo(now);return}
 if(h>=7&&h<12&&now-K.mm>2*864e5&&/snow|rain|drizzle/.test(WEATHER.kind)&&krlFN(1,now))return;if((K.nl|0)>=4&&krlFN(2,now))return;if(new Date(now).getMonth()===3&&h>=9&&now-K.mm>864e5)krlFN(3,now)}
// bubbles between the two: only when both are near each other, seen, and nobody else is talking. They share the 75 seconds of KR.pass
function krlChat(now){const p=KR.pos();if(!p||p.hide||p.walk||now<KR.pass||now<(KL.mo||0)||KR.busy()||G.sleep||G.mode==='trip'||bubbleT>0||kBub&&kBub.t>0||TOWN.chat||!!p.in!==!!IN.on||document.hidden)return;const d=Math.hypot(G.x-p.x,G.z-p.z);if(d>6||d<.5||!krSeen())return;
 KR.pass=now+75e3;KL.mo=now+15e4;if(Math.random()<.62){const s=lzBag('krmo',KRX.toMo);KR.say(s,3);if(/^BOO/.test(s))KR.pose('boo',2.2);setTimeout(()=>{try{if(!KR.busy()&&!G.sleep&&!(bubbleT>0)&&Math.hypot(G.x-KR.pos().x,G.z-KR.pos().z)<9)say(/^BOO/.test(s)?'boo!':lzBag('mokr',KRMO),3.4)}catch(e){}},Math.max(3200,s.length*78))}else say(lzBag('mokr',KRMO),3.6)}
// the year: [bit, month and day, hour, how many days late it may still come, kind, which]
const KRLCAL=[[0,601,9,6,'news','ice'],[1,401,9,5,'news','moult'],[2,1205,8,.5,'news','run'],[3,1206,8,2,'news','ran'],[4,1225,8,2,'news','eve'],[5,1226,8,3,'news','smoke'],[6,107,8,3,'news','miss'],[7,1101,9,2,'news','prize'],[8,621,8,.7,'news','bday'],
 [9,1201,9,4,'mail','dec1'],[10,107,9,4,'mail','jan7'],[11,410,9,6,'mail','apr'],[12,621,7,.8,'mail','june'],[13,712,9,6,'mail','july'],[14,1031,8,.5,'mail','oct31'],[15,1225,7.5,2,'mail','eve'],
 [16,1224,14,.4,'note','eve'],[17,112,8,10,'note','path'],[18,108,8,4,'note','jan7'],[19,414,8,8,'note','apr'],[20,715,9,8,'note','july'],[21,1102,9,5,'note','oct'],[22,1225,7.5,2,'page','xmas']];
function krlMail(k,t){const q=KRMAIL[k],Y=new Date(t).getFullYear(),id='kr-'+k+'-'+Y;if(!q)return false;S.mail=Array.isArray(S.mail)?S.mail:[];if(S.mail.some(l=>l&&l.id===id))return false;S.mail.unshift({id,h:'krampus',k:id,t,from:'Krampus',text:q[0],gift:q[2]||'',reply:q[1],seen:0});S.mail.length=Math.min(S.mail.length,40);try{calDot()}catch(e){}return true}
function krlNote(k,t){const K=KR.S();if((K.nd|0)===KL.today())return false;KR.mark('nd',KL.today());b36Note(t,KRNOTE[k]);return true}
function krlYear(now){const K=KR.S(),Y=new Date(now).getFullYear();if((K.cy|0)!==Y){KR.mark('cy',Y);KR.mark('cb',0)}const born=+S.born||0;
 for(const [b,md,h,win,kind,k] of KRLCAL){if((KR.S().cb|0)&(1<<b))continue;const t=+new Date(Y,Math.floor(md/100)-1,md%100,Math.floor(h),h%1*60);if(now<t||now>t+win*864e5||t<born||t<K.w0-6*36e5)continue;
  if(kind==='note'){if(!K.met||now-K.met<18e5||!krlNote(k,Math.max(t,K.met+6e5)))continue}else if(kind==='mail'){if(!K.mm&&!K.met)continue;krlMail(k,t)}else if(kind==='page'){if(!K.mm&&!K.met||G.mode==='trip')continue;addEntry('Christmas',KRXMAS,"Mocha's House",t,true)}else newsPush('visitor',KRNEWS[k],k==='ice'?'waterfront':/miss|first/.test(k)?'station':'square',t,['krampus'],true);
  KR.mark('cb',(KR.S().cb|0)|(1<<b));return}
 // the day after you two met, and the day after the first ride
 const day=(t,n)=>{const d=new Date(t);d.setDate(d.getDate()+n);d.setHours(8,0,0,0);return+d};
 if(K.met&&!KL.bit(512)){const t=day(Math.max(K.met,K.mm||0),1);if(now>=t&&now<t+20*864e5){KL.set(512);krlMail('hello',t)}}
 if(K.met&&!KL.bit(1024)&&now>=day(K.met,1)&&(K.nd|0)!==KL.today()&&KL.md(now)!==1225){KL.set(1024);if(now<K.met+20*864e5)krlNote('met',Math.max(day(K.met,1),now-6*36e5));return}
 if(K.rd&&!K.rdd)KR.mark('rdd',KL.today());else if(K.rd&&!KL.bit(2048)&&(K.rdd|0)<KL.today()&&hourAt(now)>=9&&krlNote('ride',now))KL.set(2048);
 // the smoke over the cabin, in his own words, the morning after
 if(K.brn&&(K.brn|0)<KL.today()&&hourAt(now)>=7){KR.mark('brn',0);if(G.mode!=='trip')addEntry('Town',krFill(KRMORE.smoke),'Maple Row',now)}}
// ---- the line on the Today card ----
const krlN=t=>{const md=KL.md(t);return md>=1225?md-1225:md<=105?new Date(t).getDate()+6:-1};// which of the twelve smoky doors is tonight's (-1 = none)
const krlDoor=i=>i===0?"Mocha's gate":i===11?'your cabin':KRN12T[i][4];
function krlToday(now){const K=KR.S(),md=KL.md(now),h=hourAt(now);if(!K.met)return krWaits(now)?['met','Somebody with horns is standing outside your cabin. He has a very big book.','go and look',1]:null;
 if(md===1224&&h>=7&&h<21)return h>=15.5&&typeof KR.lastRound==='function'&&(K.ev.eve|0)!==new Date(now).getFullYear()?['eve','Krampus has three lumps of coal left, and three cold steps to go. He is at the big tree until nine.','go and keep him company',1]:['eve','Krampus is at the big tree until nine tonight. He says he is not looking at it.','go and find him',1];
 if(md===1225&&h>=5.9&&h<11.8)return['morn',"Two very long horns are sticking out behind Mocha's mailbox.",'go and look',1];
 if(md===1205&&h>=7&&h<21)return['run','Krampus night! Bells at half past six, by the fountain. Bring a pot and a spoon.','go and see him',1];
 if(md===106&&h>=8&&h<18.6)return['train','Krampus has a ticket for the evening train. He says this year he is really going.','go and see him off',1];
 if(md===621)return['bday','It is Krampus\'s birthday. He would like it to be known that he does not want a cake.','go and say nothing about it',1];
 const i=krlN(now);if(i>=0&&h>=9&&h<19.6)return['smoke',`Tonight at half past five Krampus walks the smoke past ${krlDoor(i)}. It smells like fir and oranges.`,h>=17.5?'go and wave it in':'go and see him',.8];
 if(h>=9&&h<20&&(K.rk.krpage|0)!==KL.today()&&krAt('krsq'))return['page','Krampus is on Lantern Square with his big book. There is a new line on your page.','go and hear it',.35];return null}
{const c0=f6Cands;f6Cands=function(now){const C=c0.apply(this,arguments);try{const q=krlToday(now);if(q)C.push({k:'kr:'+q[0],sp:.62+.36*q[3],so:q[3],e:'🔔',x:q[1],b:q[2],go:()=>{try{if(camS.mode!=='walk')setCamMode('walk')}catch(e){}KR.goTo()},to:{kr:q[0]}})}catch(e){krE(e,'today')}return C}}
// Tamarack's old letters that nobody answered: Mocha writes to him, not to Mom and Dad
function krlTamRe(met){return met?"Dear Tamarack, I ate the gingerbread heart slowly. It took me all the way to the end of the street. I will keep the steps swept. I float, so I only have to wave at the snow. See you when the larches are gold. Love, Mocha":"Dear Tamarack, I am sorry I missed you! Next December I will look behind every lamppost. Love, Mocha"}
function krlTam(){for(const l of (Array.isArray(S.mail)?S.mail:[]))if(l&&l.from==='Tamarack'&&!l.reply)l.reply=krlTamRe(!!(S.tam&&S.tam.met))}
function krlSlow(){const now=Date.now();krlTam();krlNotes(now);krlYear(now)}
await BOOT.r();
