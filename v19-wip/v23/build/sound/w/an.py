# an.py DIR name[,name] OUTPNG : numbers and pictures of the sound. mix 0,1; stems 2..9
import sys,json,numpy as np,scipy.signal as sg
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
SR=44100
def load(d,n):
    a=np.fromfile(f'{d}/{n}.f32',dtype=np.float32).reshape(-1,10); return a
def kw(x):
    # K weighting (BS.1770) at 44.1k, via design
    f0,G,Q=1681.974450955533,3.999843853973347,.7071752369554196;K=np.tan(np.pi*f0/SR);Vh=10**(G/20);Vb=Vh**.4996667741545416;a0=1+K/Q+K*K
    b=[(Vh+Vb*K/Q+K*K)/a0,2*(K*K-Vh)/a0,(Vh-Vb*K/Q+K*K)/a0];a=[1,2*(K*K-1)/a0,(1-K/Q+K*K)/a0];y=sg.lfilter(b,a,x,axis=0)
    f0,Q=38.13547087602444,.5003270373238773;K=np.tan(np.pi*f0/SR);a0=1+K/Q+K*K;return sg.lfilter([1,-2,1],[1,2*(K*K-1)/a0,(1-K/Q+K*K)/a0],y,axis=0)
def lufs(x,phone=False):
    y=kw(x);w=int(.4*SR);h=int(.1*SR);e=(y**2).sum(1);c=np.concatenate([[0],np.cumsum(e)]);i=np.arange(0,len(e)-w,h);p=(c[i+w]-c[i])/w;L=-.691+10*np.log10(p+1e-12);g=p[L>-70]
    if len(g)==0:return -99.,L
    t=-.691+10*np.log10(g.mean())-10;g=p[(L>-70)&(L>t)];return -.691+10*np.log10(g.mean()),L
def phone(x):
    # small phone speaker: nothing under about 450 Hz, soft top
    s=sg.butter(3,450,'hp',fs=SR,output='sos');s2=sg.butter(1,12000,'lp',fs=SR,output='sos');return sg.sosfilt(s2,sg.sosfilt(s,x,axis=0),axis=0)
def band(x,lo,hi):
    f,P=sg.welch(x.mean(1),SR,nperseg=8192);m=(f>=lo)&(f<hi);return 10*np.log10(P[m].sum()/P.sum()+1e-12)
def loop(x,lo=.4,hi=12):
    # does a pattern come back? autocorrelation of the band envelopes, strongest peak between lo and hi s
    f,t,Z=sg.stft(x.mean(1),SR,nperseg=2048,noverlap=2048-512);P=np.log(np.abs(Z)**2+1e-10);b=np.array([P[(f>=a)&(f<c)].mean(0) for a,c in [(100,200),(200,400),(400,800),(800,1600),(1600,3200),(3200,6400),(6400,12000)]]);b-=sg.savgol_filter(b,2*int(3*SR/512/2)+1,1,axis=1);b=(b-b.mean(1,keepdims=True))/(b.std(1,keepdims=True)+1e-6)
    n=b.shape[1];best=(0,0);R=[]
    for k in range(int(lo*SR/512),min(int(hi*SR/512),n//2)):
        r=(b[:,:-k]*b[:,k:]).mean();R.append((k*512/SR,r))
    R=np.array(R);m=R[:,1].max();i=np.where(R[:,1]>m*.92)[0][0];j=i+R[i:i+6,1].argmax();return R[j],R
def clicks(x):
    # single sample jumps far over what the neighbourhood does
    m=x.mean(1);d=np.abs(np.diff(m,2));s=sg.medfilt(d,31)+1e-6;w=np.convolve(d,np.ones(441)/441,'same')+1e-6;q=(d/w>14)&(d>.004);i=np.where(q)[0];o=[];
    for k in i:
        if not o or k-o[-1]>SR*.02:o.append(k)
    return np.array(o)/SR
NM=['mix','music','surroundings','effects','voices']
if __name__=='__main__':
    d,ns,out=sys.argv[1:4];ns=ns.split(',');fig,ax=plt.subplots(len(ns)*2,1,figsize=(15,3.6*len(ns)),gridspec_kw=dict(height_ratios=[3,1.1]*len(ns)));res={}
    for q,n in enumerate(ns):
        a=load(d,n);S=int(2.5*SR);a=a[S:];M=a[:,:2];r={};
        I,L=lufs(M);IP,_=lufs(phone(M));r['LUFS']=round(I,1);r['LUFS on a phone speaker']=round(IP,1);r['peak dB']=round(20*np.log10(np.abs(M).max()+1e-9),1);r['share 2-5k dB']=round(band(M,2000,5000),1);r['share <300 dB']=round(band(M,20,300),1)
        r['quiet share (<-55)']=round(float((L<-55).mean()),2);r['clicks']=len(clicks(M))
        for i in range(1,5):
            x=a[:,2*i:2*i+2];l,_=lufs(x);lp,_=lufs(phone(x));r[NM[i]]=[round(l,1),round(lp,1)]
        x=a[:,4:6];(R1,_)=loop(x);r['surroundings: comes back after s / how alike']=[round(R1[0],2),round(R1[1],2)]
        res[n]=r;print(n,json.dumps(r,default=float))
        f,t,Z=sg.spectrogram(M.mean(1),SR,nperseg=4096,noverlap=3072);A=ax[2*q];A.pcolormesh(t,f,10*np.log10(Z+1e-14),vmin=-115,vmax=-55,cmap='magma',shading='auto',rasterized=True);A.set_yscale('symlog',linthresh=200);A.set_ylim(40,16000);A.set_yticks([100,300,1000,2000,5000,10000]);A.set_yticklabels(['100','300','1k','2k','5k','10k']);A.set_title(f"{n}: {r['LUFS']} LUFS, phone {r['LUFS on a phone speaker']}",fontsize=9,loc='left')
        try:
            j=json.load(open(f'{d}/{n}.json'));
            for tt,nm,*_ in j['log']:
                if tt>2.5:A.text(tt-2.5,9000 if nm[0]!='~' else 13000,nm,color='w',fontsize=6,rotation=60)
        except Exception as e:pass
        B=ax[2*q+1]
        for i,c in zip(range(1,5),['#7a5cc8','#2c9a8e','#e9886b','#d2b000']):
            _,l=lufs(a[:,2*i:2*i+2]);B.plot(np.arange(len(l))*.1,np.maximum(l,-75),color=c,lw=1,label=NM[i])
        B.plot(np.arange(len(L))*.1,np.maximum(L,-75),color='k',lw=.8,label='mix');B.set_ylim(-75,-15);B.set_xlim(0,len(L)*.1);B.legend(fontsize=6,ncol=5,loc='lower right')
    plt.tight_layout();plt.savefig(out,dpi=70)
