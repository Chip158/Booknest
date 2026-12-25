import sys,numpy as np,an
SR=44100
for k in sys.argv[1:]:
    d,n=k.rsplit('/',1);a=an.load(d,n)[int(3*SR):]
    for m,i in [('tune',2),('around',4)]:
        _,L=an.lufs(an.phone(a[:,i:i+2]));L=np.convolve(L,np.ones(10)/10,'same');q=np.percentile(L,95);on=L>q-12;run=mx=0
        for v in on:
            run=run+1 if v else 0;mx=max(mx,run)
        print(k,m,'loud part %.0f'%q,'quiet part (5%%) %.0f'%np.percentile(L,5),'there %.0f%% of the time'%(on.mean()*100),'longest without a pause %.0f s'%(mx*.1))
