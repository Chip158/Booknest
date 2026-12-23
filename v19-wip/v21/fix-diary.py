# fix-diary.py IN OUT : no diary page is lost. (1) the core addEntry hands every page that falls off to the archive queue itself (the archive's own hook is installed only after the boot catch-up);
# (2) pages that were there before the catch-up are never touched by the story block's tidy-up. Stops when an anchor is not found exactly once.
import sys
s=open(sys.argv[1],encoding='utf8').read()
R=[("S.diary.length=Math.min(S.diary.length,160);onDiary()}","if(S.diary.length>160){const x=S.diary.splice(160),q=Array.isArray(S.f8q)?S.f8q:(S.f8q=[]);for(const e of x)if(e&&e.text&&!e._ws&&!q.includes(e))q.push(e);if(q.length>400)q.splice(0,q.length-400)}onDiary()}"),
("let awayCount=0;try{awayCount=catchUp()}catch(e){","let awayCount=0;const DIARY0=new Set(S&&Array.isArray(S.diary)?S.diary:[]);try{awayCount=catchUp()}catch(e){")]
R.append(("if(!e||e.big||e.k!==key||e.tag!==tag||","if(!e||e.big||e.core||e.k!==key||e.tag!==tag||(tag==='Calendar'&&/today!/.test(e.text))||"))# (3) a holiday line is never overwritten by the next look at the calendar
if 'function wsBootTidy(' in s: R.append(("const mine=D.filter(e=>e&&e.t>=from&&!e.big&&","const mine=D.filter(e=>e&&!DIARY0.has(e)&&e.t>=from&&!e.big&&"))
for a,b in R:
    n=s.count(a)
    if n!=1: sys.exit('anchor found %d times: %s'%(n,a[:60]))
    s=s.replace(a,b)
open(sys.argv[2],'w',encoding='utf8').write(s);print('diary fix ok',len(R))
