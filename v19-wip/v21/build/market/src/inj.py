# builds ../index.html (and the test copy ../t) from base2.html + a.js + b.js + edits.py
import re,subprocess,os,sys
D='/tmp/claude-0/s/506499491324/scratchpad/v21/';H=D+'build/market/'
s=open(D+'base2.html',encoding='utf8').read()
def put(tag,f):
    global s
    a=f'// ==== V21 MARKET {tag} ==== ';i=s.index(a);j=s.index('\n',i)+1;k=s.index(f'// ==== V21 MARKET {tag} END ====',j)
    s=s[:j]+open(H+'src/'+f,encoding='utf8').read().rstrip('\n')+'\n'+s[k:]
open(H+'src/a.js','w').write(''.join(open(H+f'src/a{i}.js').read() for i in (1,2,3,4,5) if os.path.exists(H+f'src/a{i}.js')))
put('A','a.js');put('B','b.js')
exec(open(H+'src/edits.py',encoding='utf8').read())
for old,new in EDITS:
    assert s.count(old)==1,(s.count(old),old[:90]);s=s.replace(old,new)
open(H+'index.html','w',encoding='utf8').write(s)
js='\n;\n'.join(re.findall(r'<script>([\s\S]*?)</script>',s));open(H+'work/c.js','w').write(js)
r=subprocess.run(['node','--check',H+'work/c.js'],capture_output=True,text=True)
if r.returncode:print(r.stderr[:1500]);sys.exit(1)
subprocess.run([D+'mk.sh',H+'index.html',H+'t'],check=True)
print('ok a',len(open(H+'src/a.js').read()),'b',len(open(H+'src/b.js').read()))
