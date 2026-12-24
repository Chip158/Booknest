# inj.py : base2 + src/gumA.js + src/gumB.js + line edits -> index.html and test copy t
import re,subprocess,sys
S='/tmp/claude-0/s/506499491324/scratchpad/v21/';B=S+'build/gum/'
s=open(S+'base2.html',encoding='utf8').read()
def put(name,f):
    global s
    a='// ==== V21 GUM %s ====';i=s.index(a%name);i=s.index('\n',i)+1;j=s.index('// ==== V21 GUM %s END ===='%name)
    s=s[:i]+open(B+'src/'+f,encoding='utf8').read().rstrip('\n')+'\n'+s[j:]
put('A','gumA.js');put('B','gumB.js')
try:
    import importlib.util as u;sp=u.spec_from_file_location('ed',B+'src/edits.py');m=u.module_from_spec(sp);sp.loader.exec_module(m)
    for a,b in m.E:
        assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
except FileNotFoundError: pass
open(B+'index.html','w',encoding='utf8').write(s)
subprocess.run([S+'mk.sh',B+'index.html',B+'t'],check=True)
js='\n;\n'.join(re.findall(r'<script>([\s\S]*?)</script>',s));open(B+'src/c.js','w').write(js)
r=subprocess.run(['node','--check',B+'src/c.js'],capture_output=True,text=True);print('syntax',r.returncode,r.stderr[:600]);print('new KB',round((len(s)-len(open(S+'base2.html',encoding='utf8').read()))/1024,1))
sys.exit(r.returncode)
