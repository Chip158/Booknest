# plot.py out.png title fileA [fileB]: waveform + momentary loudness with one-shot marks; A|B side by side
import sys,json,numpy as np,matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
sys.path.insert(0,'/tmp/r4/f/tests');from sc_ana import stats
out,title=sys.argv[1],sys.argv[2];fs=sys.argv[3:]
fig,ax=plt.subplots(2,len(fs),figsize=(7*len(fs),5.2),squeeze=False,sharey='row')
for j,f in enumerate(fs):
    s,(t,L,x,sr,J)=stats(f);tt=np.arange(len(x))/sr
    a=ax[0][j];a.plot(tt[::20],x[::20,0],lw=.3,color='#7a5cc8');a.plot(tt[::20],x[::20,1],lw=.3,color='#d08a3c',alpha=.6);a.set_ylim(-1,1);a.axhline(1,color='r',lw=.5);a.axhline(-1,color='r',lw=.5)
    a.set_title('%s  %s\npeak %.1f dBFS  clip %d  I %.1f LUFS  Mmax %.1f'%(f.split('/')[-1].replace('.json',''),s['scene'],s['peak'],s['clip'],s['I'],s['Mmax']),fontsize=9)
    b=ax[1][j];b.plot(t,L,lw=.8,color='#333');b.set_ylim(-75,-10);b.set_xlabel('s');b.set_ylabel('momentary LUFS-ish');b.grid(alpha=.3)
    for e in J['log']:
        if e['k']=='sfx' and e['g']>0:b.axvline(e['t'],color='#c33',lw=.4,alpha=.5);b.text(e['t'],-14-(hash(e['n'])%6)*2.2,e['n'],fontsize=5,rotation=0,color='#933')
        elif e['k']=='bab':b.axvline(e['t'],color='#39c',lw=.4,alpha=.5)
        elif e['k']=='mark':b.axvline(e['t'],color='g',lw=1.2);b.text(e['t'],-72,e['n'],fontsize=7,color='g')
fig.suptitle(title,fontsize=11);fig.tight_layout();fig.savefig(out,dpi=110)
