import sys
B='/tmp/claude-0/s/506499491324/scratchpad/v23/two/'
def rep(f,a,b,n=1):
    s=open(B+f).read();c=s.count(a)
    if c!=n: sys.exit(f'{f}: {c} x {a[:60]}')
    open(B+f,'w').write(s.replace(a,b))
# 1. "the purple house ... is mine. the one of logs is yours" came again in every play until five walks were done; first.js keeps in the phone that it was said
rep('flow/six.js',"ONCE=[()=>{const t=(S.trips||[])[0]","TOLD=k=>(tr(()=>localStorage.getItem('mocha-1st'),'')||'').split(',').includes(k),ONCE=[()=>{const t=(S.trips||[])[0]")
rep('flow/six.js',"()=>!(S.hh&&S.hh.n>4)&&near(45,60,16)&&!IN.on?","()=>!(S.hh&&S.hh.n>4)&&!TOLD('house')&&near(45,60,16)&&!IN.on?")
rep('flow/six.js',"()=>!(S.lmp&&S.lmp[0]>0)&&hr()>7&&","()=>!(S.lmp&&S.lmp[0]>0)&&!TOLD('lamp')&&hr()>7&&")
# 2. he told the guy about the guy ("oh! i introduced <name> to juniper today")
rep('flow/more.js',"s=s.replace(/\\bhis visitor\\b/g,'you');if(t)arguments[0]=s}catch(e){er('words',e)}","s=mir(s.replace(/\\bhis visitor\\b/g,'you'));if(t)arguments[0]=s}catch(e){er('words',e)}")
rep('flow/more.js'," {const f=say;say=function(t,d,k){let s=String(t==null?'':t);"," /* what he remembers names the guy; told to the guy himself it is \"you\" */const mir=s=>{const n=S.you&&S.you.name;if(!n||n.length<2)return s;const q=n.trim().replace(/[.*+?^${}()|[\\]\\\\]/g,'\\\\$&');return s.replace(new RegExp('\\\\b(introduced|with|visited|met|showed|helped|taught|told|asked|gave|at|to|for|about) '+q+'(?=[ .,]|$)','gi'),'$1 you').replace(new RegExp('\\\\b(at|to|in|of|from|by|past|with|near|behind) '+q+'[\\'’]s (?=[a-z])','gi'),'$1 your ')};\n {const f=say;say=function(t,d,k){let s=String(t==null?'':t);")
# 3. the lamp button lay over his good night when the lamp was not lit yet
rep('corner/c-line.js',"body.hrcine #yrB{","body.hrcine :is(#yrB,#lmpB){")
print('ok')
