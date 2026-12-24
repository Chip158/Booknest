# base2.html + a*.js (block A) + b*.js (block B) + ed.py (line edits: old text must be there exactly once) -> index.html
import glob,sys
R='/tmp/claude-0/s/506499491324/scratchpad/v21/';D=R+'build/fronts/src/'
s=open(R+'base2.html',encoding='utf8').read()
E=[];exec(open(D+'ed.py',encoding='utf8').read())
for a,b in E:
    n=s.count(a)
    if n!=1:print('EDIT',n,a[:90]);sys.exit(1)
    s=s.replace(a,b)
A=''.join(open(f,encoding='utf8').read() for f in sorted(glob.glob(D+'a[0-9]*.js')));B=''.join(open(f,encoding='utf8').read() for f in sorted(glob.glob(D+'b[0-9]*.js')))
open(D+'a.js','w',encoding='utf8').write('(async()=>{'+A+'\n})');open(D+'b.js','w',encoding='utf8').write('(async()=>{'+B+'\n})')
for k,t in (('A',A),('B',B)):
    e='// ==== V21 FRONTS %s END ===='%k;assert s.count(e)==1;s=s.replace(e,t+e)
open(R+'build/fronts/index.html','w',encoding='utf8').write(s);print('block A',len(A),'B',len(B))
