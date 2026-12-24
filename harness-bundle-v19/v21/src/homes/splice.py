# python3 splice.py : before.html + hA.js/hB.js + owned-line edits -> index.html (every edit asserted)
import re,sys
D='/tmp/v21/homes/'
s=open(D+'before.html',encoding='utf8').read()
A=open(D+'tests/src/hA.js',encoding='utf8').read().rstrip('\n')
B=open(D+'tests/src/hB.js',encoding='utf8').read().rstrip('\n')
def rep(old,new,n=1):
    global s
    c=s.count(old)
    assert c==n,(c,old[:120])
    s=s.replace(old,new)
mA='// ==== V21 HOMES A ==== shapes (built with the places). K.job=\'homes\' for the sign sheet\n'
rep(mA,mA+A+'\n')
mB='// ==== V21 HOMES B ==== behaviour\n'
rep(mB,mB+B+'\n')
exec(open(D+'tests/src/edits.py',encoding='utf8').read())
open(D+'index.html','w',encoding='utf8').write(s)
print('spliced',len(s))
