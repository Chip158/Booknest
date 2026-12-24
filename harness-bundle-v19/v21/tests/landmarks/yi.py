import subprocess,re
L=open('lm-a.js').read().split('\n')
heads=[i for i,l in enumerate(L) if 'function*(' in l and 'sdMesh' not in l]
cand=[]
for h in heads:
    k=h+1
    while k<len(L) and L[k].startswith(' '):
        if not L[k].lstrip().startswith('//') and not L[k].lstrip().startswith('yield'): cand.append(k)
        k+=1
for k in cand: L[k]=' yield;'+L[k]
def chk():
    open('strict.js','w').write("'use strict';(function(){\n"+'\n'.join(L)+"\n})")
    r=subprocess.run(['node','--check','strict.js'],capture_output=True,text=True)
    if r.returncode==0: return None
    m=re.search(r'strict.js:(\d+)',r.stderr);return int(m.group(1))-2 if m else ('?',r.stderr[:500])
for it in range(200):
    e=chk()
    if e is None: break
    if isinstance(e,tuple): print(e);break
    if L[e].startswith(' yield;'): L[e]=L[e][len(' yield;'):]; print('rm',e+1)
    else: print('err at',e+1,L[e][:80]);break
open('lm-a.js','w').write('\n'.join(L));print('yields',sum(l.startswith(' yield;') for l in L))
