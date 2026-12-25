# V23 HEART: python3 -I edits.py IN OUT. One own block directly before BOOT.done(); (block.js beside this file). No other line is touched
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
b=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'block.js'),encoding='utf8').read()
a='BOOT.done();// V20 speed: all is built, the clock may run'
assert s.count(a)==1
s=s.replace(a,b+a)
open(sys.argv[2],'w',encoding='utf8').write(s)
