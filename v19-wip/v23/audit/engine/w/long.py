import sys,numpy as np,an,matplotlib.pyplot as plt,scipy.signal as sg
d='../snd/';SR=44100;fig,ax=plt.subplots(4,1,figsize=(14,9),gridspec_kw=dict(height_ratios=[3,1,3,1]))
for j,w in enumerate(['nold','nnew']):
    a=an.load(d+w,'long')[:,2:4].mean(1);b=sg.resample_poly(a,1,4);f,t,Z=sg.spectrogram(b,SR//4,nperseg=2048,noverlap=1024);x=ax[2*j];x.pcolormesh(t,f,10*np.log10(Z+1e-14),vmin=-110,vmax=-60,cmap='magma',shading='auto',rasterized=True);x.set_yscale('log');x.set_ylim(60,3000);x.set_title(('before' if j==0 else 'after')+': the town music alone, two and a half minutes at 1 pm',loc='left',fontsize=10)
    h=np.abs(a);n=int(.05*SR);e=np.sqrt((a[:len(a)//n*n].reshape(-1,n)**2).mean(1));ax[2*j+1].plot(np.arange(len(e))*.05,20*np.log10(e+1e-5),lw=.6);ax[2*j+1].set_xlim(0,150);ax[2*j+1].set_ylim(-75,-20)
    # loudness of the notes: peaks of the attacks
    on=np.diff(e);p=[e[i:i+3].max() for i in range(1,len(on)-3) if on[i]>e.max()*.04 and on[i]>=on[i-1] and on[i]>=on[i+1]];p=20*np.log10(np.array(p));print(w,'attacks',len(p),'loudness spread p10..p90',np.percentile(p,[10,50,90]).round(1),'sd',p.std().round(2))
    # self likeness: chroma-ish of 40 s blocks
plt.tight_layout();plt.savefig('../pic/long.png',dpi=60)
