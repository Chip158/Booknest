# python3 -I dump.py <rundir> [fromDate] [toDate] : everything written and said, in time order (diary D, speech S, pal chat C, story W)
import json,sys,datetime as DT,zoneinfo
PT=zoneinfo.ZoneInfo('America/Los_Angeles');R=sys.argv[1];a=sys.argv[2] if len(sys.argv)>2 else '0000';b=sys.argv[3] if len(sys.argv)>3 else '9999'
f=lambda t:DT.datetime.fromtimestamp(t/1000,PT)
ev=[]
D={}
for l in open(R+'/diary.jsonl'):
    l=l.strip()
    if l: e=json.loads(l);D[(e[0],e[1])]=e
for e in D.values(): ev.append((e[0],'D',e[1]+': '+e[2]))
for l in open(R+'/visits.jsonl'):
    v=json.loads(l)
    for s in v['d']['sp']: ev.append((s[0],'S',s[1]+': '+s[2]))
    for s in v['d'].get('ms',[]): ev.append((s[0],'M','mocha: '+s[2]))
    for c in v['d']['chat']: ev.append((c[0],'C',c[1]+'/'+c[2]+(' NEWS' if c[4] else '')+': '+' | '.join(c[3])))
    for w in v['d'].get('ws',[]):
        if w[1] not in('skip','avail'): ev.append((w[0],'W',str(w[1])+' '+str(w[2])))
ev.sort()
for t,k,x in ev:
    d=f(t)
    if a<=d.strftime('%Y-%m-%d')<=b: print(d.strftime('%m-%d %a %H:%M'),k,x)
