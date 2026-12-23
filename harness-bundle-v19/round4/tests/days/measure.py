# python3 -I measure.py <rundir> [label]  -> the WONDER-3 accept numbers from a sim.js run (visits.jsonl + diary.jsonl)
import json,sys,re,statistics as st,collections as C,datetime as DT,zoneinfo
R=sys.argv[1];lab=sys.argv[2] if len(sys.argv)>2 else R
PT=zoneinfo.ZoneInfo('America/Los_Angeles')
V=[json.loads(l) for l in open(R+'/visits.jsonl') if l.strip()]
D={}
for l in open(R+'/diary.jsonl'):
    l=l.strip()
    if not l: continue
    e=json.loads(l);D[(e[0],e[1])]=e
D=sorted(D.values(),key=lambda e:e[0])
day=lambda t:DT.datetime.fromtimestamp(t/1000,PT).date()
t0=V[0]['st']['t'];d0=day(V[0]['st']['t']);dN=day(V[-1]['st']['t'])
D=[e for e in D if d0<=day(e[0])<=dN]
out=C.OrderedDict()
# ---- diary
SKIP={'Weather'}
def sents(x):
    return [re.sub(r'[^a-z ]','',s.lower()).strip() for s in re.split(r'(?<=[.!?])\s+|\s+\(|\)\s*',x) if len(re.sub(r'[^a-z]','',s))>=12]
seen=[];rep=0;n=0;repx=C.Counter();exact=0;seenx=[]
for e in D:
    if e[1] in SKIP: continue
    ss=sents(e[2]);n+=1;lim=e[0]-7*864e5
    seen=[q for q in seen if q[0]>=lim];seenx=[q for q in seenx if q[0]>=lim]
    S7=set(q[1] for q in seen)
    hit=[s for s in ss if s in S7]
    if hit: rep+=1;repx[hit[0][:70]]+=1
    tx=re.sub(r'\d+','#',e[2].lower())
    if tx in set(q[1] for q in seenx): exact+=1
    for s in ss: seen.append((e[0],s))
    seenx.append((e[0],tx))
days=(dN-d0).days+1
per=C.Counter(day(e[0]) for e in D)
out['diary lines a day (all tags, %d days)'%days]=round(len(D)/days,1)
out['diary lines repeating a sentence of the last 7 days']='%d of %d = %.1f%%'%(rep,n,100*rep/max(1,n))
out['diary lines exactly repeating a line of the last 7 days']='%.1f%%'%(100*exact/max(1,n))
bp=C.Counter(day(e[0]) for e in D if 'Best part of my day' in e[2])
out['"Best part of my day." most in one day / total']='%d / %d'%(max(bp.values()) if bp else 0,sum(bp.values()))
out['"Loved it." total']=sum(1 for e in D if 'Loved it.' in e[2])
out['top repeated sentences']=repx.most_common(12)
out['tags']=C.Counter(e[1] for e in D).most_common(14)
# ---- choices
CH=[c for v in V for c in v['d']['ch']]
moods=C.Counter(c[4] for c in CH)
out['choices']=len(CH)
out['moods at choices']=', '.join('%s %d%%'%(m,round(100*k/len(CH))) for m,k in moods.most_common())
wk=C.defaultdict(set)
for c in CH: wk[(day(c[0])-d0).days//7].add(c[4])
out['moods seen per week']=[len(wk[k]) for k in sorted(wk)]
for i,nm in enumerate(['energy','snack','social','fun','curious']):
    xs=[c[5+i] for c in CH if c[5+i]==c[5+i]]
    out['need '+nm+' median / lowest tenth / min']='%d / %d / %d'%(st.median(xs),sorted(xs)[len(xs)//10],min(xs))
dec=[c for c in CH if day(c[0]).month==12]
bk=[c for c in dec if '#bikeride' in c[2] or 'bike ride' in c[3] or 'biking' in c[3]]
out['December bike rides / choices']='%d / %d = %.1f%%'%(len(bk),len(dec),100*len(bk)/max(1,len(dec)))
out['December bike rides in rain after dark']=sum(1 for c in bk if c[12] and c[11] in('rain','drizzle'))
SP=[s for v in V for s in v['d']['sp']]
tom=sum(1 for s in SP if re.search(r'tomato(?! soup)',s[2].lower()) and day(s[0]).month==12)+sum(1 for e in D if re.search(r'tomato(?! soup)',e[2].lower()) and day(e[0]).month==12)
out['December tomato lines (speech + diary)']=tom
# ---- stays
STY=[s for v in V for s in v['d']['st']]
def cls(s):
    # the same classes as wsKind in the block; the lighthouse climb and the needle lift keep their own timers
    k=s[2]+' '+s[3];fx=s[4] or ''
    if re.match(r'(hang|ride|movie|ferry|sleep|trip|tripback|bench|benchjoin|shift|bikeride|jukebox|visitYou|visitNote|away|unpack|mkbuild|mkgather|calendar)$',fx) or re.match(r'(lighthouse|needle)\.',s[2]): return 'own timer ('+(fx or s[2].split('.')[0])+')'
    if fx=='job': return 'job'
    d=s[3]+' '+s[2].split('.')[1]
    if re.match(r'(mail|pettreat|groceries|phoneshop|bikeshop|decor|board|closet)$',fx) or (re.search(r'checking|getting popcorn|buying|trying on|smelling|mirror|pumping|asking|grabbing',d) and 'brows' not in d): return 'quick'
    if re.search(r'\bread|\btea\b|sipping|latte|window|watching|people-watching|couch|armchair|listening|booth|sitting|bench|nook|visiting|chatting|cuddling|bath|stargazing|nap|feeding|counting|warming|sledding|looking at a|finding|waiting|tradition',d): return 'sit/read/tea'
    if re.search(r'brows|digging|crates|stacks|racks|looking|shopping|thrift|admiring|walking|wander|floating|exploring|beachcomb|investigat|photos',d): return 'browse'
    if re.search(r'cook|paint|writ|draw|practic|play|mix|knit|bak|build|sort|sew|fix|scribbl|poem|chasing|wrapping|decorating',d): return 'make'
    return 'other (keeps its old length)'
g=C.defaultdict(list)
for s in STY: g[cls(s)].append(s[1]/1000)
for k,xs in sorted(g.items()): out['live stay %s: n, median s, min s, share >=120 s'%k]='%d, %d, %d, %d%%'%(len(xs),st.median(xs),min(xs),round(100*sum(1 for x in xs if x>=119)/len(xs)))
PL=[x for v in V for x in v['d'].get('pl',[])]
if PL:
    gp=C.defaultdict(list)
    for x in PL: gp[cls([x[0],0,x[1],x[2],x[3]])].append(x[4])
    for k,xs in sorted(gp.items()): out['planned live stay %s: n, median s, min s, share >=120 s'%k]='%d, %d, %d, %d%%'%(len(xs),st.median(xs),min(xs),round(100*sum(1 for x in xs if x>=119)/len(xs)))
out['coins earned / spent over the run']='%d / %d (end %d)'%(V[-1]['d']['cin'],V[-1]['d']['cout'],V[-1]['st']['coins'])
# ---- people
who=C.Counter(s[1] for s in SP)
out['NPC lines']=len(SP)
out['Wendell share of NPC lines']='%.0f%%'%(100*who['wendell']/max(1,len(SP)))
out['NPC lines by speaker']=who.most_common(8)
wl=C.Counter(s[2] for s in SP if s[1]=='wendell')
out['Wendell top lines']=wl.most_common(6)
CT=[c for v in V for c in v['d']['chat']]
out['pal chats / with news']='%d / %d'%(len(CT),sum(c[4] for c in CT))
fr=None
for v in V:
    b=v['st']['bonds'];ks=[k for k,p in b.items() if p>=160 and k not in('wendell','you')]
    if ks and fr is None: fr=(v['day']+1,ks)
out['second friend (160) first on day']=fr
out['bonds at end']=sorted(v for v in V[-1]['st']['bonds'].items())[:0] or sorted(V[-1]['st']['bonds'].items(),key=lambda x:-x[1])[:6]
# ---- interests
I=V[-1]['st']['I']
out['interests at end: top 6']=sorted(I.items(),key=lambda x:-x[1])[:6]
out['interests at the cap (>=13.9) / below zero']='%d / %d'%(sum(1 for x in I.values() if x>=13.9),sum(1 for x in I.values() if x<0))
tops=[];prev=None;chg=0
for v in V:
    if v['v']!=2: continue
    t3=tuple(sorted(k for k,_ in sorted(v['st']['I'].items(),key=lambda x:-x[1])[:3]))
    if prev and t3!=prev: chg+=1
    prev=t3
out['top three changed (day to day)']=chg
# ---- stories
W=[w for v in V for w in v['d'].get('ws',[])]
out['story events']=C.Counter(w[1] for w in W)
out['stories']=[w for w in W if w[1] in('start','end','lapse')][:40]
out['errors']=sum(len(v['errs'])+len(v['d']['err']) for v in V)
out['sys errors (SYS.n)']=V[-1]['st']['sysn']
out['save size end']=V[-1]['st']['size']
out['ws save bytes']=V[-1]['st']['ws']
print('==',lab)
for k,v in out.items(): print('%-60s %s'%(k,v))
