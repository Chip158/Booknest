import json,sys
for k in sys.argv[2:]:
    print('==',k)
    for l in open(f'{sys.argv[1]}/log/melt-{k}.txt'):
        if l[0]!='{': print(l.strip()[:200]);continue
        d=json.loads(l); print(d['sh'],d['y'],d['yaw'],d['c'],d['own'],d['L'][:3],d['fl'][:3])
