V='/tmp/claude-0/s/506499491324/scratchpad/v23/two/'
def rep(f,a,b):
    s=open(V+f).read();assert s.count(a)==1,(f,s.count(a),a[:60]);open(V+f,'w').write(s.replace(a,b))
# 4. passers-by leave the picture when they stand between the lens and HIM (or, hand in hand, Mocha). Beside him Mocha was not asked: at the bakery (Dec 27, 9:09) seven people with umbrellas stood before Mocha for a minute
a='END="BOOT.done();// V20 speed: all is built, the clock may run"'
b='''# second look: people between the lens and Mocha leave the picture also when the two only stand beside each other (before: only hand in hand; seven umbrellas stood before him at the bakery for a minute)
one("two=you&&(hand()||CAM.cur&&CAM.cur.owner==='talk'&&TK.open)","two=you&&(hand()||CAM.cur&&CAM.cur.owner==='talk'&&TK.open||!TK.open&&mocha.visible&&Math.hypot(G.x-YOU.x,G.z-YOU.z)<4.5)")
one("let x=G.x,z=G.z;if(!hand()&&TK.id!=='mocha'){","let x=G.x,z=G.z;if(!hand()&&TK.open&&TK.id!=='mocha'){")
'''+a
rep('safe/edits.py',a,b)
