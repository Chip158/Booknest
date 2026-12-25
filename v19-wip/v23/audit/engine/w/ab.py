# ab.py DIRA DIRB names OUT : before above after, plus numbers
import sys,json,numpy as np,an
import matplotlib.pyplot as plt, scipy.signal as sg
A,B,ns,out=sys.argv[1:5];ns=ns.split(',');SR=44100
fig,ax=plt.subplots(len(ns)*2,1,figsize=(13,2.5*2*len(ns)));ax=np.atleast_1d(ax)
for q,n in enumerate(ns):
    for j,(d,t) in enumerate([(A,'before'),(B,'after')]):
        a=an.load(d,n)[int(2.5*SR):];M=a[:,:2];P=an.phone(M);I=an.lufs(M)[0];IP=an.lufs(P)[0];st=[an.lufs(an.phone(a[:,2*i:2*i+2]))[0] for i in range(1,5)];lp,_=an.loop(a[:,4:6])
        r=dict(LUFS=round(I,1),phone=round(IP,1),peak=round(float(20*np.log10(np.abs(M).max()+1e-9)),1),hi2_5k=round(float(an.band(M,2000,5000)),1),low=round(float(an.band(M,20,300)),1),phone_music=round(st[0],1),phone_surr=round(st[1],1),phone_fx=round(st[2],1),phone_voice=round(st[3],1),loop=[round(float(lp[0]),1),round(float(lp[1]),2)],clicks=len(an.clicks(M)))
        print(n,t,json.dumps(r));f,tt,Z=sg.spectrogram(P.mean(1),SR,nperseg=2048,noverlap=1400);x=ax[q*2+j];x.pcolormesh(tt,f,10*np.log10(Z+1e-14),vmin=-108,vmax=-58,cmap='magma',shading='auto',rasterized=True);x.set_yscale('symlog',linthresh=400);x.set_ylim(250,12000);x.set_yticks([300,1000,2000,5000,10000]);x.set_yticklabels(['300','1k','2k','5k','10k']);x.set_title(f"{n} {t}, through a phone speaker: {r['phone']} LUFS, music {r['phone_music']}, surroundings {r['phone_surr']}",fontsize=9,loc='left')
plt.tight_layout();plt.savefig(out,dpi=62)
