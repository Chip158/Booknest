# python3 -I edits.py IN OUT : V23 card "hands". Every old line is replaced exactly once; the own block goes directly before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('hands: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
# from text a up to (not with) text b, each of them once: replaced by c
def cut(a,b,c=''):
    global s
    i=s.find(a)
    if i<0 or s.count(a)!=1:raise SystemExit('hands: NOT ONCE (%d): %s'%(s.count(a),a[:140]))
    j=s.find(b,i)
    if j<0:raise SystemExit('hands: no end: '+b[:140])
    s=s[:i]+c+s[j:]
rd=lambda *p:open(os.path.join(H,*p),encoding='utf8').read().strip()
# the chip "Gus's rod" stood on every metre of every dock: now the tag hangs on a rod that really leans there (block below)
one("""  if(wk&&YOU.x<-50&&fishEdge())h+=y.gear&1?'<button data-a="fish">🎣 fish here</button>':'<button data-a="rod">🎣 Gus\\'s rod · 8 🪙</button>';\n""","")
one("'No rod yet: Gus sells one for 8 🪙'","'No rod yet. One of Gus\\'s leans on every pier'")
# while Mocha is on a journey the trees, roofs and posts before the lens still step aside for him who walks at home
one("live=!IN.on&&G.mode!=='trip'&&!FL.off;","live=!IN.on&&(you||G.mode!=='trip')&&!FL.off;")
# the old fishing with the ring and the bar on the glass: nobody can come to it any more (fishCast is the rod below), so it goes out of the page
cut("function fishOv(){if(NAT.ov)","const B35CD=new THREE.Vector3();")
cut("// once per cast: a ring centre (ring up to ~86 px radius)","function fishHint(t){","function fishCast(){}\n")
cut("function fishHint(t){","function fishLand(){","function fishHint(){}\n")
cut("function fishLose(why){","function fishEnd(){")
cut("function fishCard(c){const F=NAT.fi,again","// ---------- the crab pot (S.you.crab","function fishCard(){}\n")
one("  fishFrame(dt)}catch(e){if(!NAT.err)","  }catch(e){if(!NAT.err)")
one("  fishBite:o=>fishBite(o),fishTap:()=>{fishDown(performance.now());return NAT.fi?{ph:NAT.fi.ph}:null},","  ")
cut("#b35fish{position:fixed;inset:0;","body.b35fishing #b35chip{visibility:hidden}")
cut("const I5KEEP=new Set(['status'","// (6) late objects compile at boot (PREWARM)")
cut("// ---------- fishing: under the new camera the float hung in the sky","// ---------- the cinema: he sat down before a closed curtain")
END="BOOT.done();// V20 speed: all is built, the clock may run"
one(END,"// ==== V23 CARD HANDS ====\n"+"\n".join(rd(*f.split('/')) for f in ['src/1-snow.js', 'src/2-fish.js'])+"\n// ==== V23 CARD HANDS END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 hands ok')
