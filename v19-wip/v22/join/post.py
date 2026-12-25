# python3 post.py DIR : edits of the finished page (they belong into the people kit: b/char2/src, function wkFill)
import sys,json
H='/tmp/claude-0/s/506499491324/scratchpad/v22/audit/speed/'
p=sys.argv[1];s=open(p).read()
Q={}
for k in('q-dec','q-oct','q-jul'):
    d=json.loads(open(H+k+'.json').read().split('\n')[0])
    for i,(q,t) in d['qd'].items():
        if d['rd'].get(i,1)>1 and i!='undefined':
            assert Q.get(i,q)==q;Q[i]=q
def ed(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
ed("function wkFill(u,hi,o){","// how fine each person is drawn so that he just fits under his cap: found once by drawing him 2 to 12 times over (V22 speed); kept here, so everybody is drawn once. A changed look finds its number the old way\nconst WKQN="+json.dumps(Q,separators=(',',':'))+";\nfunction wkFill(u,hi,o){")
ed("let D;try{D=wkDraw(L);for(let t=0;hi&&","const kq=hi&&L.cap&&!(window.SPDQ===0)&&WKQN[L.id];let D;try{if(kq){WQN=kq;D=wkDraw(L);if(wi/3>L.cap||wi/3<L.cap*.88){WQN=L.qn||n0;wn=wi=0;D=wkDraw(L)}}else D=wkDraw(L);for(let t=0;hi&&")
open(p,'w').write(s);print('people table',len(Q))
