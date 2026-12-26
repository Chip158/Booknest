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
# another film every day: the old choice showed the same one three evenings running (six of them take turns; card "with", seventh round)
one("FRO.film=()=>{try{const L=FILMS;","FRO.film=()=>{try{const L=[3,7,0,5,2,1],d=new Date(),n=Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%6;return FILMS[L[(n+5)%6]].title}catch(e){}try{const L=FILMS;")
# whoever sits down in the cinema: seven.js has the film, the lens and the light now
one("const seat=YOU.seat&&YOU.seat.s&&YOU.seat.s.p==='cinema'?YOU.seat.s:null;","if(window.__FLW&&__FLW.cin)return;const seat=YOU.seat&&YOU.seat.s&&YOU.seat.s.p==='cinema'?YOU.seat.s:null;")
# a shift with him (seven.js): he is the fourth guest, with his own body and his own words; the coins are remembered
one("function guest(id){const L0=mnLook(id);","function guest(id){const L0=id==='mocha'?0:mnLook(id);")
one("const s=fav?`<em>","const s=q.say?q.say(k,nm):fav?`<em>")
# on a tablet the saucer covered the mouth of the guest
one("R=LTE.R=tall?Math.min(W*.355,H*.21)","R=LTE.R=tall?Math.min(W*.355,H*(W>600?.168:.21))")
one("if(r&&r.ok&&r.pay)s=`three cups, three smiles~ <em>","if(r&&r.ok&&r.pay)LTE.pay=r.pay,s=`${LTE.Q.length>3?'four cups, and nearly four smiles':'three cups, three smiles'}~ <em>")
# on a tablet there is only one old button, and it liked "Talk to Mocha" better than the hand he holds out: nobody could take it
one("POP.pk==='v21'||A.id.startsWith('salmon'))","POP.pk==='v21'||A.id==='hh'&&HH.inv||A.id.startsWith('salmon'))")
# hand in hand: Mocha is nearly twice as wide as you, so the middle between the two is not the middle of the picture (his face was cut by the edge whenever he walked on the right)
one("return HH.cv.set((YOU.x+G.x)/2,f+1.12,(YOU.z+G.z)/2)},dist:hhDist()","return HH.cv.set(YOU.x*.37+G.x*.63+(HH.oX||0),f+1.12,YOU.z*.37+G.z*.63+(HH.oZ||0))},dist:hhDist()")
# (the six who sit in the cinema on Friday: seven.js asks who has which seat)
one("const C=WD_.C={on:0,q:[],K:[],","const C=window.__fn=WD_.C={on:0,q:[],K:[],")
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
# the first touch on the wandering picture only wakes the screen. But when it lies on a button one can see, it means the button (he read "Light the first lamp", pressed it, and nothing happened)
one("if(E.rest.on&&!E.rest.seat){try{eySnap()}catch(x){}eyRestOff();E.woke=performance.now();P.eat={id:e.pointerId,x:e.clientX,y:e.clientY,t:E.woke};eyKeep()}","if(E.rest.on&&!E.rest.seat){const b=e.target&&e.target.closest&&e.target.closest('button,a,[role=button]');if(!b)try{eySnap()}catch(x){}eyRestOff();E.woke=performance.now();if(!b){P.eat={id:e.pointerId,x:e.clientX,y:e.clientY,t:E.woke};eyKeep()}}")
# a tag that had shrunk to its small picture grows again as soon as there is room beside his body, not only when the whole street is free
one("if(t.sq&&tagPut(TGO,t.fw,40,own,0)){","if(t.sq&&(tagPut(TGO,t.fw,40,own,0)||(TAG.thin=1,ok=tagPut(TGO,t.fw,40,own,0),TAG.thin=0,ok))){")
# a tag that finds no room at all lies beside the ring of the thumb, not on it
one("if(!ok){TAGR[0]=innerWidth/2;TAGR[1]=TAG.fy||innerHeight*.76;TAGR[2]=''}","if(!ok){TAGR[0]=Math.max(innerWidth/2,Math.min(innerWidth-t.w/2-9,154+t.w/2));TAGR[1]=TAG.fy||innerHeight*.76;TAGR[2]=''}")
# one place for the choice of a sentence: flow (more.js) puts a memory in front of it
one("const pick=a=>a[Math.floor(Math.random()*a.length)];","let pickM=null;const pick=a=>pickM&&pickM(a)||a[Math.floor(Math.random()*a.length)];")
# while he walks with you, or to the place he has just named, a secret place he passes does not turn him round ("whoa... what is this place?!" sixty metres away, and he was gone)
one("for(const p of PLACES)if(p.secret&&!known(p)&&Math.hypot(G.x-p.x","for(const p of PLACES)if(p.secret&&!known(p)&&!(window.__FLW&&(HH.on||G.act&&G.act.flw||__FLW.eve&&__FLW.eve()))&&Math.hypot(G.x-p.x")
one("const FMOUT=/^(park|","const FMOUT=/^(plane|park|")
# in a shop the price tag over a chair was "in the way" of his speech bubble, so Mocha was never heard there. Now the tag makes room (more.js), not the words
one("for(const e of [SHOP.tagEl,$('#toast')])if(e&&","for(const e of [$('#toast')])if(e&&")
# he holds out his hand in a narrow place (the small dock between the houses of Otter Row): the lens comes nearer instead of standing in the wall
one("k=hhSee(I.y);e.dist+=(Math.max(5,D*k)-e.dist)","k=hhSee(I.y);e.dist+=((D*k>3.3?Math.max(5.2,D*k):3.4)-e.dist)")
# the whole page "The Drizzle Dispatch" came by itself a minute after the start whenever he had tapped anything in that second: mostly it was "Light the first lamp", and the page lay over the whole evening. Only his own diary opens it now; else its first line goes into the bag
one("  el.classList.remove('hidden');el.querySelector('.b29x').onclick=()=>el.classList.add('hidden');$('#b29go').onclick","  if(document.body.classList.contains('panelOpen'))el.classList.remove('hidden');else try{__FLW.bag('\U0001F4F0 '+f6One(hl.text))}catch(e){}el.querySelector('.b29x').onclick=()=>el.classList.add('hidden');$('#b29go').onclick")
# one time in five he drifts a few steps before he chooses something new. Not while he has a wish he has not told you yet: he looked at you, turned round and was gone
one("if(Math.random()<.2&&!isNight())goPoint(","if(Math.random()<.2&&!isNight()&&!(window.__FLW&&__FLW.wish&&!__FLW.wish.done))goPoint(")
# he asks "come with me?" and one sees the back of a white sheet: when his way leads straight away from you the shortest turn to you flips between left and right, and the mean of both is: he looks away. Now he keeps to the side he has begun with, and turns a little more to the lens
one("HH.inv&&d<5?hhToCam(G.x,G.z,y0,.3,.4):0)-G.yaw;let a=Math.atan2(Math.sin(y),Math.cos(y));a=clamp(a,-want,want);","HH.inv&&d<5?hhToCam(G.x,G.z,y0,.5,.8):0)-G.yaw;let a=Math.atan2(Math.sin(y),Math.cos(y));if(want>2.3){if(Math.abs(a)>1.9&&a*(HH.lk||0)<0)a+=a<0?6.28319:-6.28319;want=4}a=clamp(a,-want,want);")
# and both of them whole in the picture of a narrow phone (Mocha is the wider one: his side was cut off)
one("const e=CAM.cur,D=clamp(4.6+d*.6,5.6,8.5)","const e=CAM.cur,D=clamp(5.1+d*.6,6.1,8.8)")
one("I.t<.25)return;\n  HH.cv=HH.cv||new THREE.Vector3();HH.cv.set((YOU.x+G.x)/2,navFloor(YOU.x,YOU.z)+1.12,(YOU.z+G.z)/2);","I.t<.25)return;\n  HH.cv=HH.cv||new THREE.Vector3();HH.cv.set(YOU.x*.4+G.x*.6,navFloor(YOU.x,YOU.z)+1.12,YOU.z*.4+G.z*.6);")
# the picture that wanders while nobody touches the screen took places where Mocha, who is wide, stood right before him (seen for minutes in the last hour before midnight)
one("||t>0&&t<l-.4&&Math.abs(a*uz-b*ux)<(t>l-2.4?.8:1.4)/* who stands beside him may stay */)return true}","||t>0&&(L[i+2]>1?Math.hypot(L[i]-YOU.x,L[i+1]-YOU.z)<4.5&&Math.abs(a*uz-b*ux)>2/* and not outside of a narrow picture */||t<l+4&&Math.abs(a*uz-b*ux)<Math.hypot(L[i]-YOU.x,L[i+1]-YOU.z)*(t>l-.4?.66:.93)&&Math.abs(a*uz-b*ux)<(t>l-.4?.9:1.3):t<l-.4&&Math.abs(a*uz-b*ux)<(t>l-2.4?.8:1.4))/* who stands beside him may stay; Mocha neither before nor behind him */)return true}")
# and Mocha was never in that list at all (the list of figures does not hold him), so the rule for him had no effect
# the wandering picture: with him beside you the middle between the two of you is the middle of the picture (one part of him was cut off by the edge)
one("const sx=(side>=0?-1:1)*(i&1?.8:1.05);if(eyLane(","let sx=(side>=0?-1:1)*(i&1?.8:1.05);{const mx=G.x-x,mz=G.z-z;if(mocha.visible&&mx*mx+mz*mz<20)sx=clamp((mx*Math.cos(a)-mz*Math.sin(a))*.55,-1.3,1.3)}if(eyLane(")
one("const R=E.rest;if(R.k>.001){tx+=c*R.sx*R.k;tz+=-s*R.sx*R.k}","const R=E.rest;if(R.k>.001){tx+=c*R.sx*R.k;tz+=-s*R.sx*R.k}const q=(window.__FLW&&__FLW.pr||0)*(1-R.k);if(q>.001){const v=clamp(((G.x-YOU.x)*c-(G.z-YOU.z)*s)*.5,-1,1)*q;tx+=c*v;tz-=s*v}const w=window.__LMP&&__LMP.sx||0;if(w){/* (while the lamp waits: card lamp) */tx+=c*w;tz-=s*w}")
one("L.push(e[12],e[14],r.id==='mocha'?2:1)}\n","L.push(e[12],e[14],r.id==='mocha'?2:1)}if(mocha.visible&&!IN.on&&Math.abs(G.x-YOU.x)<40&&Math.abs(G.z-YOU.z)<40)L.push(G.x,G.z,2);\n")
# an old fault of the hug: he sees you within 13 units, something stands between you, no hug begins, and yet the rest of the hug ran on with no start time (HG.T0 undefined): he was put back to his place every frame until you moved
one("  HG.t+=dt;if(T-HG.T0>9||","  if(!HG.ph)return;HG.t+=dt;if(T-HG.T0>9||")
# hand in hand: the lens flew so near for a second that only Mocha or a wall was in the picture (what stands there is cut away anyway), and it goes round quicker when one of them covers the other
one("const mn=HH.bad<1.2?3.3:4.7;","const mn=HH.bad<1.2?4.4:4.9;")
one("HH.vn!=null&&HH.vn<.05||HH.bad>.05?2.8:1)","HH.vn!=null&&HH.vn<.35||HH.bad>.05?3:1)")
# his outstretched hand floated a whole step away from his sheet
one("q=1.16+.05*Math.sin(T*4.4)","q=.82+.04*Math.sin(T*4.4)")
# the paper of the day at eleven in the morning: "Fresh snow tonight"
one("'Fresh snow tonight, and nobody has touched it.","'Fresh snow, and nobody has touched it.")
# from the wheel one saw half a picture of grey sky: the lens looks a little further down, at the town
one("l.set(-28+Math.sin(R.t*.05)*14,1+top*2,","l.set(-28+Math.sin(R.t*.05)*14,-7,")
# hand in hand, seen from the side: side by side means one before the other. Then one of them walks a step ahead (whoever is ahead already), as two do who pull each other along
one("P=q=>[G.x+c*q*HH.off+s*.05,G.z-s*q*HH.off+c*.05]","P=q=>{const w=HH.w6||0,o=HH.off*(1-.4*Math.abs(w)),f=.05+w*1.05;return[G.x+c*q*o+s*f,G.z-s*q*o+c*f]}")
END="BOOT.done();// V20 speed: all is built, the clock may run"
one(END,"\n".join(rd(f) for f in ['flow.js','evening.js','more.js','four.js','five.js','six.js','seven.js','eight.js','nine.js','ten.js'] if os.path.exists(os.path.join(H,f)))+"\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 flow ok')
