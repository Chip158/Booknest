# fxm.py DIR STEP names : loudest 100 ms / 400 ms of each sound itself (effects + surroundings + voices, before the master), whole and through a small phone speaker; for comparison the people and the tune of the same moment
import sys,numpy as np,an
d,step,ns=sys.argv[1],float(sys.argv[2]),sys.argv[3].split(',');SR=44100;a=an.load(d,'fx');M=a[:,6:8]+a[:,8:10];P=an.phone(M)
def mx(x):
    y=an.kw(x);e=(y**2).sum(1);c=np.concatenate([[0],np.cumsum(e)]);w=int(.1*SR);i=np.arange(0,len(e)-w,441);return -.691+10*np.log10(((c[i+w]-c[i])/w).max()+1e-12)
import json
for i,(n,t0) in enumerate(json.load(open(d+'/t.json'))):
    s=int(max(0,t0-.05)*SR);e=min(len(M),int(s+step*SR));m=an.lufs(M[s:e])[1].max();p=an.lufs(P[s:e])[1].max();A=an.lufs(an.phone(a[s:e,4:6]))[1].max();print(f'{n:16s} 400ms {m:6.1f}  phone {p:6.1f}  100ms phone {mx(P[s:e]):6.1f}   surroundings then {A:6.1f}')
