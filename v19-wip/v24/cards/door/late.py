# python3 -I late.py IN OUT : V24 card "door", second half, after all cards (with25.sh does it)
import sys,os
H=os.path.dirname(os.path.abspath(sys.argv[0]));s=open(sys.argv[1],encoding='utf8').read();END="BOOT.done();// V20 speed: all is built, the clock may run"
assert s.count(END)==1 and '// ==== V24 DOOR 1 ====' in s
F=[f for f in ['2-when.js','3-order.js','4-first.js','5-list.js'] if os.path.exists(os.path.join(H,f))]
s=s.replace(END,''.join(open(os.path.join(H,f),encoding='utf8').read().strip()+'\n' for f in F)+END)
if os.path.exists(H+'/far/list.js'):
    sys.path.insert(0,'/tmp/claude-0/s/506499491324/scratchpad/v24/cards/across');from far import far;s=far(s,'door',[H+'/far/list.js'],sys.argv[2])
open(sys.argv[2],'w',encoding='utf8').write(s);print('v24 door late ok: '+' '.join(F))
