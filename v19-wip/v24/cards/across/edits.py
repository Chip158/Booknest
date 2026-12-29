# python3 -I edits.py IN OUT : V24 card "across". The loader for a second file (loader.js, far.py, far-pack.js), what stands in town of the island (main.js), and the island itself in the second file (far/*.js)
import sys,os
H=os.path.dirname(os.path.abspath(sys.argv[0]));sys.path.insert(0,H);from far import far,END
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('across: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
rd=lambda *p:open(os.path.join(H,*p),encoding='utf8').read().strip()
LA,LZ='// ==== V24 LOADER ====\n','\n// ==== V24 LOADER END ===='
if LA in s:
    i=s.index(LA)+len(LA);s=s[:i]+rd('loader.js')+s[s.index(LZ,i):]# the loader of this folder is the one that counts
else:one(END,"// ==== V24 LOADER ====\n"+rd('loader.js')+"\n// ==== V24 LOADER END ====\n"+END)
one(END,"// ==== V24 CARD ACROSS ====\n"+rd('main.js')+"\n// ==== V24 CARD ACROSS END ====\n"+END)
s=far(s,'across',[os.path.join(H,'far',f) for f in ['a-base.js','b-sea.js','c-boat.js','d-isle.js','e-octo.js','f-play.js','g-rise.js','h-home.js','i-back.js','y-lead.js','z-run.js']],sys.argv[2])
open(sys.argv[2],'w',encoding='utf8').write(s);print('v24 across ok')
