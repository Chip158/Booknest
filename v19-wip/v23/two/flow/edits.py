# python3 -I edits.py IN OUT : V23 layer "flow" (after all cards). Old lines that nobody else owns, each replaced exactly once; the own block goes directly before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('flow: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
rd=lambda *p:open(os.path.join(H,*p),encoding='utf8').read().strip()
# shifts whose work is still a brown screen are offered nowhere: not in chalk before the door, not by a letter. Who asks at the counter gets one, as before
one("if(!k||!SHG[k.id]||!byId[pid]||shiftOk(k.id))return false;","if(!k||SHG[k.id]!=='latte'||!byId[pid]||shiftOk(k.id))return false;")
one("const open=KEEPERS.filter(k=>Q12W[k.id]&&byId[k.shop]","const open=KEEPERS.filter(k=>Q12W[k.id]&&SHG[k.id]==='latte'&&byId[k.shop]")
a=s.index("  if(!open.length){q5Open({from:'rosalind',text:`welcome to the neighborhood");b=s.index("  const k=open[0],p=byId[k.shop],pay=",a)
s=s[:a]+"  if(!open.length){Q.wl=0;return false}\n"+s[b:]
# (the letters of all the others are gone: nobody could get them any more)
a=s.index("basil:'the record crates never sort themselves. if you have a minute");b=s.index("willa:'welcome to the street! the nursery needs pots",a);b=s.index("pippin:'welcome! the morning rush",b);s=s[:a]+s[b:]
one("and the crumbs are yours.',\n  luma:'welcome, little lamp. come wrap lanterns with me some evening. {pay} a shift, and the quiet is free.'};","and the crumbs are yours.'};")
# what the old paper needed (his mood in a sentence, the block "while you were away") and the first waiting room of the question cards: the one gate of flow.js does it now
a=s.index("const F6MOOD={giddy:");b=s.index("// the things worth doing now: {k (stable id",a);s=s[:a]+s[b:]
a=s.index("  let away=null;if(!o.noAway){const since=o.since||");b=s.index("  return{dk,how:f6How(),away,L,C}}",a);s=s[:a]+"  return{dk,how:'',away:null,L,C}}"+s[b+len("  return{dk,how:f6How(),away,L,C}}"):]
a=s.index("{const f=p21AskCard;p21AskCard=function(text,yes,no,on){const now=performance.now();if(!GLASK.test(String(text)))return f.apply(this,arguments);");b=s.index('// "while you were away" waits as well',a);s=s[:a]+s[b:]
one(",GLASK=/horns is standing|is ringing|gone warm/;",";")
one("glpTick(now);quietTick(now)}catch(e)","glpTick(now)}catch(e)")
# a tag that found no room is small for five seconds, not for one: it blinked between small and large while people moved past
one("t.st=now+1400;let ok=0;","t.st=now+(t.sq?5200:1400);let ok=0;")
# "What should we paint on your mailbox?" opened over the very first lamp of a new game (no test ever saw it: it stays away from robots). It waits until he stands in his own cabin and nobody else asks
one("&&!MD.next&&!popBusy()&&fsMay('md')&&","&&!MD.next&&!popBusy()&&fsMay('md')&&(!window.__FLW||__FLW.md())&&")
# he sings: the lens looks for the side from which no head stands before him, and a little from above
one("dist:4.9,pitch:.27,yaw:Math.PI+.16,range:[3,9],ease:3,lock:true})};","dist:5.3,pitch:.3,yaw:(()=>{let b=.16,m=1e9;for(const a of [.16,-.3,.5,-.62,.85]){const s=Math.sin(Math.PI+a),c=Math.cos(Math.PI+a);let v=Math.abs(a)*.25;for(const p of [...e.R,{x:G.x,z:G.z}]){const x=(p.gx!=null?p.gx:p.x)-M.x,z=(p.gz!=null?p.gz:p.z)-M.z,l=x*s+z*c,q=Math.abs(x*c-z*s);if(l>.5&&l<6.3&&q<.8)v+=1.1-q}if(v<m){m=v;b=a}}/* and who stands in between with his umbrella makes room, a step to the side */const s=Math.sin(Math.PI+b),c=Math.cos(Math.PI+b);for(const p of e.R)if(p.gx!=null){const x=p.gx-M.x,z=p.gz-M.z,l=x*s+z*c,u=x*c-z*s,q=1.5-Math.abs(u);if(l>.5&&l<6.6&&q>0){const k=u<0?-q:q;p.gx+=c*k;p.gz-=s*k;p.arrv=0;p.gn=false;p.gt=0}}return Math.PI+b})(),range:[3,9],ease:3,lock:true})};")
# the paper of the day: at most three short lines (the old one had five blocks)
a=s.index("function f6Render(r){");b=s.index("function f6Close(){",a);s=s[:a]+rd('today.js')+"\n"+s[b:]
# dead bodies: these functions are written anew further down and nobody ever took the old one along (looked up one by one); only the empty name stays. 7 KB
import re
def dead(n):
    global s
    L=[m for m in re.finditer(r'^(?:async )?function '+n+r'\(',s,re.M)]
    if len(L)!=1 or not re.search(r'(?<![\w.])'+n+r'=(?:function|\()',s[L[0].end():]):print('flow: kept',n);return
    i=s.index('{',s.index(')',L[0].end()));d=0;j=i
    while True:
        if s[j]=='{':d+=1
        elif s[j]=='}':
            d-=1
            if d==0:break
        j+=1
    if s[j+1] not in '\n/;':print('flow: kept',n,repr(s[j+1:j+20]));return
    s=s[:i]+'{}'+s[j+1:]
# and functions nobody calls at all: their name stands once in the whole page
def gone(n):
    global s
    if len(re.findall(r'(?<![\w$])'+n+r'(?![\w$])',s))!=1:print('flow: kept',n);return
    m=re.search(r'^(?:async )?function '+n+r'\(',s,re.M)
    if not m:return
    i=s.index('{',s.index(')',m.end()));d=0;j=i
    while True:
        if s[j]=='{':d+=1
        elif s[j]=='}':
            d-=1
            if d==0:break
        j+=1
    s=s[:m.start()]+s[j+1:]
for n in 'lzMusX lzThought neighborHouse rmCrate rsCased lzNew f13Lc h1Tuft b36Cat thPump nestRoomIx'.split():gone(n)
for n in 'tToss tTossFrame thoughtEntry tkHit p21Print lzMuse mdTap b41MoonPath fmMdReaim fwSpawn fwBurst fwLaunch fwFrame shcCut'.split():dead(n)
# a sentence of his diary was cut after an initial ("i asked wendell about e. true story"): such a stump he keeps to himself
one("|new goal|hobby| again$|\u2026$|\\($|[:;,]$/.test(l))","|new goal|hobby| again$|\u2026$|\\($|[:;,]$| .\\.?$/.test(l))")
# an old fault of the hug: he sees you within 13 units, something stands between you, no hug begins, and yet the rest of the hug ran on with no start time (HG.T0 undefined): he was put back to his place every frame until you moved
one("  HG.t+=dt;if(T-HG.T0>9||","  if(!HG.ph)return;HG.t+=dt;if(T-HG.T0>9||")
END="BOOT.done();// V20 speed: all is built, the clock may run"
one(END,"\n".join(rd(f) for f in ['flow.js','evening.js'] if os.path.exists(os.path.join(H,f)))+"\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 flow ok')
