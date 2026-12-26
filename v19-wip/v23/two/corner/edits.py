# python3 -I edits.py IN OUT : V23 card "corner". Every old line is replaced exactly once; the own block goes directly before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('corner: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
rd=lambda *p:open(os.path.join(H,*p),encoding='utf8').read().strip()
# THE ONE PLACE. Who has said good night (S.gn.z = when) sleeps until his morning. What he chooses, who may call or invite him, the hours you were away, the holidays: all of them ask asleepAt(); and whatever still wants to send him somewhere ends in his bed
one("function asleepAt(h,t){if(nyeAwake(h,t))return false;","function gnZz(t){const z=S&&S.gn&&+S.gn.z||0;t=+t||Date.now();if(!z||t<z||t>z+9e7)return 0;const c=gnZz.c&&gnZz.c[0]===z?gnZz.c:gnZz.c=[z,z+secondsToWake(z)*1e3];return t<c[1]?c[1]:0}\nfunction asleepAt(h,t){if(gnZz(t))return true;if(nyeAwake(h,t))return false;")
one("function startAct(act,why){if(!act||G.mode==='trip')return;","function startAct(act,why){if(!act||G.mode==='trip')return;if(gnZz()){if(G.sleep&&G.act&&G.act.fx==='sleep')return;if(act.fx!=='sleep'){act=nestRemap(ACTS.find(a=>a.fx==='sleep'),Date.now(),1);why=''}}")
END="BOOT.done();// V20 speed: all is built, the clock may run"
one(END,"// ==== V23 CARD CORNER ====\n"+"\n".join(rd(*f.split('/')) for f in ['a-corner.js', 'b-scenes.js', 'c-line.js', 'd-break.js'])+"\n// ==== V23 CARD CORNER END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 corner ok')
