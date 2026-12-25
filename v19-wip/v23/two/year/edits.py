# python3 -I edits.py IN OUT : V23 card "year" (New Year's Eve). Every old line is replaced exactly once; the own block goes directly before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('year: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
rd=lambda *p:open(os.path.join(H,*p),encoding='utf8').read().strip()
END="BOOT.done();// V20 speed: all is built, the clock may run"
# the water learns four more lights (no new program: the same two sea materials, before they are made)
one("PATCH.push(pxSea());const waterMat=",rd('0-sea.js')+"\nPATCH.push(pxSea());const waterMat=")
# midnight has its own numbers now, no toasts
one("{if(se>=50){if(HOL.cd!==se){HOL.cd=se;toast(`🎆 ${60-se}…`)}}else if(HOL.cd!==-2){HOL.cd=-2;toast('🥂 one minute to midnight!')}}","{/* V23 year */}")
one("HOL.ny=d.getFullYear();toast(`🎆 Happy New Year! Hello, ${d.getFullYear()}! 🎆`);if(!(G.mode==='activity'&&G.sleep))say(pick(['happy new year!! 🎆','HAPPY NEW YEAR!! 🥳']),4)}","HOL.ny=d.getFullYear()/* V23 year says it */}")
# he is never away for the last evening of the year: no trip may run into it, and a trip that would comes home before (both functions already do this for his shifts)
one("function wtrTripClash(id,at){try{","function wtrNY(a,b){const y=new Date(a).getFullYear(),s=+new Date(y,11,31,16);return s<b&&+new Date(y+1,0,1,1,30)>a?s:0}\nfunction wtrTripClash(id,at){try{if(wtrNY(at,wtrTripEnd(id,at)))return'it is the last evening of the year, he stays for it';")
one("const s=wtrShifts(Math.max(now,tp.t0),tp.back);if(!s||s<tp.t0)return;tp.wf=1;","const s=wtrShifts(Math.max(now,tp.t0),tp.back)||wtrNY(Math.max(now,tp.t0),tp.back);if(!s||s<tp.t0)return;tp.wf=1;")
one(END,"// ==== V23 CARD YEAR ====\n"+"\n".join(rd(f) for f in sorted(os.listdir(H)) if f[0] in '123456789' and f.endswith('.js'))+"\n// ==== V23 CARD YEAR END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 year ok')
