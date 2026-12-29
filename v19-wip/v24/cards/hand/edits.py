# python3 -I edits.py IN OUT : V26 card "hand": the way by the hand and what waits at its end (0-page.js in the first file, far/hand.js in the second)
import sys,os
N='/tmp/claude-0/s/506499491324/scratchpad/v24';H=os.path.dirname(os.path.abspath(sys.argv[0]));END="BOOT.done();// V20 speed: all is built, the clock may run"
s=open(sys.argv[1],encoding='utf8').read();assert s.count(END)==1
exec(open(H+'/ones.py',encoding='utf8').read())
s=s.replace(END,open(H+'/0-page.js',encoding='utf8').read().strip()+'\n'+END)
sys.path.insert(0,N+'/cards/across');from far import far;s=far(s,'hand',[H+'/far/hand.js'],sys.argv[2])
open(sys.argv[2],'w',encoding='utf8').write(s);print('v26 hand ok')
