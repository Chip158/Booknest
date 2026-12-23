# eve.py RUN... : once-a-day evenings: eve type, who spoke, Wendell share, most frequent voice, second friend day
import json,sys,collections
for r in sys.argv[1:]:
    tot=collections.Counter();ev=collections.Counter();fr2=None;rows=[];heard=collections.Counter()
    for l in open(r+'/visits.jsonl'):
        v=json.loads(l);c=collections.Counter(x[1] for x in v['d']['sp']);tot.update(c);e=(v.get('boot') or {}).get('eve','?');ev[e]+=1
        for k in c:heard[k]+=1
        b=v['st']['bonds'];ks=[k for k,p in b.items() if p>=160 and k not in('wendell','you')]
        if ks and fr2 is None:fr2=(v['day'],ks)
        top=sorted(((p,k) for k,p in b.items() if k not in('wendell','you')),reverse=True)[:2]
        rows.append('%2d %s %-48s %s'%(v['day'],e,dict(c),top))
    n=sum(tot.values());w=tot['wendell']
    print('==',r);print('\n'.join(rows))
    print('lines',n,'wendell %d = %.0f%%'%(w,100*w/max(1,n)),'top voices',tot.most_common(5),'evenings heard',heard.most_common(5),'eves',dict(ev),'2nd friend',fr2)
