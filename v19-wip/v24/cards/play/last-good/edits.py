# python3 -I edits.py IN OUT : V24 card "play". Everything lies in the second file (far-play-<hash>.js, tool of card across); in the page stand three lines that fetch it a few seconds after the start, when there is snow. No old line is changed. PLY_INLINE=1 puts it into the page instead (then it needs nothing)
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]));N='/tmp/claude-0/s/506499491324/scratchpad/v24'
rd=lambda f:open(os.path.join(H,f),encoding='utf8').read().strip()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('play: NOT ONCE (%d): %s'%(n,a[:120]))
    s=s.replace(a,b)
END="BOOT.done();// V20 speed: all is built, the clock may run"
FILES=['1-snow.js','2-hand.js','3-folk.js','3b-stage.js','4-fight.js','5-small.js','6-sled.js','7-birds.js']
if os.environ.get('PLY_INLINE'):one(END,"// ==== V24 CARD PLAY ====\n"+"\n".join(rd(f) for f in FILES)+"\n// ==== V24 CARD PLAY END ====\n"+END)
else:
    one(END,"// ==== V24 CARD PLAY ====\n"+rd('0-page.js')+"\n// ==== V24 CARD PLAY END ====\n"+END)
    sys.path.insert(0,N+'/cards/across');from far import far
    s=far(s,'play',[H+'/'+f for f in FILES]+[H+'/9-end.js'],sys.argv[2])
open(sys.argv[2],'w',encoding='utf8').write(s);print('v24 play ok')
