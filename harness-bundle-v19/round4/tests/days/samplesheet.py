# python3 -I samplesheet.py <before run> <after run> <out.html> : overheard chats, Wendell's lines on one day, and one story as it happened (from the sim logs)
import json,sys,html,re,datetime as DT,zoneinfo,collections as C
PT=zoneinfo.ZoneInfo('America/Los_Angeles')
def V(r): return [json.loads(l) for l in open(r+'/visits.jsonl') if l.strip()]
def Dd(r):
    D={}
    for l in open(r+'/diary.jsonl'):
        l=l.strip()
        if l: e=json.loads(l);D[(e[0],e[1])]=e
    return sorted(D.values(),key=lambda e:e[0])
tm=lambda t:DT.datetime.fromtimestamp(t/1000,PT)
B,A=V(sys.argv[1]),V(sys.argv[2]);DA=Dd(sys.argv[2])
H=['<!doctype html><meta charset=utf-8><style>body{margin:0;background:#efe6d4;font:14px/1.45 Georgia,serif;color:#3a2f26}h1{font:600 22px system-ui;margin:18px 24px 6px}h2{font:600 16px system-ui;margin:4px 0 8px;color:#7a5a3a}',
 '.g{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:0 24px 18px}.box{background:#fbf6ea;border:1px solid #d8c9ad;border-radius:8px;padding:10px 14px}.chat{margin:0 0 10px}.who{font:600 12px system-ui;color:#8a6f52}.n{font:11px system-ui;background:#cfe6c8;border-radius:4px;padding:0 4px;margin-left:6px}',
 '.l{margin:1px 0}.t{font:12px ui-monospace,monospace;color:#9a8a76;margin-right:6px}.k{font:13px system-ui;color:#6b5a48;margin:0 24px 10px}.st{font:600 12px system-ui;color:#7a5a3a}</style>']
H.append('<h1>WONDER-3 samples: what the town says, and a story as it happened</h1><p class=k>From the 34-day simulations (3 visits a day of 4 minutes). Left: base copy. Right: WONDER-3. Green tag = the chat opens with a real item from the town news.</p><div class=g>')
for lab,X in (('before',B),('after',A)):
    ch=[c for v in X for c in v['d']['chat']];seen=set();pick=[]
    for c in ch:
        k=(c[1],c[2],' '.join(c[3]))
        if k in seen: continue
        seen.add(k);pick.append(c)
    news=[c for c in pick if c[4]];rest=[c for c in pick if not c[4]]
    sel=(news[:7]+rest[:5]) if lab=='after' else pick[:12]
    H.append('<div class=box><h2>Overheard chats, %s (%d chats, %d with news; %d different)</h2>'%(lab,len(ch),sum(c[4] for c in ch),len(pick)))
    for c in sel:
        H.append('<div class=chat><div class=who>%s %s · %s & %s%s</div>'%(tm(c[0]).strftime('%b %d'),tm(c[0]).strftime('%H:%M'),c[1],c[2],'<span class=n>news</span>' if c[4] else ''))
        for i,l in enumerate(c[3]): H.append('<div class=l>%s: %s</div>'%(html.escape((c[1],c[2])[i%2]),html.escape(l)))
        H.append('</div>')
    H.append('</div>')
H.append('</div><div class=g>')
for lab,X in (('before',B),('after',A)):
    by=C.defaultdict(list)
    for v in X:
        for s in v['d']['sp']:
            if s[1]=='wendell': by[tm(s[0]).date()].append(s)
    d=sorted(by,key=lambda k:-len(by[k]))[len(by)//3] if by else None
    H.append('<div class=box><h2>Everything Wendell said on %s, %s (%d lines; whole run: %d)</h2>'%(d.strftime('%b %d') if d else '-',lab,len(by[d]) if d else 0,sum(len(x) for x in by.values())))
    for s in by[d][:40]: H.append('<div class=l><span class=t>%s</span>%s</div>'%(tm(s[0]).strftime('%H:%M:%S'),html.escape(s[2])))
    H.append('</div>')
H.append('</div><div class=g>')
W=[w for v in A for w in v['d'].get('ws',[])];starts=[w for w in W if w[1]=='start']
for k,st in enumerate(starts[:2]):
    sid=st[2];end=next((w for w in W if w[1] in('end','lapse') and w[2]==sid and w[0]>=st[0]),None);t1=end[0] if end else 1e18
    beats=[w for w in W if w[1]=='beat' and w[2].startswith(sid+':') and st[0]<=w[0]<=t1]
    H.append('<div class=box><h2>A story as it happened: %s (%s, %s)</h2>'%(sid,'ended' if end and end[1]=='end' else 'ended without him' if end else 'open','%d beats'%len(beats)))
    for b in beats:
        e=min((e for e in DA if abs(e[0]-b[0])<3e4),key=lambda e:abs(e[0]-b[0]),default=None)
        H.append('<div class=l><span class=st>%s · beat %s</span><br>%s</div>'%(tm(b[0]).strftime('%a %b %d %H:%M'),b[2].split(':')[1],html.escape(e[2] if e else '(line not in the diary)')))
    if end and end[1]=='lapse':
        e=next((e for e in DA if e[1]=='Story' and abs(e[0]-end[0])<6e4),None);H.append('<div class=l><span class=st>ending without him</span><br>%s</div>'%html.escape(e[2] if e else ''))
    H.append('</div>')
H.append('</div>');open(sys.argv[3],'w').write('\n'.join(H));print('wrote',sys.argv[3])
