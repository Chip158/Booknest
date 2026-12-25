# python3 -I edits.py IN OUT : V23 card "hands". Every old line is replaced exactly once; the own block goes directly before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('hands: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
rd=lambda *p:open(os.path.join(H,*p),encoding='utf8').read().strip()
END="BOOT.done();// V20 speed: all is built, the clock may run"
one(END,"// ==== V23 CARD HANDS ====\n"+"\n".join(rd(*f.split('/')) for f in ['src/1-snow.js', 'src/2-fish.js'])+"\n// ==== V23 CARD HANDS END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 hands ok')
