#!/bin/bash
# num.sh: test copy t2 with numbered yields and per-piece times in LM.yt (never shipped)
cd /tmp/v21/landmarks2/tests && cp lm-a.js lm-a.keep && python3 - <<'P'
import re
s=open('lm-a.js').read();i=[0]
def f(m):
    i[0]+=1;return 'yield %d;'%i[0]
s=re.sub(r'(?<![\w*])yield;',f,s);open('lm-a.js','w').write(s)
P
python3 -I apply.py >/dev/null; cp lm-a.keep lm-a.js; bash /tmp/v21/tools/mk.sh ../index.html t2; python3 -I apply.py
python3 - <<'P'
p='/tmp/v21/landmarks2/tests/t2/index.html';s=open(p).read()
a="if(it)do{dn=it.next().done;"
assert s.count(a)==1
s=s.replace(a,"if(it)do{const y0=performance.now(),v=it.next();dn=v.done;(LM.yt=LM.yt||[]).push([n,LM.yp||0,v.value||0,Math.round((performance.now()-y0)*10)/10]);LM.yp=dn?0:v.value||LM.yp;")
open(p,'w').write(s)
P
python3 - <<'P'
p='/tmp/v21/landmarks2/tests/t2/index.html';s=open(p).read()
a="const d=performance.now()-t0;LM.lt+=d;"
assert s.count(a)==1
s=s.replace(a,a+"(LM.sl=LM.sl||[]).push(Math.round(d*10)/10);")
open(p,'w').write(s)
P
