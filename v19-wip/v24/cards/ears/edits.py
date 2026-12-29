# python3 -I edits.py IN OUT : V24 card "ears". 1-ears.js (the way out, silences, waking up again) into the page, far/*.js (the sounds) into a second file
import sys,os
H=os.path.dirname(os.path.abspath(sys.argv[0]));N=os.path.dirname(os.path.dirname(H));N=N if os.path.isdir(N+'/cards') else '/tmp/claude-0/s/506499491324/scratchpad/v24';sys.path.insert(0,N+'/cards/across');from far import far,END
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('ears: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
rd=lambda *p:open(os.path.join(H,*p),encoding='utf8').read().strip()
one(END,rd('1-ears.js')+'\n'+END)
s=far(s,'ears',[os.path.join(H,'far',f) for f in ['1-bake.js','2-play.js']],sys.argv[2])
open(sys.argv[2],'w',encoding='utf8').write(s);print('v24 ears ok')
