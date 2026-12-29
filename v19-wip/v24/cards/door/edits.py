# python3 -I edits.py IN OUT : V24 card "door", first half: the words the cards share (1-words.js), before every other card. The second half (late.py: calendar, clock, order of tags and sentences) is put in by with25.sh AFTER all cards
import sys,os
H=os.path.dirname(os.path.abspath(sys.argv[0]));X=os.path.join(H,'..','across')
if not os.path.exists(X+'/loader.js'):X='/tmp/claude-0/s/506499491324/scratchpad/v24/cards/across'
s=open(sys.argv[1],encoding='utf8').read();END="BOOT.done();// V20 speed: all is built, the clock may run"
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('door: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
rd=lambda f:open(os.path.join(H,f),encoding='utf8').read().strip()+'\n'
if '// ==== V24 LOADER ====' not in s:one(END,"// ==== V24 LOADER ====\n"+open(X+'/loader.js',encoding='utf8').read().strip()+"\n// ==== V24 LOADER END ====\n"+END)
one(END,rd('1-words.js')+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v24 door words ok')
