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
# ---------------- A. what one hears
# the voices hissed: the breath and the consonants were white noise up to 16 kHz; now a soft band round 2.4 kHz, a third as loud
one("hp=bq('highpass',2500,.7)","hp=bq('bandpass',2400,.7)")
one("nz.connect(hp);hp.connect(ng);","const hl=bq('lowpass',3600,.5);n.push(hl);nz.connect(hp);hp.connect(hl);hl.connect(ng);")
# a hum of 118 Hz stood in Mocha's room day and night
one("fg.gain.value=.01;f.connect(fg)","fg.gain.value=.0015;f.connect(fg)")
one("ng.gain.linearRampToValueAtTime(.35,t+.002)","ng.gain.linearRampToValueAtTime(.24,t+.003)")
one("const br=q==='breathy'?.05:q==='whisper'?.2:0,","const br=q==='breathy'?.03:q==='whisper'?.12:0,")
# a tick at the start of every noise: for one single sample the gain still stood at 1 (seen as spikes in the wave, in the tune on every beat)
one("e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(D[4]*g,t+(dur?.3:.003));","e.gain.value=0;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(D[4]*g,t+(dur?.3:.003));")
one("gn.gain.setValueAtTime(0,at);gn.gain.linearRampToValueAtTime(pk,at+a);","gn.gain.value=0;gn.gain.setValueAtTime(0,at);gn.gain.linearRampToValueAtTime(pk,at+a);")
# the hours on the doors: today's, with the late evening (one table for the door, the plaque and the clock)
one(" const hrs=pid=>{const p=byId[pid],f=h=>(h%12||12)+(h<12||h===24?' am':' pm');return p&&p.hours?[f(p.hours[0]),f(p.hours[1])]:null};"," window.__LATE={records:{0:21},cafe:{2:22,3:22},library:{3:21},studio:{4:22}};const hrs=pid=>{const p=byId[pid],f=h=>(h%12||12)+(h<12||h===24?' am':' pm');return p&&p.hours?[f(p.hours[0]),f(Math.max(p.hours[1],(__LATE[pid]||0)[new Date().getDay()]||0))]:null};")
# ---------------- C. the evenings: the hours (one source for board, calendar, his own list) and what follows them
one("n:'Quiet Monday',h:[0,24],info:'Pearl and Chip take the day off.'}","n:'Quiet Monday',h:[0,24],info:'The studio is shut. Reed stays out on the pier until ten.'}")
one("n:'Café Trivia',h:[19,20.5]","n:'Café Trivia',h:[19.5,21.5]")
one("n:'Story Hour',h:[16,17]","n:'Story Hour',h:[18.5,20]")
one("n:'Art Walk',h:[17,20]","n:'Art Walk',h:[18,21.5]")
one("n:'Open Mic',h:[15,17]","n:'Open Mic',h:[18.5,20.5]")
# the people of the evenings: they come half an hour before and leave after
one("trivia:{h:[18.9,20.55]","trivia:{h:[19.35,21.55]")
one("story:{h:[15.68,17.2]","story:{h:[18.17,20.3]")
one("artwalk:{h:[16.9,20.1]","artwalk:{h:[17.85,21.6]")
one("openmic:{h:[14.95,17.05]","openmic:{h:[18.4,20.6]")
one("if(e.id==='story'&&h>=15.98&&h<16.97)return null;","if(e.id==='story'&&h>=18.48&&h<19.97)return null;")
one("out=h>=16.9;if(!out&&h>15.95)return null;","out=h>=19.9;if(!out&&h>18.45)return null;")
# a host keeps his evening: only his own counter comes before it, not a walk, a visit or a bench (Market Morning stays as it was: the winter stalls come first)
one("r=h<q.h[1]&&b&&!b.v22&&/^(rest|rainrest|visit|close)$/.test(b[5]);","r=h<q.h[1]&&b&&(q.h[0]>=17?!/^(work|open|brk|door|candy|parade)$/.test(b[5]):!b.v22&&/^(rest|rainrest|visit|close)$/.test(b[5]));")
# two posters that named an evening of their own
one("['LANTERN','walk, sat 7 pm',","['LANTERN','walk, thu 6 pm',")
one("pid==='records'?'open mic night':'come say hi'","pid==='records'?'your song, his player':'come say hi'")
# the Today card offers no shift whose work is still a brown screen (stack, shelf, wrap)
one("if(!c||!p||!isOpen(p)||shiftOk(k.id))continue;L.push([k.id,c,p])}const paid=","if(!c||!p||!isOpen(p)||shiftOk(k.id)||SHG[k.id]!=='latte')continue;L.push([k.id,c,p])}const paid=")
# the map: tonight's place a little bigger with a light under it, all others smaller
one("|station/.test(p.id)?28:25)*FM.k;q.s=s;","|station/.test(p.id)?28:25)*FM.k*(FM.tn?p.id===FM.tn?1.2:.78:1);q.s=s;if(FM.tn===p.id)YR.glow(g,x,y,s);")
one("const r=13*FM.k;g.fillStyle='rgba(60,36,24,.16)';","const r=13*FM.k*(FM.tn?p.id===FM.tn?1.2:.82:1);g.fillStyle='rgba(60,36,24,.16)';")
one("const L=FM.pl.slice().sort((a,b)=>a.p.z-b.p.z),gl=[];","const L=FM.pl.slice().sort((a,b)=>a.p.z-b.p.z),gl=[];if(FM.tn==='-')YR.mark(g);")
one(END,"// ==== V23 CARD SOUND ====\n"+"\n".join(rd(*f.split('/')) for f in ['yr.js','sound.js','evenings.js'])+"\n// ==== V23 CARD SOUND END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 sound ok')
