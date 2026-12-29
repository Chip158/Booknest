# small helper: exact replacements in the working copy
import sys
F='/tmp/claude-0/s/506499491324/scratchpad/v24/cards/mindw/mind.js'
class P:
    def __init__(s): s.t=open(F,encoding='utf8').read()
    def r(s,a,b,n=1):
        c=s.t.count(a)
        assert c==n,(c,a[:110])
        s.t=s.t.replace(a,b)
    def w(s): open(F,'w',encoding='utf8').write(s.t);print('ok',len(s.t))
