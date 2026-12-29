import sys
i,o=sys.argv[1:3];s=open(i,encoding='utf8',newline='').read()
def r(a,b):
    global s
    n=s.count(a)
    if n!=1: raise SystemExit('fits %d times: %s'%(n,a[:60]))
    s=s.replace(a,b)
u='\\u2026' if i.endswith('.js') else '\u2026'
r("T=[setTimeout(()=>say('still fetching the town"+u+"'),12000)]","T=[setTimeout(()=>say('still fetching the town"+u+"'),12000),setTimeout(()=>{const e=q('bootT');if(e&&!window.TOWNGO)e.textContent='a slow line. still waiting for the town"+u+"'},45000)]")
r("if(!window.TOWNGO)msg()},90000)","if(!window.TOWNGO)msg()},240000)")
open(o,'w',encoding='utf8',newline='').write(s);print('ok',o)
