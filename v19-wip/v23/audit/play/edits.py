# python3 -I edits.py IN OUT : V23 "play": snow people (src/1-snow.js) and fishing with a rod (src/2-fish.js), one own block before BOOT.done(); ONLY=snow|fish builds one of them
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(__file__))
L=[f for f in ('1-snow.js','2-fish.js') if os.path.exists(H+'/src/'+f) and os.environ.get('ONLY',f[2:6]).startswith(f[2:6])]
B='// ==== V23 PLAY ====\n'+'\n'.join(open(H+'/src/'+f,encoding='utf8').read().strip() for f in L)+'\n// ==== V23 PLAY END ====\n'
i=s.rindex('BOOT.done();');assert s.count('BOOT.done();')>=1
s=s[:i]+B+s[i:]
open(sys.argv[2],'w',encoding='utf8').write(s)
