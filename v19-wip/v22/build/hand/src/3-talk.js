// ==== V22 HAND 3 ==== TALK TO ME, NOT AT ME. One hello per meeting, no story that stops in the middle of a word, half as many thoughts while you stand beside him, and one of three things he says then is a question
const HT={hi:0,near:-1e9,apart:1e9,c:0,fix:null,t0:Date.now(),cut:0,qs:0,dr:0};
const HTHI=/^(oh! hi\b|hi!! |hi hi! |there you are |hi!! you came|[^!]{1,20}! i was just thinking about you)/;
// a line that was cut off somewhere (his notes are kept 90 letters long): the page in his diary knows how it went on, so he tells whole sentences from there; else as far as the last whole sentence, or the last comma; '' when nothing whole is left of it
function htMend(raw){let s=String(raw||'').replace(/\s*✨\s*$/,'').trim();const cut=s.length>=86&&!/[.!?]["”)]?$/.test(s)||/…$/.test(s)&&s.length>60;if(!cut)return s;s=s.replace(/…$/,'').trim();const key=s.slice(3,44).toLowerCase(),mx=94;
  try{for(const e of (S.diary||[]).slice(0,260)){const x=String(e&&e.text||''),i=x.toLowerCase().indexOf(key);if(i<0||i>9)continue;const M=x.slice(Math.max(0,i-3)).match(/[^.!?]+[.!?]+["”')]*/g)||[];let o='';for(const m of M){if((o+m).length>mx)break;o+=m}o=o.trim();if(o.length>=16)return s[0]===s[0].toLowerCase()&&!/^I\b/.test(o)?o[0].toLowerCase()+o.slice(1):o;break}}catch(e){}
  const ok=x=>x.length>=16&&!((x.match(/"/g)||[]).length%2)&&(x.match(/\(/g)||[]).length<=(x.match(/\)/g)||[]).length,m=s.match(/^[\s\S]*[.!?](?=\s)/);if(m&&ok(m[0].trim()))return m[0].trim();
  for(const c of [/^([\s\S]*)[;:] /,/^([\s\S]*), /,/^([\s\S]*) (?:and|with|but|because|so) /]){const q=s.match(c);if(q&&q[1].length>=30&&ok(q[1]))return q[1].trim()+'.'}return''}
const HTLOST=['i had a story about today. the end fell off. it\'ll come back','i was going to tell you something. it was round. hm','there was a story here. i\'ll find it'];
{const f=f1Story;f1Story=function(q,now){const x=String(q&&q.x||''),big=/✨\s*$/.test(x),m=htMend(x);if(!m)return pick(HTLOST);const r=f(Object.assign({},q,{x:m}),now).replace(/^the other day, (?=new goal|i think|i have|my )/i,'');return r+(big&&!/✨\s*$/.test(r)?' ✨':'')}}
function htWhole(t){const s=String(t||''),q=HT.fix&&HT.fix.find(y=>y&&y.x===t);if(q)return f1Story(q,Date.now());if(s.length<86||HT.f1)return s;const big=/✨\s*$/.test(s),b=s.replace(/\s*✨\s*$/,'').trim();if(/[.!?]["”)]?$/.test(b)||/more things!$/.test(b)||!big)return s;const m=htMend(s);return m?m+' ✨':''}
// a scene with its own words (the measuring, the puddle, Krampus, a visit in the cabin, an open talk): nothing of it is held back
function htScene(){if(PU.on||V2D.on||TK.open)return true;try{if(KR.on)return true}catch(e){}const a=G.act;return !!(a&&/^(measure|visitYou|visitNote|xmdoor|hang)$/.test(a.fx||'')&&G.mode==='activity')}
{const f=say;say=function(t,d,k){try{if(t){const s=String(t);if(HH.my||htScene())return f.apply(this,arguments);
  if(HH.inv||HH.bye||HQ.on||T<(HH.myT||0)&&bubbleT>0&&hhD()<14)return;
  if((HH.on||HH.uw>0)&&(k||/^oop!/.test(s)||HTHI.test(s)&&!/thinking about you/.test(s)))return;
  if(HG.ph&&k)return;
  const by=camS.mode==='walk'&&mocha.visible&&G.mode!=='trip',d2=by?hhD():99;
  if(by&&!k&&d2<14&&HTHI.test(s)){if(HT.hi&&!TK.open){HT.dr++;if(d2<6&&Math.random()<.5)hqAsk(0);return}HT.hi=1}
  if(k&&by&&!G.sleep&&d2<6&&!TK.open&&!/^(98 steps|\*yawn)/.test(s)){const c=HT.c=(HT.c+1)%6;/* think, nothing, question, nothing, think, nothing */if(c===3&&hqAsk(0)){HT.qs++;return}if(c%2===0){HT.dr++;return}}
  if(!k&&s.length>=88){const w=htWhole(t);if(w!==s){HT.cut++;if(!w)return;return f.call(this,w,Math.max(d||0,clamp(2.8+w.length*.045,3.5,8)),k)}}}}catch(e){hhErr(e,'say')}return f.apply(this,arguments)}}
// his saved stories told in person: whole sentences only, and never while you walk hand in hand (they wait)
{const f=v2Threads;v2Threads=function(at,near){if(HH.on||HQ.on||HG.ph)return[];HT.fix=S&&Array.isArray(S.toTell)?S.toTell.slice():null;try{return f.apply(this,arguments)}finally{HT.fix=null}}}
{const f=f1Tell;f1Tell=function(){return HH.on||HQ.on||HG.ph?'':f.apply(this,arguments)}}
// meeting and parting: ten minutes apart, then a hello counts again
function htTick(dt){hhKr();const n=Date.now(),by=camS.mode==='walk'&&mocha.visible&&G.mode!=='trip'&&hhD()<12&&hhIn(G.x,G.z)===hhMe();if(by){if(n-HT.near>6e5)HT.hi=0;HT.near=n}
  // at his side and he only stands there: now and then he asks something by himself
  if(by&&!HH.on&&!HH.inv&&!HG.ph&&hhD()<5&&bubbleT<=0&&G.mode!=='travel'&&(HT.w=(HT.w||0)+dt)>160){HT.w=0;if(YOU.moving<.1&&hqAsk(0))HT.qs++}}
{const f=updateMocha;updateMocha=function(dt,t){const r=f.apply(this,arguments);try{hqTick(dt);if((HT.tk=(HT.tk||0)+dt)>.25){htTick(HT.tk);HT.tk=0}}catch(e){hhErr(e,'talk')}return r}}
