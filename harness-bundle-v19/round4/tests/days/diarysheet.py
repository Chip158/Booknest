# python3 -I diarysheet.py <before run> <after run> <first day YYYY-MM-DD> <days> <out.html> : a week of the diary, before | after, repeated sentences (written in the 7 days before) marked
import json,sys,re,html,datetime as DT,zoneinfo
PT=zoneinfo.ZoneInfo('America/Los_Angeles')
def load(r):
    D={}
    for l in open(r+'/diary.jsonl'):
        l=l.strip()
        if l: e=json.loads(l);D[(e[0],e[1])]=e
    return sorted(D.values(),key=lambda e:e[0])
def norm(s): return re.sub(r'\s+',' ',re.sub(r'[^a-z ]','',s.lower())).strip()
def mark(D):
    seen=[];out=[]
    for e in D:
        lim=e[0]-7*864e5;seen=[q for q in seen if q[0]>=lim];S7=set(q[1] for q in seen)
        parts=re.split(r'(?<=[.!?])\s+',e[2]);h=[]
        for p in parts:
            n=norm(p);rep=len(n.replace(' ',''))>=12 and n in S7
            h.append('<span class="rep">'+html.escape(p)+'</span>' if rep else html.escape(p))
        out.append((e,' '.join(h),any('class="rep"' in x for x in h)))
        for p in parts:
            n=norm(p)
            if len(n.replace(' ',''))>=12: seen.append((e[0],n))
    return out
b0,a0,first,nd,outp=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),sys.argv[5]
d0=DT.date.fromisoformat(first);days=[d0+DT.timedelta(i) for i in range(nd)]
day=lambda t:DT.datetime.fromtimestamp(t/1000,PT).date()
col={}
for k,r in (('before',b0),('after',a0)):
    M=mark(load(r));col[k]={d:[m for m in M if day(m[0][0])==d] for d in days}
def tm(t): return DT.datetime.fromtimestamp(t/1000,PT).strftime('%H:%M')
H=['<!doctype html><meta charset=utf-8><style>body{margin:0;background:#efe6d4;font:14px/1.45 Georgia,serif;color:#3a2f26}h1{font:600 22px system-ui;margin:18px 24px 4px}p.k{margin:0 24px 12px;font:13px system-ui;color:#6b5a48}',
 '.g{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:0 24px 24px}.c h2{font:600 17px system-ui;margin:6px 0}.d{background:#fbf6ea;border:1px solid #d8c9ad;border-radius:8px;padding:8px 12px;margin:0 0 10px;box-shadow:0 1px 0 #d8c9ad}',
 '.d h3{font:600 13px system-ui;margin:0 0 4px;color:#7a5a3a}.e{margin:2px 0;padding-left:46px;text-indent:-46px}.t{font:12px ui-monospace,monospace;color:#9a8a76;display:inline-block;width:42px;text-indent:0}.tag{font:11px system-ui;color:#8a6f52;background:#efe2c8;border-radius:4px;padding:0 4px;margin-right:4px}',
 '.rep{background:#f6c9c0;text-decoration:underline wavy #c0392b}.big{font-weight:600}</style>']
tot={k:sum(len(v) for v in col[k].values()) for k in col};rp={k:sum(1 for v in col[k].values() for m in v if m[2]) for k in col}
H.append('<h1>Mocha\'s diary, %s to %s: before (base4, WONDER-3 as merged) | after (Job D)</h1>'%(days[0].strftime('%b %d'),days[-1].strftime('%b %d')))
H.append('<p class=k>Two different, freshly born ghosts on the same calendar (3 visits a day of 4 minutes, the rest lived by catch-up). Red = a sentence already written in the 7 days before. Before: %d lines (%.1f a day), %d repeating. After: %d lines (%.1f a day), %d repeating.</p>'%(tot['before'],tot['before']/nd,rp['before'],tot['after'],tot['after']/nd,rp['after']))
H.append('<div class=g>')
for k in ('before','after'):
    H.append('<div class=c><h2>%s</h2>'%k)
    for d in days:
        L=col[k][d];H.append('<div class=d><h3>%s · %d lines</h3>'%(d.strftime('%A %b %d'),len(L)))
        for e,x,r in L: H.append('<div class="e%s"><span class=t>%s</span><span class=tag>%s</span>%s</div>'%(' big' if e[4] else '',tm(e[0]),html.escape(e[1]),x))
        H.append('</div>')
    H.append('</div>')
H.append('</div>');open(outp,'w').write('\n'.join(H));print('wrote',outp,tot,rp)
