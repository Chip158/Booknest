# python3 build.py : core/town.html (+ edits.py) + src/L*.js (life) + src/P*.js (play) + src/Z*.js (join) after KRAMPUS CORE END -> town.html
# CORE=<file> puts the blocks on another core file (it must contain the core block), TOWN=<file> writes elsewhere
import os,re
D=os.path.dirname(os.path.abspath(__file__));s=open(os.environ.get('CORE',D+'/../core/town.html'),encoding='utf8').read()
def one(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
exec(open(D+'/edits.py',encoding='utf8').read())
rd=lambda f:open(D+'/src/'+f,encoding='utf8').read().rstrip('\n')+'\n'
fs=sorted(f for f in os.listdir(D+'/src') if f.endswith('.js'))
L=''.join(rd(f) for f in fs if f[0]=='L')+'// ==== KRAMPUS LIFE END ====\n'
P=''.join(rd(f) for f in fs if f[0]=='P')+'// ==== KRAMPUS PLAY END ====\n'
Z=''.join(rd(f) for f in fs if f[0]=='Z');Z=Z+'// ==== KRAMPUS JOIN END ====\n' if Z else ''
b=L+P+Z
for c in '\u2014\u2013':
    if c in b: raise SystemExit('long dash: '+b[max(0,b.index(c)-60):b.index(c)+30])
for w in ['G.act=','G.target=','G.mode=']: assert not re.search(r'(?<![A-Za-z0-9_$])'+re.escape(w)+r'(?!=)',b),w
one("BOOT.done();// V20 speed: all is built, the clock may run",b+"BOOT.done();// V20 speed: all is built, the clock may run")
open(os.environ.get('TOWN',D+'/town.html'),'w',encoding='utf8').write(s);print('town.html',len(s.encode()),'life',len(L),'play',len(P),'join',len(Z))
