# coins.py RUN...: coin income by source from crit-sim's coins.jsonl
import json,sys,collections,re
for r in sys.argv[1:]:
    C=collections.Counter();N=collections.Counter();tot=0
    for l in open(r+'/coins.jsonl'):
        t,x,st,q,fin,doing,hid=json.loads(l);tot+=x
        fr=st.split('<');k=next((f for f in fr if f not in('?','Object.set','set','addCoins','earn','S.coins')),'?')
        key=('fin ' if fin else '')+('quiet ' if q else 'live ')+ '<'.join(fr[:3])
        C[key]+=x;N[key]+=1
    print('==',r,'total',tot)
    for k,v in C.most_common(14):print('%6d %4d  %s'%(v,N[k],k))
