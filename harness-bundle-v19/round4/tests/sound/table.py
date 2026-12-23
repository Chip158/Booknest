# table.py: markdown tables for REPORT.md (per sound: v18 | base4 -> new; per scene: base4 -> new (v18))
import sys,json;sys.path.insert(0,'/tmp/r4/f/tests')
from ana import load,met
from sc_ana import stats,segs
W='/tmp/r4/f/wav/'
_,V=load(W+'v18.json');_,B=load(W+'base.json');_,N=load(W+'new.json')
def m(R,k):
    if k not in R:return None
    x=met(*R[k][:2]);return x if x['peak']>-170 else None
def f(x):return '%s / %s / %s / %s / %s / %s'%(x['peak'],x['l100'],x['len'],x['att'],x['cent'],x['c1']) if x else '—'
rows=[k for k in N if not k.startswith('RAW')]+[k for k in N if k.startswith('RAW')]
print('| sound (call, distance) | v18 approved | base4 (before) | after |\n|---|---|---|---|')
for k in rows:
    a,b,c=m(V,k),m(B,k),m(N,k)
    flag=''
    if b and c and abs(b['l100']-c['l100'])>1.5:flag=' **%+.1f dB**'%(c['l100']-b['l100'])
    print('| %s | %s | %s | %s%s |'%(k,f(a),f(b),f(c),flag))
print()
print('| scene | build | peak dBFS | clipped samples | integrated LUFS | max momentary | floor (10%%) | one-shots played | dropped (far/limited/stacked) | same sound on top | babble lines | most at once |\n|---|---|---|---|---|---|---|---|---|---|---|---|')
import os
for s in ['rainfire','pitdry','market','blackout','cafe','train','sleep','street']:
    for b in ['v18','base','new']:
        p=W+'sc-%s-%s.json'%(b,s)
        if not os.path.exists(p):continue
        x,_=stats(p);print('| %s | %s | %s | %s | %s | %s | %s | %s | %s | %s | %s | %s |'%(s,{'base':'base4','new':'after','v18':'v18'}[b],x['peak'],x['clip'],x['I'],x['Mmax'],x['floor'],sum(x['shots'].values()),sum(x['dropped'].values()),len(x['stacked']),x['babble'],x['maxOverlap']))
print()
for s in ['rainfire','pitdry','blackout','train']:
    for b in ['v18','base','new']:
        p=W+'sc-%s-%s.json'%(b,s)
        if os.path.exists(p):print('- %s %s: '%(s,{'base':'base4','new':'after','v18':'v18'}[b])+'; '.join('%s %.1f–%.1f s: I %s, floor %s, top %s'%(q['seg'],q['a'],q['b'],q['I'],q['floor'],q['top']) for q in segs(p)))
