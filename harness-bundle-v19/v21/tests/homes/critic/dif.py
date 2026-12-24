import re,sys
def rd(f):
    d={}
    for l in open(f):
        l=l.strip();m=re.match(r'(.*) (\d+)/([\d.]+)$',l)
        if m:
            k=re.sub(r'#\d+','',m.group(1));v=d.get(k,(0,0));d[k]=(v[0]+int(m.group(2)),round(v[1]+float(m.group(3)),1))
    return d
a=rd(sys.argv[1]);b=rd(sys.argv[2])
for k in sorted(set(a)|set(b),key=lambda k:-abs(b.get(k,(0,0))[1]-a.get(k,(0,0))[1])):
    x=a.get(k,(0,0));y=b.get(k,(0,0))
    if x!=y:print(f'{k:75s} {x} -> {y}')
