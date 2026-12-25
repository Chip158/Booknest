# python3 -I edits.py IN OUT : repairs of the area "play" (ice, arcade, cups, tram, hand in hand, evenings). Small exact replacements + one block before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:print('NOT',n,a[:110]);sys.exit(1)
    s=s.replace(a,b)
# --- ice (V22 ICE)
one("try{talkClose(true)}catch(e){}const yw=camS.yaw,cy=","try{talkClose(true)}catch(e){}const yw=SK.upr?SK.upr(fig,L):camS.yaw,cy=")
one("if(u>a-4&&u<b+4&&v>c-4&&v<d+4){","const g=Math.max(Math.max(b,u)-Math.min(a,u),Math.max(d,v)-Math.min(c,v))<12.5?9:4;if(u>a-g&&u<b+g&&v>c-g&&v<d+g){")
one("dist:clamp(D0/fk,5,46),pitch:1.44,","dist:clamp(D0/fk,5,46),pitch:1.30,")
one("p21Card(n[0]+(first?'!':''),n[1]);try{sfx('skding'","SK.card?SK.card(f,n,first):p21Card(n[0]+(first?'!':''),n[1]);try{sfx('skding'")
one("function tell(f,L){crowd(f);const n=SAYF[f]","function tell(f,L){if(SK.rep&&SK.rep(f,L))return;SK.mo&&SK.mo(f)||crowd(f);const n=SAYF[f]")
one("if(!h||T-h.n<(RANK[h.q.k]>3?.45:1.5))return;","if(!h||T-h.n<(RANK[h.q.k]>3?.45:1.5)||T-(SK.tl||-9)<2.8)return;")
one("m=Math.min(3.2,Math.max(0,e-2.4))*(e<12?1:0);LP[0]+=(ex/e*m-LP[0])*Math.min(1,dt*.8);LP[1]+=(ez/e*m-LP[1])*Math.min(1,dt*.8)}else","m=Math.min(3.2,Math.max(0,e-2.4))*(e<12?1:0);if(SK.wm)SK.wm(LP,cx,cz,dt);else{LP[0]+=(ex/e*m-LP[0])*Math.min(1,dt*.8);LP[1]+=(ez/e*m-LP[1])*Math.min(1,dt*.8)}}else")
one("let x=cx+Math.cos(a)*2.1+Math.sin(a*.37)*.8,z=cz+Math.sin(a)*1.7;{const q=stuck(","let x=cx+(Math.cos(a)*2.1+Math.sin(a*.37)*.8)*(SK.lr||1),z=cz+Math.sin(a)*1.7*(SK.lr||1);{if(SK.of_){const o=SK.of_(x,z);x=o[0];z=o[1]}const q=stuck(")
one("for(const i of [0,1]){const d=i?1:-1,sw=Math.sin(ph+i*Math.PI)*.95*go;","if(SK.up_)SK.up_(u,s,dt);for(const i of [0,1]){const d=i?1:-1,sw=Math.sin(ph+i*Math.PI)*.95*go;")
# --- the kite of the child by the lake flew in front of the lens of whoever skated (V22 CROWD)
one("k.set(p.x+4.2+Math.sin(t*.42)*2.4,p.g.position.y+8.2+Math.sin(t*.7)*1.1,p.z-5.5+Math.cos(t*.5)*1.6)","const w=PX.kw=(PX.kw||0)+((document.body.classList.contains('skon')?1:0)-(PX.kw||0))*Math.min(1,(dt||0)*.9);k.set(p.x+4.2-11*w+Math.sin(t*.42)*2.4,p.g.position.y+8.2+w+Math.sin(t*.7)*1.1,p.z-5.5+8*w+Math.cos(t*.5)*1.6)")
# --- Fish Ladder: two flags on one step, two shouts at once (V22 LADDER)
one("const l=x<W/2,fx=l?x+p.w+3:x-p.w-4;R(fx,y-15,1,15,WH);R(l?fx+1:fx-tw(f[0])-3,y-16,tw(f[0])+3,9,f[2]);tx(f[0],l?fx+3:fx-tw(f[0])-1,y-15,INK)","const l=x<W/2,fx=l?x+p.w+3:x-p.w-4,u=10*G.flags.filter(g=>g[1]===i).indexOf(f);R(fx,y-15-u,1,15+u,WH);R(l?fx+1:fx-tw(f[0])-3,y-16-u,tw(f[0])+3,9,f[2]);tx(f[0],l?fx+3:fx-tw(f[0])-1,y-15-u,INK)")
one("for(const f of G.flags)if(G.n>f[1]&&!G.passed[f[0]]&&f[1]>0){G.passed[f[0]]=1;pop('PASSED '+f[0]+'!',W/2,G.P[G.n].y-30,PK);say('pass')}","let pj=0;for(const f of G.flags)if(G.n>f[1]&&!G.passed[f[0]]&&f[1]>0){G.passed[f[0]]=1;pop('PASSED '+f[0]+'!',W/2,G.P[G.n].y-30-10*pj,PK);if(!pj++)say('pass')}")
# --- the tram never came to a stop where he waited with the lens across the street (V22 CROWD, tram)
one("(over()||!cuts(0,Math.abs(STOPS[next()][0]-TR.x)))","(over()||TR.t<-6||TR.wy&&TR.wy()||!cuts(0,Math.abs(STOPS[next()][0]-TR.x)))")
one("b=block()||(cuts(0,1.6+TR.v*TR.v*.25)&&!over()?3:0);","c3=cuts(0,1.6+TR.v*TR.v*.25)&&!over()?1:0,b=(TR.vw=c3?(TR.vw||0)+dt:0,block()||(c3&&!(TR.wy&&TR.wy())&&TR.vw<(Math.abs(camera.position.z)<2.2?25:8)?3:0));")
# --- the ride: nine seconds from behind, then his face and the street gliding away behind it; the photo is taken there
one("C.lookAt(VL);if(!TR.lk){TR.lk=1}","if(TR.fv)TR.fv(C,VL,dt,d,e,q);C.lookAt(VL);if(!TR.lk){TR.lk=1}")
one("if(!TR.shot&&TR.rt>11&&TR.v>3.5&&cr<.08)shot()","if(!TR.shot&&TR.rt>(TR.fv?6:11)&&TR.v>3.2&&cr<.08&&(!TR.fv||TR.fk>.985))shot()")
# --- Krampus told the news about himself ("somebody with horns has been living in the red caboose. rowan says he is very polite")
one("'i').test(n[2])&&(nHas(n[4],ba)||nHas(n[4],bb)||pop(n[4])>=5))","'i').test(n[2])&&!(/krampus/.test(key)&&/horns/i.test(n[2]))&&(nHas(n[4],ba)||nHas(n[4],bb)||pop(n[4])>=5))")
# --- fishing: a tenth of a second was too strict for a thumb
one("if(Math.abs(d)<=100){F.ph='reel'","if(Math.abs(d)<=190){F.ph='reel'")
one("else if(now>F.meet+100)fishLose(","else if(now>F.meet+200)fishLose(")
B=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'block.js'),encoding='utf8').read()
i=s.rindex("BOOT.done();");s=s[:i]+B+s[i:]
open(sys.argv[2],'w',encoding='utf8').write(s);print('play ok')
