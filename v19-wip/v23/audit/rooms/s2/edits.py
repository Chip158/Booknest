# python3 -I edits.py IN OUT : V23 sample "rooms": Mocha's living room, the town hall, the studio, built on first entrance. One block, placed after the block of s1 (works without it too, then without the window light)
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(__file__));a="BOOT.done();// V20 speed"
if s.count(a)!=1:raise SystemExit('rooms: NOT ONCE')
s=s.replace(a,open(os.path.join(H,'block.js'),encoding='utf8').read().rstrip()+"\n"+a)
open(sys.argv[2],'w',encoding='utf8').write(s)
