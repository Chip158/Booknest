#!/usr/bin/env python3
# Round 3 Job B: PASS/FAIL per brief item from work/r3-before.json + r3-after.json (test-r3.js) and their frames
import json, colorsys
from PIL import Image, ImageChops
W='/tmp/r3/b/work'
B=json.load(open(W+'/r3-before.json')); A=json.load(open(W+'/r3-after.json'))
res=[]
def ok(c,m): res.append(('PASS ' if c else 'FAIL ')+m); print(res[-1])
img=lambda t,h,n: Image.open(f'{W}/r3-{t}-{h}-{n}.png').convert('RGB')
def floorstats(t,h,pid):
    a=img(t,h,pid); b=img(t,h,pid+'-nofloor'); d=ImageChops.difference(a,b).convert('L'); pa=a.load(); pd=d.load(); S=[];O=[];L=[]
    for y in range(0,844,2):
        for x in range(0,390,2):
            if pd[x,y]>30:
                r,g,bb=[v/255 for v in pa[x,y]]; hh,ss,vv=colorsys.rgb_to_hsv(r,g,bb); S.append(ss); O.append(r-bb); L.append(.3*r+.59*g+.11*bb)
    n=len(S); m=lambda X:sum(X)/len(X)
    sd=(sum((v-m(L))**2 for v in L)/n)**.5
    return dict(n=n,sat=m(S),orange=m(O),lum=m(L),lsd=sd)
# 1. honey floors
for pid in ['grocery','petstore','records','nursery']:
    for h in ['13','21']:
        fb=floorstats('before',h,pid); fa=floorstats('after',h,pid)
        cond=fa['sat']<=fb['sat']*.85 if pid in ('grocery','petstore') else fa['sat']<=fb['sat']
        ok(cond, f"honey floor {pid} {h}:00: floor-pixel saturation {fb['sat']:.3f} -> {fa['sat']:.3f} ({100*(fa['sat']/fb['sat']-1):+.0f}%), R-B {fb['orange']:.3f} -> {fa['orange']:.3f}, luminance {fb['lum']:.3f} -> {fa['lum']:.3f}, plank variation (lum sd) {fb['lsd']:.3f} -> {fa['lsd']:.3f} ({fa['n']} px)")
# 2. records by day
def lum(im,box=None):
    if box: im=im.crop(box)
    px=list(im.convert('L').getdata()); n=len(px); m=sum(px)/n; return m,(sum((v-m)**2 for v in px)/n)**.5,sum(1 for v in px if v<40)/n
mb,sb,db=lum(img('before','13','records')); ma,sa,da=lum(img('after','13','records'))
pb=B['h']['13']['records']['posters']; box=(max(0,pb[0][0]),max(0,pb[0][1]),min(390,pb[1][0]),min(844,pb[1][1]))
qb=lum(img('before','13','records'),box); qa=lum(img('after','13','records'),box)
ok(ma>=mb*1.1 and da<db, f"records 13:00 readable: frame mean luminance {mb:.1f} -> {ma:.1f} ({100*(ma/mb-1):+.0f}%), pixels darker than 40/255 {100*db:.1f}% -> {100*da:.1f}%; poster band {box}: mean {qb[0]:.1f} -> {qa[0]:.1f}, contrast (sd) {qb[1]:.1f} -> {qa[1]:.1f}")
mb2,_,db2=lum(img('before','21','records')); ma2,_,da2=lum(img('after','21','records'))
ok(ma2>=mb2*.95, f"records 21:00 still moody, not washed out: mean luminance {mb2:.1f} -> {ma2:.1f}, dark pixels {100*db2:.1f}% -> {100*da2:.1f}%")
# 3. cabin hearth at 21: fire fills the firebox; light on the floor in front
from PIL import ImageDraw
def fire(t,h):
    C=(B if t=='before' else A)['h'][h]['cabin']; J=C['box']; x0,y0=J[0]; x1,y1=J[1]; im=img(t,h,'cabin')
    if C.get('quad'):
        m=Image.new('L',im.size,0); ImageDraw.Draw(m).polygon([tuple(q) for q in C['quad']],fill=255); pm=m.load(); pi=im.load(); px=[pi[x,y] for y in range(im.height) for x in range(im.width) if pm[x,y]]
    else: px=list(im.crop((x0,y0,x1,y1)).getdata())
    return sum(1 for r,g,b in px if .3*r+.59*g+.11*b>70 and r-b>60 and r>=g)/len(px),(x0,y0,x1,y1)
fb,bx=fire('before','21'); fa,ax=fire('after','21')
ok(fa>=.45 and fa>=2*fb, f"cabin 21:00 fire fills its firebox: fire-lit pixels (warm, not soot-dark) in the opening {100*fb:.0f}% -> {100*fa:.0f}% (box {ax})")
d=ImageChops.difference(img('after','21','cabin'),img('after','21','cabin-noglow')).convert('L'); n=sum(1 for v in d.getdata() if v>=6)
db_=ImageChops.difference(img('before','21','cabin'),img('before','21','cabin-noglow')).convert('L'); nb=sum(1 for v in db_.getdata() if v>=6)
ok(n>=2500, f"cabin 21:00 soft light on the hearth and the floor in front: pixels changed by the glow {nb} -> {n}")
fd,_=fire('after','13'); ok(fd<.2, f"cabin 13:00 no fire by day (stacked logs, faint ember): flame pixels in the opening {100*fd:.0f}%")
# 4. bedroom window
def area(c): return abs(c[1][0]-c[0][0])*abs(c[1][1]-c[0][1])
wa=A['h']['13']['bed']['win'][:2]; wb=B['h']['13']['bed']['win'][2:]
pd=lambda t,h: sum(1 for v in ImageChops.difference(img(t,h,'bedroom').convert('L'),img(t,h,'bedroom-nopatch').convert('L')).getdata() if v>=5)
def pmean(t,h):
    d=ImageChops.difference(img(t,h,'bedroom').convert('L'),img(t,h,'bedroom-nopatch').convert('L')); v=[x for x in d.getdata() if x>=5]; return sum(v)/max(1,len(v))
ok(area(wa)>=1.4*area(wb) and A['h']['13']['home']['info'].get('sill'), f"bedroom window larger on its wall: glass on screen {area(wb)} -> {area(wa)} px ({area(wa)/max(1,area(wb)):.2f}x); sill with one small pot: {A['h']['13']['home']['info'].get('sill')}")
ok(pd('after','13')>=pd('before','13') and pmean('after','13')>=1.3*pmean('before','13'), f"bedroom day patch clearer: patch pixels {pd('before','13')} -> {pd('after','13')}, mean lift {pmean('before','13'):.1f} -> {pmean('after','13'):.1f} (21:00: {pd('before','21')} -> {pd('after','21')})")
# 5. starter home
ia=A['h']['13']['home']['info']; ib=B['h']['13']['home']['info']
ok(ia['nest'] and ib['nest'] and ia['homeWall']>0 and ia['wallDepth']<=.05, f"starter home still empty on day one (NEST on: before {ib['nest']}, after {ia['nest']}); back-wall architecture meshes {ia['homeWall']}, deepest piece {ia['wallDepth']} units off the paper (flat, blocks no lane)")
# 6. pet shop whites
def clip(t,h,pid):
    px=list(img(t,h,pid).getdata()); n=len(px); return 100*sum(1 for p in px if p[0]>=250)/n,100*sum(1 for p in px if min(p)>=240)/n
for pid in ['petstore','grocery']:
    cb=clip('before','13',pid); ca=clip('after','13',pid)
    ok(ca[0]<2.0 and ca[0]<cb[0], f"{pid} 13:00 clipping: red>=250 {cb[0]:.2f}% -> {ca[0]:.2f}%, near-white (all>=240) {cb[1]:.2f}% -> {ca[1]:.2f}%")
# limits seen here
for hh in ['13','21']:
    la=A['h'][hh]['home']['info']['lamps']; lb=B['h'][hh]['home']['info']['lamps']
    ok(la==lb and all(l[2] for l in la if l[0] in ('home','grocery','petstore','records','nursery','studio','arcade','evergreen','lantern','cafe','bookstore','library','thrift','neighbor')), f"{hh}:00 hanging lamps per room (count, all parts on the unscaled lit material) unchanged: {[(l[0],l[1],l[2]) for l in la]} (before identical: {la==lb})")
ok(ia['prog']<=ib['prog'], f"programs at end of 13:00 run: before {ib['prog']}, after {ia['prog']}")
ok(not A['h']['13']['errs'] and not A['h']['21']['errs'], f"no page errors: {A['h']['13']['errs']} {A['h']['21']['errs']}")
open(W+'/judge-r3.txt','w').write('\n'.join(res)+'\n')
