# python3 -I edits.py IN OUT : V25 card "rooms". 1-page.js (the words, and the call for the second file) into the page, far/*.js (the lens of the rooms, coming in and going out, the small things that happen by themselves) into a second file. Four places in the near lens of v23 let the new one do its work
import sys,os
H=os.path.dirname(os.path.abspath(sys.argv[0]));N=os.path.dirname(os.path.dirname(H));N=N if os.path.isdir(N+'/cards') else '/tmp/claude-0/s/506499491324/scratchpad/v24';sys.path.insert(0,N+'/cards/across');from far import far,END
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('rooms: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
rd=lambda *p:open(os.path.join(H,*p),encoding='utf8').read().strip()
# the near lens of v23 rests as soon as the new one is there; what it had taken out of the way comes back
one("V21.tick.push(dt=>{try{dt=Math.min(.1,dt||0);/* a finger that stays on the glass (a tap is over at once) */","V21.tick.push(dt=>{try{if(X.nu){if(X.off.length)offs(IN.P||X.P,NONE,9);return}dt=Math.min(.1,dt||0);/* a finger that stays on the glass (a tap is over at once) */")
one("if(X.on&&CAM.cur===X.e&&X.k>.6){const n=clamp((X.d.E-4.6)*(X.k-.6)/.4,1,4);","if(X.on&&CAM.cur===X.e&&(X.nu||X.k>.6)){const n=X.nu?clamp(X.d.E*.36,1,X.nu>1?5.4:3.4):clamp((X.d.E-4.6)*(X.k-.6)/.4,1,4);")
one("addEventListener('resize',()=>{if(X.on)out('resize')});","addEventListener('resize',()=>{if(X.on&&!X.nu)out('resize')});")
# in a room Mocha does not choose a place behind Krampus or behind a shelf (one word in his choice of a place, card side)
one("m+=hy(x-G.x,z-G.z)*.13;if(s===X.sb)m-=.35;","m+=hy(x-G.x,z-G.z)*.13;if(IN.on&&window.RLN&&RLN.hid)m+=RLN.hid(x,z);if(s===X.sb)m-=.35;")
one(END,rd('1-page.js')+'\n'+END)
fs=sorted(f for f in os.listdir(os.path.join(H,'far')) if f.endswith('.js'))
s=far(s,'rooms',[os.path.join(H,'far',f) for f in fs],sys.argv[2])
open(sys.argv[2],'w',encoding='utf8').write(s);print('v25 rooms ok')
