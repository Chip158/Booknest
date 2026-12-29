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
# e-shore (eighth round): the head and the clothes of the one from over the water stand inside the people kit; the puddle of the second evening is wet whenever the scene wants it
one("// write one mesh of a person (hi 1 near",rd('e-kit.js')+"\n// write one mesh of a person (hi 1 near")
one("1951:{w:'a boy with a paper boat',c:'#c98a3a'","1951:{w:'a boy with a paper boat',c:'#35706f'")
one("const fur=kd===2001?'#77747e':'#e8b48e'","const fur=kd===2001?'#77747e':kd===1951?'#ece0d2':'#e8b48e'")
one("   if(kd===1951){g.fillStyle=lg;g.fillRect(px-13,y0-34,10,20);","   if(kd===1951){/* a small tail with two leaves */g.fillStyle='#97867d';g.beginPath();g.moveTo(px+10,y0-30);g.quadraticCurveTo(px+28,y0-8,px+42,y0-14);g.quadraticCurveTo(px+54,y0-28,px+58,y0-22);g.quadraticCurveTo(px+56,y0-14,px+50,y0-11);g.quadraticCurveTo(px+60,y0-8,px+58,y0-2);g.quadraticCurveTo(px+46,y0-2,px+40,y0-6);g.quadraticCurveTo(px+20,y0-2,px+4,y0-20);g.fill();g.fillStyle=lg;g.fillRect(px-13,y0-34,10,20);")
one("else if(kd===1951){g.fillStyle='#fdf6e4';","else if(kd===1951&&!PU.bt){g.fillStyle='#fdf6e4';")
one("g.fillStyle='#e8b48e';g.fillRect(px-12,y0-16,8,10);g.fillRect(px+4,y0-16,8,10);g.fillStyle='#d9b23c';","g.fillStyle='#a5938a';g.fillRect(px-12,y0-16,8,10);g.fillRect(px+4,y0-16,8,10);g.fillStyle='#f0b93c';")
one("g.fillStyle=kd===2001?'#57505a':'#e8b48e';E(gx+48","g.fillStyle=kd===2001?'#57505a':kd===1951?'#79b8a8':'#e8b48e';E(gx+48")
one("const puWet=()=>(","const puWet=()=>!!PU.shr||(")
# the quiet lens (eyes8, Jan 8): a mailbox or a fence post before Mocha's sheet is no postcard either
one("if(hit(YOU.x,fy+1.7,YOU.z)||hit(YOU.x,fy+1.05,YOU.z))return false;","if(hit(YOU.x,fy+1.7,YOU.z)||hit(YOU.x,fy+1.05,YOU.z))return false;if(mocha.visible&&(G.x-YOU.x)*(G.x-YOU.x)+(G.z-YOU.z)*(G.z-YOU.z)<20)for(const u of [-.3,.3])if(hit(G.x+k*u,fy+1.25,G.z-s*u)||hit(G.x+k*u,fy+.65,G.z-s*u))return false;")
END="BOOT.done();// V20 speed: all is built, the clock may run"
one(END,"// ==== V23 CARD CORNER ====\n"+"\n".join(rd(*f.split('/')) for f in ['a-corner.js', 'b-scenes.js', 'c-line.js', 'd-break.js', 'e-shore.js'])+"\n// ==== V23 CARD CORNER END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 corner ok')
