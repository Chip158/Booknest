# mkkit.py : his head and his table (V/eight/shore/kit/ex) become e-kit.js, a block for the inside of the people kit
import re
K='/tmp/claude-0/s/506499491324/scratchpad/v23/eight/shore/kit/ex/'
def rd(f):
    s=open(K+f,encoding='utf8').read()
    s=re.sub(r'/\*.*?\*/','',s,flags=re.S);s=re.sub(r'(?m)^\s*//.*\n','',s);return s.strip()
open('e-kit.js','w',encoding='utf8').write("// V23 shore: the one from over the water. His head and his clothes are only written down here; nothing of it is made before somebody calls WKQ.shore() (not before January 9)\nWKQ.shore=()=>{if(FOLKB.emil)return;\n"+rd('s6-shore.js')+"\n"+rd('p-shore.js')+"\n};\n")
