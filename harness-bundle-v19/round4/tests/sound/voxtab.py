import sys,json,numpy as np;sys.path.insert(0,'/tmp/r4/f/tests');from ana import load,met
def tab(f):
    _,R=load(f);D={}
    for k,(x,sr,info) in R.items():
        id=k.split(' #')[0][4:];m=met(x,sr,.03);D.setdefault(id,{'l':[],'pk':[],'c':[],'v':info[1]})
        if m['peak']>-170:D[id]['l'].append(m['l100']);D[id]['pk'].append(m['peak']);D[id]['c'].append(m['cent'])
    return {k:dict(l100=round(float(np.median(v['l'])),1) if v['l'] else None,peak=round(max(v['pk']),1) if v['pk'] else None,cent=int(np.median(v['c'])) if v['c'] else None,n=len(v['l']),v=v['v'][:2]) for k,v in D.items()}
if __name__=='__main__':
    A=tab('/tmp/r4/f/wav/vox-v18.json');B=tab('/tmp/r4/f/wav/vox-base.json')
    ks=sorted(B,key=lambda k:-(B[k]['l100'] or -99))
    for k in ks:print('%-10s v18 %s  base4 %s'%(k,A.get(k),B[k]))
