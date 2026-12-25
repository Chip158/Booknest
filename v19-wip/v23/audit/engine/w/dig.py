# dig.py DIR name OUT t0 t1 : close look at one stem (surroundings) : wave + spectrogram
import sys,numpy as np,an,matplotlib.pyplot as plt,scipy.signal as sg
d,n,out,t0,t1=sys.argv[1:6];ch=int(sys.argv[6]) if len(sys.argv)>6 else 4;SR=44100;a=an.load(d,n)[int(float(t0)*SR):int(float(t1)*SR),ch:ch+2];m=a.mean(1)
fig,ax=plt.subplots(2,1,figsize=(13,6));ax[0].plot(np.arange(len(m))/SR,m,lw=.4);ax[0].set_title(f'{n} crest {20*np.log10(np.abs(m).max()/m.std()):.1f} dB, width {np.corrcoef(a[:,0],a[:,1])[0,1]:.2f}')
f,t,Z=sg.spectrogram(m,SR,nperseg=1024,noverlap=900);ax[1].pcolormesh(t,f,10*np.log10(Z+1e-14),vmin=-112,vmax=-66,cmap='magma',shading='auto',rasterized=True);ax[1].set_ylim(0,8000);plt.tight_layout();plt.savefig(out,dpi=60)
