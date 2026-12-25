# an.py NAME : reads log/NAME-*.json, prints repeats, acts
import json,sys,glob,re,collections
N=sys.argv[1];mode=sys.argv[2] if len(sys.argv)>2 else 'sum'
R=[]
for f in sorted(glob.glob('../log/%s-?.json'%N)):R+=json.load(open(f))
import datetime
def tm(s):
    m,t=s.split(' ');mo,d=map(int,m.split('-'));h,mi,se=map(int,t.split(':'));return (mo,d,h*3600+mi*60+se)
R=[r for r in R if 'DROP' not in (r[5] or '')]
say=[r for r in R if r[1] in('mocha','mocha~','wendell') or r[1].startswith('k:')]
if mode=='sum':
    print('rows',len(R),'said',len(say))
    c=collections.Counter(r[1].split(':')[0] for r in R);print(c)
    print('--- same line, same day (mouths)')
    D=collections.defaultdict(list)
    for r in say:
        if 'DROP' in r[5]:continue
        if (r[1].startswith('k:') or r[1]=='wendell') and r[5] and int(r[5][1:] or 99)>16:continue
        if r[2]in('💭','z z z'):continue
        D[(tm(r[0])[:2],r[2].lower())].append(r)
    rep=collections.Counter()
    for k,v in D.items():
        if len(v)>1:rep[(v[0][1],k[1])]+=len(v)-1
    print('said',sum(len(v)for v in D.values()),'distinct per day',len(D),'repeats',sum(rep.values()))
    for (w,t),n in rep.most_common(45):print(n,w,'|',t[:110])
    print('--- over the week')
    c=collections.Counter((r[1],r[2]) for r in say if 'DROP' not in r[5] and not((r[1].startswith('k:') or r[1]=='wendell') and r[5] and int(r[5][1:] or 99)>16))
    for (w,t),n in c.most_common(60):print(n,w,'|',t[:120])
if mode=='acts':
    A=[r for r in R if r[1]=='ACT'];c=collections.Counter(r[2] for r in A);print(len(A))
    p=collections.Counter(r[2].split('|')[0] for r in A);print(p)
    f=collections.Counter(r[2].split('|')[2] or 'plain' for r in A);print(f)
    for k,n in c.most_common(70):print(n,k)
if mode=='all':
    for r in R:
        if len(sys.argv)>3 and not re.search(sys.argv[3],r[1]):continue
        if (r[1].startswith('k:') or r[1]=='wendell') and r[5] and int(r[5][1:] or 99)>16:continue
        print(r[0],r[1],'|',r[2].replace('\n',' / ')[:int(sys.argv[4]) if len(sys.argv)>4 else 170],'|',r[4][:50],r[5][:40])
