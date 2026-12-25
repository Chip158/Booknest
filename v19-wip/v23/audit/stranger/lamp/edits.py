# python3 -I edits.py IN OUT : V23 "the first lamp" (stranger's sample 1). One own block before BOOT.done(), no old line changed
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
H=os.path.dirname(os.path.abspath(__file__))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('lamp: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
one("\nBOOT.done();","\n"+open(os.path.join(H,'lamp.js'),encoding='utf8').read().strip()+"\nBOOT.done();")
open(sys.argv[2],'w',encoding='utf8').write(s)
