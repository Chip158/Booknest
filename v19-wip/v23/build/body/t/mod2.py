p='src/body.js';s=open(p,encoding='utf8').read();t=open('src/touch.js',encoding='utf8').read()
a="// ---------- the layer itself, after the kit and the verbs of the town ----------"
assert s.count(a)==1
s=s.replace(a,t.strip()+"\n"+a)
open(p,'w',encoding='utf8').write(s)
