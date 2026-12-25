# V22 FIX2 MORN2: python3 -I edits.py IN OUT (on J/town2.html; block.js beside it)
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:
        print('MORN2 NOT',n,a[:120]);sys.exit(1)
    s=s.replace(a,b)
# 2 with you awake at home he may come as soon as he is up himself (before: not before half past seven); while you sleep the hours away he does not come without you
one("const d=t-ylMorn(t);return d>=2.5*36e5&&d<8*36e5}","const d=t-ylMorn(t),h=window.__mn2&&__mn2.here();return d>=(h?.75:2.5)*36e5&&(d<8*36e5||h&&__mn2.day(t))}")
# 2b the first time he opens the game after presents came may be at two in the afternoon, or the day after: he wakes up by the tree all the same, as long as nothing was opened
one("ylHas(YLB.woke)||t-ylMorn(t)>7*36e5||t<ylMorn(t))return false;","ylHas(YLB.woke)||t-ylMorn(t)>7*36e5&&!(window.__mn2&&__mn2.late(t))||t<ylMorn(t))return false;")
one("toast(ylMD(Date.now())===1225?'🎄 Christmas morning. The fire is going, and it snowed':","toast(window.__mn2&&__mn2.hi()||(ylMD(Date.now())===1225?'🎄 Christmas morning. The fire is going, and it snowed':")
one("'🎄 Good morning. The fire is going, and there is something under the tree')}catch(e){}},3200)}","'🎄 Good morning. The fire is going, and there is something under the tree'))}catch(e){}},3200)}")
one("function ylCands(at){const L=[];if(!ylAfter(at)||S.trip)return L;","function ylCands(at){const L=[];if(!ylAfter(at)||S.trip)return L;if((isQuiet||Math.abs(at-Date.now())>6e4)&&ylWakeOk(Date.now()))return L;")
one("a.at=[40,67.4];a.doing='bringing you a present';a.xm=1;L.push(a)}","a.at=[40,67.4];a.doing='bringing you a present';a.xm=1;window.__mn2&&__mn2.doing(a);L.push(a)}")
# 2c in a furnished cabin the fir stands in another corner: the first look, and the place where he wakes, go there (it was a picture of an empty corner, and Mocha waited at a tree nobody saw)
one("const m=ylL(st[0]<0?-2.95:1.2,-2);CAM.push('ylwake'","const R=st[0]>0&&st[1]>0,m=ylL(st[0]<0?-2.95:R?st[0]-1.6:1.2,R?st[1]-1.3:-2);CAM.push('ylwake'")
one("YLX.woke=T;const q=ylL(-1.45,.1);YS.spawn=1;","YLX.woke=T;const q=window.__mn2?__mn2.bed():ylL(-1.45,.1);YS.spawn=1;")
one(":[t[0]-1.75,t[1]+.5]}",":[t[0]-1.75,Math.min(2.2,t[1]+.5)]}")
one("let sg=q.x<m.x?1:-1;","let sg=q.x<m.x?1:-1;{const k=(m.x-q.x)*(m.z-q.z);if(Math.abs(k)>.15)sg=-Math.sign(k)/* from the side on which nobody stands before the other */}")
# 3 the long one is in his arms or under the tree, never both
one("if(a.xm===1&&VY.on&&VY.a===a&&VY.ph==='look'&&!ylHas(YLB.here)){","if(a.xm===1&&VY.on&&VY.a===a&&VY.ph==='look'&&!ylHas(YLB.here)&&!(window.__mn2&&__mn2.hold())){if(YLX.m.car)YLX.m.car.visible=false;")
# 4 the knock: it waits for the end of the first look at the tree; a thumb on the stick walks him towards the door inside the picture instead of ending it; and who comes in a little later still gets the picture of the two at the tree
one("function xcTick(dt){const a=xa();\n","function xcTick(dt){const a=xa();\n if(!XC.ph&&a&&a.xm===1&&!XM().u&&VY.ph==='look'&&XC.b!==a&&ylHome()&&IN.ph==='idle'&&Math.hypot(G.x-YOU.x,G.z-YOU.z)<3.2&&STICK.id===null&&YOU.moving<.05&&!YLX.s&&!TK.open&&!KR.on&&!DECO.on&&!YOU.seat&&!popBusy()){XC.a=a;XC.n++;xcTwo();return}\n")
one("if(!a||VY.ph!=='knock'||XC.a===a||!ylHome()","if(!a||VY.ph!=='knock'||XC.a===a||YLX.wc!=null||!ylHome()")
one("XC.ph='door';XC.t=0;XC.dr=0;XC.n++;","XC.ph='door';XC.t=0;XC.pu=0;XC.dr=0;XC.n++;")
one("if(go||!a||!ylHome()||TK.open||XC.t>16||YLX.s||KR.on){xcOff();return}","if(go&&(XC.pu=(XC.pu||0)+dt)>4.5||!a||!ylHome()||TK.open||XC.t>16||VY.ph==='torock'||YLX.s||KR.on){xcOff();return}")
one("const w=ylL(mx+(YLX.tw?.85*Math.sign(","const sp=Math.hypot(q.x-m.x,q.z-m.z),w=ylL(mx+(YLX.tw?.85*clamp(2.1-sp,.2,1)*Math.sign(")
one("tz:w.z,dist:6.9,pitch:.25,","tz:w.z,dist:6.9+clamp(sp-1.2,0,2.5)*1.3,pitch:.25,")
one("function xcTwo(){XC.ph='two';","function xcTwo(){if(Math.hypot(G.x-YOU.x,G.z-YOU.z)>3.4){xcOff();return}XC.ph='two';XC.b=VY.a;")
# 5 the small ghost at the edge: while he carries it he is not "at his house"
one("s=G.mode==='trip'?'away on a trip':b?(a===b?","s=G.mode==='trip'?'away on a trip':G.act&&G.act.xm===1&&G.mode==='travel'&&!XM().u?'on his way to you':b?(a===b?")
# 5b watching Mocha inside your cabin showed only its roof: in this function a later "const G" hides the ghost's own G, so it stopped at its first line every time
one("sj=IN.who==='mocha'?G:YOU","sj=IN.who==='mocha'?mocha.position:YOU")
# 6 the Today card: the horns behind the mailbox are news until you two have met there
one("if(md===1225&&h>=5.9&&h<11.8)return['morn',","if(md===1225&&h>=5.9&&h<11.8&&(K.ev.morn|0)!==KRLY(now))return['morn',")
blk=open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'block.js'),encoding='utf8').read().rstrip('\n')
i=s.rindex('BOOT.done();')
j=s.rindex('\n',0,i)+1
s=s[:j]+blk+'\n'+s[j:]
open(sys.argv[2],'w',encoding='utf8').write(s);print('morn2 ok')
