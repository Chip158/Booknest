# python3 -I edits.py IN OUT : V23 "body": life in the bodies. No old line is changed; one own block directly before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
H=os.path.dirname(os.path.abspath(__file__))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('body: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
R=lambda f:open(os.path.join(H,'src',f),encoding='utf8').read().strip()
one("\nBOOT.done();","\n// ==== V23 BODY begin ====\n"+R('body.js')+"\n"+R('game.js')+"\n// ==== V23 BODY end ====\nBOOT.done();")
open(sys.argv[2],'w',encoding='utf8').write(s)
