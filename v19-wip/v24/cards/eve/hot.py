# python3 -I hot.py OUT : after a full build with this card, only this card anew into OUT/test (5 s)
import sys,os,re,json,subprocess
H=os.path.dirname(os.path.abspath(sys.argv[0]));O=sys.argv[1];t=O+'/test/index.html';s=open(t,encoding='utf8').read()
a=s.index('// ==== V25 EVE 1 ====');e='// ==== V25 EVE 1 END ====';b=s.index(e)+len(e);s=s[:a]+open(H+'/1-page.js',encoding='utf8').read().strip()+s[b:];open(t,'w',encoding='utf8').write(s)
OLD={f:open(O+'/test/'+f,'rb').read() for f in sorted(os.listdir(O+'/test'),key=lambda f:os.path.getmtime(O+'/test/'+f)) if f.startswith('far-eve-')}
F=sorted(f for f in os.listdir(H+'/far') if f.endswith('.js') and f[0].isdigit())
q=subprocess.run(['node','/tmp/claude-0/s/506499491324/scratchpad/v24/cards/across/far-pack.js',t,'eve',O]+[H+'/far/'+f for f in F],capture_output=True,text=True)
if q.returncode:raise SystemExit(q.stderr[-1500:])
j=json.loads(q.stdout);n=re.sub(r"ACR\.F\.eve=\{u:'[^']*',W:.*\};\n",lambda m:"ACR.F.eve={u:'%s',W:%s};\n"%(j['u'],j['get']),s,count=1);assert n!=s or j['u'] in s;open(t,'w',encoding='utf8').write(n);print(j['u'],j['raw'],'gz',j['gz'],'br',j['br'])
for f in OLD:
    if not os.path.exists(O+'/test/'+f):open(O+'/test/'+f,'wb').write(OLD[f])   # a page that is just being opened still asks for the old one
