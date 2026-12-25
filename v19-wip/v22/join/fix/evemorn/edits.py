# V22 FIX EVEMORN: python3 -I edits.py IN OUT (on the joined town)
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:
        print('EVEMORN NOT',n,a[:110]);sys.exit(1)
    s=s.replace(a,b)
# 1 the low sun of Christmas morning goes through the same door as every low sun (LUM.xg: 0..1, set in the block below)
one("mo=dy*bump(h,SUN.rise-.1,SUN.rise+2.6,.7)*(1-ov*(wk==='fog'?.25:.75))","mo=Math.max(LUM.xg||0,dy*bump(h,SUN.rise-.1,SUN.rise+2.6,.7)*(1-ov*(wk==='fog'?.25:.75)))")
# 2 how much of the ground the snow covers can be changed while the game runs (deep and white on Christmas morning)
one("sh.uniforms.gsA={value:+m.userData.gsnow||0};","sh.uniforms.gsA=W3.gA?W3.gA(m):{value:+m.userData.gsnow||0};")
# 3 the lump of coal: its tag hangs where it belongs (at his fire, near Krampus), not under his feet on every street of Christmas Day (it also lies in the bag, and the coal asks for itself once a day)
one("(KL.md()===1225||IN.on&&IN.pid==='cabin'||KR.dist()<14||(KR.S().od|0)===KL.today())?9:0","(IN.on?IN.pid==='cabin'&&!ylLeft().length:KR.dist()<8)?9:0")
# 4 the framed picture is held lower: his face looks over it
one("s.id==='u'?.35:s.id==='fl'?.56:","s.id==='u'?.35:s.id==='fl'?.22:")
# 5 the first BOO holds him while it is said (3.6 seconds), not longer; a thumb that is already on the stick counts afterwards (the block does the holding)
one("if(R.t<6.5){JOY.x=JOY.y=0;for(const k in KEYS_DOWN)KEYS_DOWN[k]=false;try{F2W.vx=F2W.vz=0;","if(R.t<(R.hd=5.1)){try{F2W.vx=F2W.vz=0;")
# 6 the ringing coal does not ask during the last hour of the year, nor while presents and Mocha wait at the tree
one("const w=krlCoal();if(w&&!KR.busy()&&!F6.pend","const w=krlCoal();if(w&&!KR.busy()&&!(window.__xgm&&__xgm.wait())&&!F6.pend")
# 7 the framed picture hangs beside the chimney (over the fire hangs a wreath now, and it lay across the picture)
one("q=ylL(-2,-4.05);p.o.position.set(q.x,3.14,q.z)","q=ylL(.22,-4.25);p.o.position.set(q.x,2.5,q.z)")
# 8 Mocha's own choice on this one morning, while you are at home: more likely soon than some time (before: once in eight mornings not even after four minutes), so that the two of you open them together
one("const a=vyAct({w:here?34:9})","const a=vyAct({w:here?150:9})")
blk=open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'block.js'),encoding='utf8').read().rstrip('\n')
i=s.rindex('BOOT.done();')
j=s.rindex('\n',0,i)+1
s=s[:j]+blk+'\n'+s[j:]
open(sys.argv[2],'w',encoding='utf8').write(s);print('evemorn ok')
