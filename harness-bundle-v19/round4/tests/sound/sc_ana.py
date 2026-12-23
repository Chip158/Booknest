import json,base64,sys,numpy as np
sys.path.insert(0,'/tmp/r4/f/tests');from ana import kw
def load(f):
    J=json.load(open(f));x=np.frombuffer(base64.b64decode(J['b64']),dtype=np.float32).reshape(-1,2).astype(np.float64);return J,x
def curve(x,sr,w=.4,hop=.1):
    y=np.stack([kw(x[:,0],sr),kw(x[:,1],sr)],1);p=(y*y).sum(1);cs=np.concatenate([[0],np.cumsum(p)]);W=int(w*sr);H=int(hop*sr)
    idx=np.arange(0,max(1,len(p)-W),H);ms=(cs[idx+W]-cs[idx])/W;return idx/sr,-0.691+10*np.log10(np.maximum(ms,1e-12)),ms
def stats(f):
    J,x=load(f);sr=J['sr'];t,L,ms=curve(x,sr);tS,LS,_=curve(x,sr,3,.5)
    g=ms[L>-70];I=-0.691+10*np.log10(np.mean(g)) if len(g) else -99;g2=g[(-0.691+10*np.log10(g))>I-10] if len(g) else g;I=-0.691+10*np.log10(np.mean(g2)) if len(g2) else -99
    pk=np.max(np.abs(x)) if len(x) else 0;clip=int(np.sum(np.abs(x)>=.999))
    # same name on top of each other: a second start before 60% of the first has played
    sh=[e for e in J['log'] if e['k']=='sfx' and e['g']>0];stk=[];last={}
    for e in sh:
        p=last.get(e['n'])
        if p and e['t']<p['t']+.6*(p['end']-p['t']):stk.append((e['n'],round(e['t'],2),round(e['t']-p['t'],2)))
        last[e['n']]=e
    cnt={};[cnt.__setitem__(e['n'],cnt.get(e['n'],0)+1) for e in sh]
    drop={};[drop.__setitem__(e['n'],drop.get(e['n'],0)+1) for e in J['log'] if e['k']=='sfx' and e['g']==0]
    bab=[e for e in J['log'] if e['k']=='bab']
    # most voices of one kind at once
    mx=0
    for e in sh:
        n=sum(1 for q in sh if q['t']<=e['t']<q['end']);mx=max(mx,n)
    return dict(scene=J['scene'],secs=round(len(x)/sr,1),peak=round(20*np.log10(max(pk,1e-9)),1),clip=clip,I=round(I,1),Mmax=round(float(np.max(L)),1),Smax=round(float(np.max(LS)),1),floor=round(float(np.percentile(L,10)),1),p95=round(float(np.percentile(L,95)),1),
        shots=cnt,dropped=drop,stacked=stk,babble=len(bab),maxOverlap=mx,beds=J['beds'],info=J.get('info'),errs=J.get('errs')),(t,L,x,sr,J)
if __name__=='__main__':
    for f in sys.argv[1:]:
        s,_=stats(f);print(json.dumps(s))
def segs(f):
    s,(t,L,x,sr,J)=stats(f);ms=[(0,'start')]+[(e['t'],e['n']) for e in J['log'] if e['k']=='mark']+[(len(x)/sr,'end')];out=[]
    for (a,la),(b,_) in zip(ms[:-1],ms[1:]):
        m=(t>=a+.5)&(t<b-.4)
        if m.sum()<3:continue
        Ls=L[m];g=10**((Ls+0.691)/10);I=-0.691+10*np.log10(np.mean(g));out.append(dict(seg=la,a=round(a,1),b=round(b,1),I=round(I,1),floor=round(float(np.percentile(Ls,10)),1),top=round(float(np.max(Ls)),1)))
    return out
