# python3 -I evesheet.py <before once-run> <after once-run> <out.html> : the once-a-day owner's 19:00 visits, before | after: what he was doing and every line overheard
import json,sys,html,collections as C
def V(r): return [json.loads(l) for l in open(r+'/visits.jsonl') if l.strip()]
def col(r,title):
    vs=V(r);sp=[s for v in vs for s in v['d']['sp']];w=sum(1 for s in sp if s[1]=='wendell')
    o=['<div class="c"><h2>%s</h2><p class="m">%d lines overheard, Wendell %d (%.0f%%); %s</p>'%(html.escape(title),len(sp),w,100*w/max(1,len(sp)),html.escape(', '.join('%s %d'%x for x in C.Counter(s[1] for s in sp).most_common(6))))]
    for v in vs:
        acts=[]
        for p in v['d']['pl']:
            if not acts or acts[-1]!=p[2]: acts.append(p[2])
        o.append('<div class="d"><b>evening %d</b> <i>%s</i>'%(v['day']+1,html.escape(' → '.join(acts) or '(at home)')))
        if not v['d']['sp']: o.append('<div class="q">(a quiet evening: nobody said anything near him)</div>')
        for s in v['d']['sp']: o.append('<div class="%s"><span>%s</span> %s</div>'%('w' if s[1]=='wendell' else 'o',html.escape(s[1]),html.escape(s[2])))
        o.append('</div>')
    return '\n'.join(o)+'</div>'
a,b,out=sys.argv[1:4]
open(out,'w').write('<!doctype html><meta charset=utf-8><style>body{font:13px/1.35 system-ui;margin:12px;background:#fbf6ee;color:#3a2a20}.row{display:flex;gap:14px}.c{flex:1;min-width:0}h2{margin:2px 0}.m{color:#7a5a40}.d{background:#fff;border-radius:8px;padding:5px 8px;margin:5px 0}.w{color:#8a3b1c}.o{color:#1c5a8a}.q{color:#999}span{display:inline-block;min-width:62px;font-weight:600}</style><h1>Once-a-day owner at 19:00: what is overheard (21 evenings, same calendar, fresh ghost)</h1><div class=row>'+col(a,'before (base4)')+col(b,'after')+'</div>')
