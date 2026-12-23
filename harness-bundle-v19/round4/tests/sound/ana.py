import json,base64,sys,numpy as np
from scipy.signal import lfilter
def kw(x,sr):
    # BS.1770 K-weighting (bilinear from analog prototype; good enough at 44.1k)
    import math
    f0=1681.974450955533;G=3.999843853973347;Q=0.7071752369554196;K=math.tan(math.pi*f0/sr);Vh=10**(G/20);Vb=Vh**0.4996667741545416
    a0=1+K/Q+K*K;b=[(Vh+Vb*K/Q+K*K)/a0,2*(K*K-Vh)/a0,(Vh-Vb*K/Q+K*K)/a0];a=[1,2*(K*K-1)/a0,(1-K/Q+K*K)/a0];y=lfilter(b,a,x)
    f0=38.13547087602444;Q=0.5003270373238773;K=math.tan(math.pi*f0/sr);a0=1+K/Q+K*K;b=[1,-2,1];a=[1,2*(K*K-1)/a0,(1-K/Q+K*K)/a0];return lfilter(b,a,y)
def db(v):return 20*np.log10(max(v,1e-9))
def met(x,sr,t0=.05):
    pk=np.max(np.abs(x));
    if pk<1e-6:return dict(peak=-180,lm=-180,l100=-180,len=0,att=0,pre=0,cent=0,c0=0,c1=0,rms=-180)
    y=kw(x,sr);w4=int(.4*sr);w1=int(.1*sr)
    p2=y*y;cs=np.concatenate([[0],np.cumsum(p2)])
    def mx(w):
        if len(y)<=w:return cs[-1]/len(y)
        return np.max((cs[w:]-cs[:-w])/w)
    lm=-0.691+10*np.log10(max(mx(w4),1e-18));l100=-0.691+10*np.log10(max(mx(w1),1e-18))
    e=np.sqrt(np.convolve(x*x,np.ones(int(.002*sr))/int(.002*sr),'same'))  # 2 ms envelope
    ep=np.max(e);on=np.argmax(e>ep*10**(-40/20));pki=np.argmax(e>=ep*10**(-3/20))
    last=len(e)-1-np.argmax(e[::-1]>ep*10**(-50/20))
    act=x[on:last+1];sp=np.abs(np.fft.rfft(act*np.hanning(len(act))))**2 if len(act)>32 else np.zeros(2);fr=np.fft.rfftfreq(len(act),1/sr) if len(act)>32 else np.zeros(2)
    cent=float(np.sum(sp*fr)/max(np.sum(sp),1e-18))
    # clicks: first 0.5 ms jump vs peak; abrupt end = envelope 4 ms before the end still within 20 dB of peak-50 point... measured as drop rate
    s0=np.max(np.abs(x[on:on+int(.0005*sr)]))/pk
    j=max(on,last-int(.004*sr));c1=db(e[j]/ep)   # level 4 ms before the -50 dB point: > -30 means it is cut off, not faded
    hf=x[on:last+1];d=np.abs(np.diff(hf)) if len(hf)>2 else np.zeros(1)
    return dict(peak=round(db(pk),1),lm=round(lm,1),l100=round(l100,1),len=round((last-on)/sr,3),att=round((pki-on)/sr*1000,1),pre=round(on/sr-t0,3),cent=int(cent),c0=round(s0,2),c1=round(c1,1),rms=round(db(np.sqrt(np.mean(act*act))) if len(act) else -180,1))
def load(f):
    J=json.load(open(f));R={}
    for r in J['res']:
        x=np.frombuffer(base64.b64decode(r['b64']),dtype=np.float32).astype(np.float64);R[r['id']]=(x,r['sr'],r['info'])
    return J['fp'],R
if __name__=='__main__':
    fa,A=load(sys.argv[1]);fb,B=load(sys.argv[2])
    keys=sorted(set(fa)|set(fb));print('FINGERPRINT differences (v18 -> base4):')
    for k in keys:
        if fa.get(k)!=fb.get(k):print('  ',k,'only v18' if k not in fb else 'only base4' if k not in fa else 'changed')
    out={}
    for k in sorted(set(A)|set(B)):
        ma=met(*A[k][:2]) if k in A else None;mb=met(*B[k][:2]) if k in B else None;out[k]=dict(v18=ma,b4=mb,info=(B.get(k) or A.get(k))[2])
    json.dump(out,open(sys.argv[3],'w'),indent=0)
    for k,v in out.items():
        a,b=v['v18'],v['b4'];f=lambda m:'%6s %6s %6s %5s %5s %5s %5s %4s %5s'%(m['peak'],m['lm'],m['l100'],m['len'],m['att'],m['pre'],m['cent'],m['c0'],m['c1']) if m else '   --'
        print('%-44s v18[%s] b4[%s]'%(k[:44],f(a),f(b)))
