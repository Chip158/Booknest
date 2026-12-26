import sys
B='/tmp/claude-0/s/506499491324/scratchpad/v23/two/'
def rep(f,a,b,n=1):
    s=open(B+f).read();c=s.count(a)
    if c!=n: sys.exit(f'{f}: {c} x {a[:60]}')
    open(B+f,'w').write(s.replace(a,b))
# 6. "see that door? go fish with wendell": a plan of his from the diary was told as something that happened there
rep('flow/six.js',"hhHere=function(){return pend()||f.apply(this,arguments)}}","hhHere=function(){const p=pend();if(p)return p;const r=f.apply(this,arguments);/* a plan of his (\"go fish with wendell\") is nothing that happened here */return /^(?:see that door\\? |right t?here\\. |oh! )?(?:go|visit|buy|learn|try|find|catch|write|paint|plant|bake|meet|finish|take|give) /i.test(r||'')?'':r}}")
print('ok')
