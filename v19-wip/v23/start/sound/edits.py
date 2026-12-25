# python3 -I edits.py IN OUT : V23 card "sound". Every old line is replaced exactly once; the own block goes directly before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('sound: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
rd=lambda *p:open(os.path.join(H,*p),encoding='utf8').read().strip()
END="BOOT.done();// V20 speed: all is built, the clock may run"
# the voices hissed: the breath and the consonants were white noise up to 16 kHz; now a soft band round 2.4 kHz, a third as loud
one("hp=bq('highpass',2500,.7)","hp=bq('bandpass',2400,.7)")
one("nz.connect(hp);hp.connect(ng);","const hl=bq('lowpass',3600,.5);n.push(hl);nz.connect(hp);hp.connect(hl);hl.connect(ng);")
# a hum of 118 Hz stood in Mocha's room day and night
one("fg.gain.value=.01;f.connect(fg)","fg.gain.value=.0015;f.connect(fg)")
one("ng.gain.linearRampToValueAtTime(.35,t+.002)","ng.gain.linearRampToValueAtTime(.24,t+.003)")
one("const br=q==='breathy'?.05:q==='whisper'?.2:0,","const br=q==='breathy'?.03:q==='whisper'?.12:0,")
one(END,"// ==== V23 CARD SOUND ====\n"+"\n".join(rd(*f.split('/')) for f in ['yr.js','sound.js'])+"\n// ==== V23 CARD SOUND END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 sound ok')
