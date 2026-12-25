# python3 -I edits.py IN OUT : V23 card "body". Every old line is replaced exactly once; the own block goes directly before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('body: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
rd=lambda *p:open(os.path.join(H,*p),encoding='utf8').read().strip()
END="BOOT.done();// V20 speed: all is built, the clock may run"
# people keep the colour of their clothes at night (a start: the hood is right, the jacket beside his own lantern is still pale; see the card)
one("${m.userData.ghost?'.25':'.6'}*smoothstep(.12,.7,tl.r)","${m.userData.ghost?'.25':m.userData.wk||m.userData.ppl?'.10':'.6'}*smoothstep(.12,.7,tl.r)")
one("m.userData.ghost?'.42':m.userData.wk?'.6':","m.userData.ghost?'.42':m.userData.wk||m.userData.ppl?'.42':")
one(END,"// ==== V23 CARD BODY ====\n"+"\n".join(rd(*f.split('/')) for f in ['src/body.js', 'src/game.js'])+"\n// ==== V23 CARD BODY END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 body ok')
