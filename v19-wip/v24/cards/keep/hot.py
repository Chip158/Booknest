# python3 -I hot.py OUT : after a full build, only this card anew into OUT/test (5 s)
import sys,os,re,json,subprocess
H=os.path.dirname(os.path.abspath(sys.argv[0]));O=sys.argv[1];t=O+'/test/index.html';s=open(t,encoding='utf8').read()
a=s.index('// ==== V24 KEEP 1 ====');e='// ==== V24 KEEP 1 END ====';b=s.index(e)+len(e);s=s[:a]+open(H+'/1-page.js',encoding='utf8').read().strip()+s[b:];open(t,'w',encoding='utf8').write(s)
q=subprocess.run(['node','/tmp/claude-0/s/506499491324/scratchpad/v24/cards/across/far-pack.js',t,'keep',O]+[H+'/far/'+f for f in ['1-snap.js','2-hand.js','3-album.js','4-next.js','9-end.js']],capture_output=True,text=True)
if q.returncode:raise SystemExit(q.stderr[-1500:])
j=json.loads(q.stdout);n=re.sub(r"ACR\.F\.keep=\{u:'[^']*',W:.*\};\n",lambda m:"ACR.F.keep={u:'%s',W:%s};\n"%(j['u'],j['get']),s,count=1);assert n!=s or j['u'] in s;open(t,'w',encoding='utf8').write(n);print(j['u'],j['raw'],'gz',j['gz'],'br',j['br'])
