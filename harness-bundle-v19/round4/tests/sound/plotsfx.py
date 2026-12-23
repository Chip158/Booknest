# per-sound level plot: loudest 100 ms (K-weighted) for the new and changed call sites, v18 | base4 | after; plus voices
import sys,numpy as np,matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt;sys.path.insert(0,'/tmp/r4/f/tests')
from ana import load,met;from voxtab import tab
W='/tmp/r4/f/wav/';_,V=load(W+'v18.json');_,B=load(W+'base.json');_,N=load(W+'new.json')
ks=[k for k in N if not k.startswith('RAW')]+['RAW wdoff']
def g(R,k):
    if k not in R:return np.nan
    m=met(*R[k][:2]);return m['l100'] if m['peak']>-170 else np.nan
fig,ax=plt.subplots(1,2,figsize=(16,9),gridspec_kw={'width_ratios':[1.25,1]})
y=np.arange(len(ks));a=ax[0]
for off,R,c,l in [(-.27,V,'#9aa','v18 (approved)'),(0,B,'#d08a3c','base4 (before)'),(.27,N,'#7a5cc8','after')]:a.barh(y+off,[g(R,k)+80 for k in ks],height=.26,left=-80,color=c,label=l)
a.set_yticks(y);a.set_yticklabels(ks,fontsize=7);a.invert_yaxis();a.set_xlabel('loudest 100 ms, K-weighted (LUFS-ish), as heard (bus, master)');a.grid(axis='x',alpha=.3);a.legend(fontsize=8);a.set_xlim(-80,-20);a.set_title('one-shots at their real call settings and distances',fontsize=10)
T={b:tab(W+'vox-%s.json'%b) for b in ['v18','base','new']};vk=sorted(T['base'],key=lambda k:-(T['base'][k]['l100'] or -99));y=np.arange(len(vk));a=ax[1]
for off,b,c,l in [(-.27,'v18','#9aa','v18'),(0,'base','#d08a3c','base4'),(.27,'new','#7a5cc8','after')]:a.barh(y+off,[(T[b][k]['l100'] or np.nan)+40 for k in vk],height=.26,left=-40,color=c,label=l)
a.set_yticks(y);a.set_yticklabels([k+' ('+str(T['base'][k]['v'][0])+')' for k in vk],fontsize=7);a.invert_yaxis();a.set_xlim(-40,-10);a.grid(axis='x',alpha=.3);a.legend(fontsize=8);a.set_title('babble voices, one line at 1.5 m (median of 3)',fontsize=10)
fig.tight_layout();fig.savefig('/tmp/r4/f/shots/levels-sounds-voices.png',dpi=100)
