# python3 -I edits.py IN OUT : V24 card "side": Mocha is simply at his side (1-side.js in the first file, far/doings.js in the second)
import sys,os
N='/tmp/claude-0/s/506499491324/scratchpad/v24';H=os.path.dirname(os.path.abspath(sys.argv[0]));END="BOOT.done();// V20 speed: all is built, the clock may run"
s=open(sys.argv[1],encoding='utf8').read();assert s.count(END)==1
s=s.replace(END,open(H+'/1-side.js',encoding='utf8').read().strip()+'\n'+END)
# (judge4) he walks half a step beside him all evening, so the thumb brushes him every few seconds: "oop!" was a third of all he said (83 of 156 sentences in an hour of Dec 31). He still squishes every time; the small sound comes at most every 15 seconds, the word at most every two and a half minutes
A="if(now-V21P.oopT>6000){V21P.oopT=now;moV.sv-=2.2;try{sfx('boo',{x:G.x,z:G.z,g:.35,k:1.5})}catch(e){}if(bubbleT<=0)say('oop!',1.2);0}"
assert s.count(A)==1,'side: oop %d'%s.count(A)
s=s.replace(A,"if(now-V21P.oopT>6000){V21P.oopT=now;moV.sv-=2.2;if(now-(V21P.oopS||-1e9)>15000){V21P.oopS=now;try{sfx('boo',{x:G.x,z:G.z,g:.35,k:1.5})}catch(e){}}if(bubbleT<=0&&now-(V21P.oopW||-1e9)>15e4){V21P.oopW=now;say('oop!',1.2)}0}")
sys.path.insert(0,N+'/cards/across');from far import far;s=far(s,'side',[H+'/far/doings.js'],sys.argv[2])
open(sys.argv[2],'w',encoding='utf8').write(s);print('v24 side ok')
