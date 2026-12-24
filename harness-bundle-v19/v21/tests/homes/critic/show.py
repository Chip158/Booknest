import json,re,sys
t=open(sys.argv[1]).read()
j=json.loads(t[t.index('[['):t.rindex(']]')+2])
src=open('t1/index.html',encoding='utf8').read().split('\n')
flt=sys.argv[2] if len(sys.argv)>2 else ''
N=int(sys.argv[3]) if len(sys.argv)>3 else 60
for k,v in [x for x in j if flt in x[0]][:N]:
    m=re.search(r'@(\d+):(\d+)',k)
    sn=''
    if m:
        L=src[int(m.group(1))-1];c=int(m.group(2))-1;sn=L[c:c+80]
    print(v,k[:50],'|',sn)
