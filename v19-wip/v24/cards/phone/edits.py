#!/usr/bin/env python3
# python3 -I edits.py IN OUT : card "phone". One own block before BOOT.done(), exact replacements in old lines (each fits once)
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('phone: NOT ONCE (%d): %s'%(n,a[:120]))
    s=s.replace(a,b)
END="BOOT.done();// V20 speed: all is built, the clock may run"
one(END,open(H+'/phone.js',encoding='utf8').read().strip()+"\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v25 phone ok')
