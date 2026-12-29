# quick: puts main.js anew into a built test page (OUT/test/index.html)
import sys,re
p=sys.argv[1]+'/test/index.html';s=open(p,encoding='utf8').read();a=s.index('// ==== V25 LENS ====');b=s.index('// ==== V25 LENS END ====');m=open('/tmp/claude-0/s/506499491324/scratchpad/v24/cards/lens/main.js',encoding='utf8').read().strip();m=m[:m.index('// ==== V25 LENS END ====')]
open(p,'w',encoding='utf8').write(s[:a]+m+s[b:]);print('ok')
