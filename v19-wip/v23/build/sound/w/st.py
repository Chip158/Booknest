import sys,numpy as np,an
SR=44100
for k in sys.argv[1:]:
    d,n=k.rsplit('/',1);a=an.load(d,n)[int(2.4*SR):];ph=an.phone(a)
    def mx(x):
        y=an.kw(x);e=(y**2).sum(1);c=np.concatenate([[0],np.cumsum(e)]);w=int(.1*SR);i=np.arange(0,len(e)-w,441);return -.691+10*np.log10(((c[i+w]-c[i])/w).max()+1e-12)
    r=[('mix',0),('tune',2),('around',4),('fx',6),('voice',8)];print(k,' '.join(f'{m} {an.lufs(ph[:,i:i+2])[0]:.1f} (peak100ms {mx(ph[:,i:i+2]):.1f})' for m,i in r),'peak dB %.1f'%(20*np.log10(np.abs(a[:,:2]).max()+1e-9)),'clicks',len(an.clicks(a[:,:2])))
