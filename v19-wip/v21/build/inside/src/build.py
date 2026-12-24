#!/usr/bin/env python3
# build.py : base2.html + edits.py + a*.js + b*.js -> ../index.html (and a test copy ../w/t)
import re,sys,os,subprocess
D=os.path.dirname(os.path.abspath(__file__));B=D+'/../../../base2.html'
s=open(B,encoding='utf8').read();E=[]
exec(open(D+'/edits.py',encoding='utf8').read())
for i,e in enumerate(E):
    old,new=e[0],e[1];n=s.count(old)
    if n!=1:print('EDIT',i,'found',n,'times:',old[:90]);sys.exit(1)
    s=s.replace(old,new)
rd=lambda f:open(D+'/'+f,encoding='utf8').read().rstrip('\n')+'\n'
A=''.join(rd(f) for f in sorted(os.listdir(D)) if re.fullmatch(r'a\d+\.js',f));Bj=''.join(rd(f) for f in sorted(os.listdir(D)) if re.fullmatch(r'b\d+\.js',f))
for k,t in (('A',A),('B',Bj)):
    m='// ==== V21 INSIDE %s END ===='%k;assert s.count(m)==1;s=s.replace(m,t+m)
open(D+'/../index.html','w',encoding='utf8').write(s)
js='\n;\n'.join(re.findall(r'<script>([\s\S]*?)</script>',s));open(D+'/../w/c.js','w',encoding='utf8').write(js)
r=subprocess.run(['node','--check',D+'/../w/c.js'],capture_output=True,text=True)
if r.returncode:print(r.stderr[:900]);sys.exit(1)
subprocess.run([D+'/../../../mk.sh',D+'/../index.html',D+'/../w/t'],check=True)
print('ok  A %.1f KB  B %.1f KB  edits %d'%(len(A.encode())/1024,len(Bj.encode())/1024,len(E)))
