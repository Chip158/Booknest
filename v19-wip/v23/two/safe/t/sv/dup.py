import re,glob
L=[]
for f in glob.glob('/tmp/claude-0/s/506499491324/scratchpad/v22/join/fix/save/w/tx-*.txt'):
    for l in open(f):
        m=re.match(r'(\d+): (.*)',l)
        if m and len(m[2])>14: L.append((m[1],f.split('tx-')[1][:-4],m[2].lower()))
# same idea twice: 5 word overlap
from collections import defaultdict
D=defaultdict(list)
for n,f,t in L:
    w=re.findall(r"[a-z']+",t)
    for i in range(len(w)-4): D[' '.join(w[i:i+5])].append((n,f,t[:90]))
seen=set()
for k,v in D.items():
    u=sorted(set(v))
    if len(u)>1:
        key=tuple(x[2] for x in u)
        if key in seen: continue
        seen.add(key);print(k,'|',' || '.join(f'{x[0]} {x[1]}: {x[2]}' for x in u[:3]))
