# python3 -I inject.py : rebuilds /tmp/r4/e/index.html = before.html + the WX block (tests/wx-*.js) right before '// ==== JOIN (v20)'
import sys
B='/tmp/r4/e/'
s=open(B+'before.html',encoding='utf8').read()
parts=[open(B+'tests/'+f,encoding='utf8').read().rstrip('\n') for f in ['wx-head.js','wx-tracks.js','wx-film.js']]
blk='\n'.join(parts)+'\n// ==== WX END ====\n'
m='// ==== JOIN (v20)'
assert s.count(m)==1
s=s.replace(m,blk+m)
open(B+'index.html','w',encoding='utf8').write(s)
print('ok',len(s))
