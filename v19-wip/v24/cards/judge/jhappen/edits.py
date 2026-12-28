# python3 -I edits.py IN OUT : V24 card "happen". Engine, ten small things and the clock go into the page (happen.js, one own block directly before the clock may run; no old line is changed); the three big ones go into a second file (far/big.js, tool of card across)
import sys,os
H=os.path.dirname(os.path.abspath(sys.argv[0]));N=os.path.dirname(os.path.dirname(os.path.dirname(H)));sys.path.insert(0,N+'/cards/across');from far import far
s=open(sys.argv[1],encoding='utf8').read();b=open(H+'/happen.js',encoding='utf8').read()
k="BOOT.done();// V20 speed: all is built, the clock may run"
if s.count(k)!=1:print('happen: NOT ONCE (%d)'%s.count(k));sys.exit(1)
s=s.replace(k,b+k);s=far(s,'happen',[H+'/far/big.js'],sys.argv[2])
open(sys.argv[2],'w',encoding='utf8').write(s);print('happen: ok, %d KB in the page'%(len(b)//1024))
