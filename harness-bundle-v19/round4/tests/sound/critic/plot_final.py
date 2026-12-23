# final-levels.png: one-shots v18 | base4 (before) | builder | critic (after); babble level vs distance, ref 3 (v18/base4/builder) vs 2.5 (critic)
import sys,math,numpy as np,matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt;sys.path.insert(0,'/tmp/r4/f/tests')
from ana import load,met
W='/tmp/claude-0/s/572950046746/scratchpad/wavjson/';_,V=load(W+'v18.json');_,B=load(W+'base.json');_,N=load(W+'new.json');_,C=load(W+'crit.json')
C=dict(C);C['NEW finger on glass scrib g.1 x9 /330ms']=C.pop('CRIT finger on glass scrib g.2 x9 /330ms')
ks=[k for k in N if not k.startswith('RAW')]
def g(R,k):
    if k not in R:return np.nan
    m=met(*R[k][:2]);return m['l100'] if m['peak']>-170 else np.nan
fig,ax=plt.subplots(1,2,figsize=(16,9),gridspec_kw={'width_ratios':[1.4,1]})
y=np.arange(len(ks));a=ax[0]
for off,R,c,l in [(-.3,V,'#9aa','v18 (approved)'),(-.1,B,'#d08a3c','base4 (before)'),(.1,N,'#c9b8ef','builder'),(.3,C,'#7a5cc8','after (critic)')]:a.barh(y+off,[g(R,k)+80 for k in ks],height=.2,left=-80,color=c,label=l)
a.set_yticks(y);a.set_yticklabels([k.replace('scrib g.1','scrib g.1 → g.2') for k in ks],fontsize=7);a.invert_yaxis();a.set_xlabel('loudest 100 ms, K-weighted (LUFS-ish), as heard');a.grid(axis='x',alpha=.3);a.legend(fontsize=8,loc='lower right');a.set_xlim(-80,-20)
a.axvline(-54,color='#c33',lw=.8,ls='--');a.text(-53.6,len(ks)-1,'quietest approved v18 (-54)',fontsize=7,color='#c33');a.set_title('one-shots at their real call settings (NEW rows: base4 call settings; FIX rows: the builder trims, same in after)',fontsize=10)
def bg(d,ref,mx=12):return max(.05,1/(1+(d/ref)**2)*min(1,(mx-d)/(mx*.2))) if d<mx else 1e-6
d=np.linspace(.3,12.5,250);a=ax[1]
a.plot(d,[20*math.log10(bg(x,3)) for x in d],color='#d08a3c',label='babble ref 3 m (v18, base4, builder)');a.plot(d,[20*math.log10(bg(x,2.5)) for x in d],color='#7a5cc8',label='babble ref 2.5 m (after)')
a.set_ylim(-40,1);a.set_xlabel('distance to the listener, m');a.set_ylabel('voice gain, dB');a.grid(alpha=.3);a.legend(fontsize=8);a.set_title('voices: same up close (-0.7 dB at 1.5 m), fade sooner (-2.4 dB at 5 m)',fontsize=10)
fig.tight_layout();fig.savefig('/tmp/r4/f/shots/final-levels.png',dpi=100)
