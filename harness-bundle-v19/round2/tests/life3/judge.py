#!/usr/bin/env python3
# LIFE-3: PASS/FAIL per Accept line from m-before.json / m-after.json (test-life3.js) and win-*.json (test-window.js)
import json, itertools
from PIL import Image, ImageChops, ImageStat
W='/tmp/r2/life/work'
B=json.load(open(W+'/m-before.json')); A=json.load(open(W+'/m-after.json'))
res=[]
def ok(c,m): res.append(('PASS ' if c else 'FAIL ')+m); print(res[-1])

# 1. floating trim
def trim(M):
    hid=0; bad=0; det=[]
    for pid,L in M['trim'].items():
        for t in L:
            if t['hidden']:
                hid+=1
                n=len(t['flat'])+(1 if t['bandV']>0 else 0)
                if n: bad+=1; det.append((pid,t['hidden'],t['bandV'],t['flat'][:4]))
    return hid,bad,det
hb,bb,db=trim(B); ha,ba,da=trim(A)
ok(ba==0 and ha>0, f'trim: views with a hidden side wall {ha} (5 rooms x 5 spots x yaw 0/-.5/+.5); views where trim of a hidden wall is still drawn: after {ba} (before {bb} of {hb}: {db[:3]}) {da[:3]}')

# 2. glow points outside the room rect (item 2 is built elsewhere: measured here, not fixed here)
for pid in ['neighbor','home']:
    a=A['glow'].get(pid,{}).get('outside'); b=B['glow'].get(pid,{}).get('outside')
    ok(a is not None and len(a)==0, f'{pid} at 19:00: glow points drawn outside the room rect: after {len(a) if a is not None else "?"} {a}, before {len(b) if b is not None else "?"}')

# 3. bedroom window, four weathers
try:
    WJ=json.load(open(W+'/win-after.json'))
    ims=[Image.open(r['f']).convert('RGB') for r in WJ]
    crop=lambda im:im.crop((200,90,340,270))
    d=[]
    for i,j in itertools.combinations(range(4),2):
        d.append(sum(ImageStat.Stat(ImageChops.difference(crop(ims[i]),crop(ims[j]))).mean)/3)
    vis=[]
    for r in WJ:
        a=Image.open(r['f']).convert('L'); b=Image.open(r['f2']).convert('L'); df=ImageChops.difference(a,b)
        n=sum(1 for v in df.getdata() if v>=5); vis.append(n)
    ok(min(d)>8 and sum(1 for n in vis if n>=1500)>=3, f'bedroom window 13 clear / 18 rain / 21 snow / 23 clear: smallest pairwise mean difference of the window crops {min(d):.1f} (all {[round(x,1) for x in d]}); floor patch pixels (diff>=5 vs patch off) {vis}')
except Exception as e: ok(False,'window test missing: '+str(e))

# 4. clipping in grocery and pet shop at 13:00, bare walls
def clip(tag,pid):
    im=Image.open(f'{W}/m-{tag}-{pid}.png').convert('RGB'); px=im.getdata(); n=sum(1 for p in px if p[0]>=250); return 100*n/len(px)
for pid in ['grocery','petstore']:
    a=clip('after',pid); b=clip('before',pid); ok(a<4, f'{pid} 13:00: pixels clipping in red (R>=250) {a:.2f}% (before {b:.2f}%)')
mx=0; wr=None; lines=[]
for pid,r in A['rooms'].items():
    for side,v in (r['bare'] or {}).items():
        if v['longest']>mx: mx=v['longest']; wr=(pid,side)
    lines.append(f"{pid}:{max([v['longest'] for v in (r['bare'] or {}).values()] or [0])}")
mb=max(max([v['longest'] for v in (r['bare'] or {}).values()] or [0]) for r in B['rooms'].values())
ok(mx<2.5, f'longest bare wall in the first phone frame, all {len(A["rooms"])} rooms: {mx} units at {wr} (before worst {mb}); per room {" ".join(lines)}')

# 5. budgets
worst=max((r['median'],pid) for pid,r in A['rooms'].items())
mxs=max((r['max'],pid) for pid,r in A['rooms'].items())
ok(worst[0]<=80, f'room draws (median per room, 3 stand spots): worst {worst[0]} at {worst[1]}; per room {" ".join(f"{k}:{v["median"]}" for k,v in A["rooms"].items())}; single-frame max {mxs} (shadow refresh frames); before medians {" ".join(f"{k}:{v.get("median",v["max"])}" for k,v in B["rooms"].items())}')
pa=A['prog1']['n']; pb=B['prog1']['n']; pwa=A['prog1']['pw']; pwb=B['prog1']['pw']
lf=(A['prog1'].get('lf') or {})
ok(pa-pb<=1, f'shader programs after visiting all rooms: after {pa}, before {pb} (+{pa-pb}); prewarm after {pwa.get("atDone")} -> {pwa.get("after")}, before {pwb.get("atDone")} -> {pwb.get("after")}')
ta=A['tex1']['mb']; tb=B['tex1']['mb']
ok(ta-tb<=0.5, f'texture memory reachable from the scene and all places (estimate, mipmaps counted): after {ta} MB, before {tb} MB (+{ta-tb:.3f} MB); GPU textures after visiting all rooms {A["tex1"]["gpu"]} vs {B["tex1"]["gpu"]}')
w=A.get('win') or {}
ok(w and w['max']<1.0, f'window redraw: median {w.get("median")} ms, max {w.get("max")} ms over 40 draws (128x192 canvas)')
ok(A['lint']==[], f'layoutLint after: {A["lint"]} (before {B["lint"]})')
ok(not A['errs1'] and not A['errs2'], f'no page errors in the measuring runs: {A["errs1"]} {A["errs2"]}')
open(W+'/judge.txt','w').write('\n'.join(res)+'\n')
