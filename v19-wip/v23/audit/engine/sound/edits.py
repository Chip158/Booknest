#!/usr/bin/env python3
# V23 sound sample: python3 -I edits.py IN OUT (block.js lies beside it)
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
# the voices hissed: the breath and the consonants were white noise up to 16 kHz; now a soft band round 2.4 kHz, a third as loud
one("hp=bq('highpass',2500,.7)","hp=bq('bandpass',2400,.7)")
one("nz.connect(hp);hp.connect(ng);","const hl=bq('lowpass',3600,.5);n.push(hl);nz.connect(hp);hp.connect(hl);hl.connect(ng);")
# a hum of 118 Hz stood in Mocha's room day and night
one("fg.gain.value=.01;f.connect(fg)","fg.gain.value=.0015;f.connect(fg)")
one("ng.gain.linearRampToValueAtTime(.35,t+.002)","ng.gain.linearRampToValueAtTime(.24,t+.003)")
one("const br=q==='breathy'?.05:q==='whisper'?.2:0,","const br=q==='breathy'?.03:q==='whisper'?.12:0,")
B=open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'block.js'),encoding='utf8').read().strip()
one("BOOT.done();// V20 speed","// ==== V23 SOUND ====\n"+B+"\n// ==== V23 SOUND END ====\nBOOT.done();// V20 speed")
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 sound ok')
