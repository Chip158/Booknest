#!/usr/bin/env python3
# python3 -I edits.py IN OUT : card "lean", the last of all cards (before door/late.py). Room and lightness: whole old chapters move into second files. Exact cuts by the names of the blocks; what is not found exactly once stops the build with its name.
import sys,os
N='/tmp/claude-0/s/506499491324/scratchpad/v24';H=os.path.dirname(os.path.abspath(sys.argv[0]));O=os.path.dirname(os.path.abspath(sys.argv[2]))
s=open(sys.argv[1],encoding='utf8').read();sys.path.insert(0,N+'/cards/across');from far import far
END="BOOT.done();// V20 speed: all is built, the clock may run"
def once(a,w=''):
    n=s.count(a)
    if n!=1:raise SystemExit('lean: NOT ONCE (%d) %s: %s'%(n,w,a[:140]))
    return s.index(a)
def one(a,b,w=''):
    global s
    once(a,w);s=s.replace(a,b)
def cut(a,b,put,w=''):
    """takes out what stands from a (not included) to b (not included) and puts `put` there; gives the piece back"""
    global s
    i=once(a,w)+len(a);j=s.find(b,i)
    if j<0 or s.find(b,j+1)>=0:raise SystemExit('lean: end of %s not found once after its beginning'%w)
    t=s[i:j];s=s[:i]+put+s[j:];return t
def second(name,text):
    """text becomes the second file far-<name>"""
    global s
    f=os.path.join(O,'.lean-%s.js'%name);open(f,'w',encoding='utf8').write(text)
    try:s=far(s,name,[f],sys.argv[2])
    finally:os.remove(f)
# ---- 1 the January story (card corner, "SOMEBODY ANSWERS"): it has always been started late, by its own look at the calendar (never before January 9). What was inside `boot` is now the second file; the look at the calendar stays. No net: it asks again every quarter of a minute and the evening goes on as an ordinary one
i=once('// ==== V23 SHORE ==== SOMEBODY ANSWERS.','shore')
head=s[s.index('{const M=window.__LMP,md=()=>',i):s.index(' const boot=()=>{SHR.on=1;hush();\n',i)]
if len(head)>1200 or 'const time=()=>' not in head or 'hush=()=>' not in head:raise SystemExit('lean: the head of the January story has changed')
body=cut(' const boot=()=>{SHR.on=1;hush();\n'," };\n let n=0;V21.tick.push(dt=>{if(SHR.on)return;if((n-=dt||0)>0)return;n=4;try{if(time())boot()}","SHR.on=1;ACR.load('shore').then(()=>0,()=>{SHR.on=0;n=15})",'shore')
if '\n const boot' in body or not body.rstrip().endswith(';'):raise SystemExit('lean: the January story has changed')
one(" try{if(time())boot()}catch(e){SHR.on=2;shE(e,'boot')}}\n// ==== V23 CARD CORNER END ===="," /* (its first look at the calendar comes with the clock: the loader stands further down) */}\n// ==== V23 CARD CORNER END ====",'shore 2')
second('shore',head[1:]+' hush();\n{'+body+'\n}\nreturn {}')# (its own braces: inside, `say` is another word than outside)
# ---- 2 memory: directions and colours of shapes with one byte a number on the chip (1-gl.js, right behind the renderer), and what has gone up is folded small (2-sleep.js)
R="let renderer;try{renderer=new THREE.WebGLRenderer({canvas:cv,antialias:false,stencil:false})}catch(e){"
i=once(R,'renderer');j=s.index('\n',i);s=s[:j+1]+open(H+'/1-gl.js',encoding='utf8').read().strip()+'\n'+s[j+1:]
# whoever walks through the whole town only to ask "has it corners at all?" would have everything unfolded: a shape always has its numbers, so the question goes
for a,b in ((".geometry.attributes.position||!o.geometry.attributes.position.array||o.geometry.attributes.position.isInterleavedBufferAttribute",".geometry.attributes.position||o.geometry.attributes.position.isInterleavedBufferAttribute"),
 ("||o.isSkinnedMesh||!A||!A.array||A.isInterleavedBufferAttribute","||o.isSkinnedMesh||!A||A.isInterleavedBufferAttribute"),
 ("A=g&&g.attributes.position;if(A&&A.array&&!A.isInterleavedBufferAttribute","A=g&&g.attributes.position;if(A&&!A.isInterleavedBufferAttribute"),
 ("if(!I||!p||!p.array||p.isInterleavedBufferAttribute||p.itemSize!==3||!I.array||I.count<5100","if(!I||!p||p.isInterleavedBufferAttribute||p.itemSize!==3||I.count<5100"),
 ("A=g&&g.attributes.position;if(!A||!A.array||A.isInterleavedBufferAttribute","A=g&&g.attributes.position;if(!A||A.isInterleavedBufferAttribute")):
    if s.count(a)==1:s=s.replace(a,b)
    else:print('lean: WARNING, this question is not there once (%d), it only costs some unfolding: %s'%(s.count(a),a[:90]))
# ---- 3 (w5) shader programs and the sun's shadow. By night the shadow of the whole still town was drawn anew twice a second (110 to 170 things in one picture), by day once a second whenever nobody moved: now the kept picture of the still town (card speed) serves at night, too, and is made anew every two and a half seconds by day, every eight by night (and at once when he has gone five steps, a door moves, a tree is put away); who moves is drawn into it twice a second as before
one("sun.castShadow&&!sq&&nightAmt<.85&&!IN.on&&","sun.castShadow&&!sq&&(nightAmt<.85||!LEAN.ny())&&!IN.on&&",'night 1')
one("if(TIER.n===0)hz=hz||C.lc?2:0;","if(TIER.n===0||nightAmt>=.85)hz=hz||C.lc?2:0;",'night 2')
one("c=SHC.on&&!SHC.off&&mocha.visible&&","c=SHC.on&&nightAmt<.85&&!SHC.off&&mocha.visible&&",'night 3')
one("if(!why&&T-C.t>=1/C.slow)why='slow'","if(!why&&T-C.t>=(LEAN.ny()?1:nightAmt<.85?2.5:8)/C.slow)why='slow'",'night 4')
# (the kept picture has a clock of its own, two and a half seconds, in a block that is put in after this card: by night it is told that it is still fresh, until eight seconds are over)
one("if(why){S.needsUpdate=true;C.cnt[why]++;C.why=why;","if(why&&nightAmt>=.85)try{const n=performance.now();if(SH.t!==C.hm)C.nf=SH.t;if(n-C.nf<8e3)SH.t=C.hm=n}catch(e){}if(why){S.needsUpdate=true;C.cnt[why]++;C.why=why;",'night 5')
one(END,open(H+'/2-sleep.js',encoding='utf8').read().strip()+'\n'+open(H+'/3-few.js',encoding='utf8').read().strip()+'\n'+END,'end')
open(sys.argv[2],'w',encoding='utf8').write(s);print('v26 lean ok')
