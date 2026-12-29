# python3 -I hot.py OUT : after a full build, only the second file (and the page part) of this card anew into OUT/test (5 s)
import sys,os,re,json,subprocess
H=os.path.dirname(os.path.abspath(sys.argv[0]));O=sys.argv[1];t=O+'/test/index.html';s=open(t,encoding='utf8').read()
a=s.index('// ==== V25 ROOMS 0 ====');e='// ==== V25 ROOMS 0 END ====';b=s.index(e)+len(e);s=s[:a]+open(H+'/1-page.js',encoding='utf8').read().strip()+s[b:]
a=s.index('// ==== V25 LENS ====');e='// ==== V25 LENS END ====';b=s.index(e)+len(e);s=s[:a]+open(H+'/../lens/main.js',encoding='utf8').read().strip()+s[b:];open(t,'w',encoding='utf8').write(s)
q=subprocess.run(['node','/tmp/claude-0/s/506499491324/scratchpad/v24/cards/across/far-pack.js',t,'rooms',O]+[H+'/far/'+f for f in sorted(os.listdir(H+'/far')) if f.endswith('.js')],capture_output=True,text=True)
if q.returncode:raise SystemExit((q.stderr or 'failed')[-1500:])
j=json.loads(q.stdout);n=re.sub(r"ACR\.F\.rooms=\{u:'[^']*',W:.*\};\n",lambda m:"ACR.F.rooms={u:'%s',W:%s};\n"%(j['u'],j['get']),s,count=1);assert n!=s or j['u'] in s;open(t,'w',encoding='utf8').write(n);print(j['u'],j['raw'],'gz',j['gz'],'br',j['br'])
