# integ.py IN OUT: a TEST-ONLY copy with the integrator's two core lines (DIARY0 before the boot catchUp; core addEntry queues evicted pages into S.f8q)
import sys
s=open(sys.argv[1],encoding='utf8').read()
a="let awayCount=0;try{awayCount=catchUp()}"
assert s.count(a)==1;s=s.replace(a,"const DIARY0=new Set(S.diary);"+a)
a="S.diary.unshift({t,tag,text:String(text).slice(0,500),place:place||'',big:!!big});S.diary.length=Math.min(S.diary.length,160);onDiary()}"
assert s.count(a)==1
s=s.replace(a,"S.diary.unshift({t,tag,text:String(text).slice(0,500),place:place||'',big:!!big});if(S.diary.length>160){S.f8q=(Array.isArray(S.f8q)?S.f8q:[]).concat(S.diary.slice(160)).slice(-400)}S.diary.length=Math.min(S.diary.length,160);onDiary()}")
open(sys.argv[2],'w',encoding='utf8').write(s)
