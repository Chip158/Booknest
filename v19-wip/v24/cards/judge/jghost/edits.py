# judge's copy of card ghost: the whole card goes into the second file ("ghost"), fetched while the window is still fogged. In the page: 3 lines (load, and the save keeps x24.sh by itself)
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]));C=os.path.dirname(H);C=os.path.dirname(C);sys.path.insert(0,C+'/across');from far import far
G=os.environ.get('GHOST_SRC') or C+'/ghost'
END="BOOT.done();// V20 speed: all is built, the clock may run"
assert s.count(END)==1
F=['1-cloth.js','2-fly.js','3-secrets.js','4-see.js','4b-line.js','5-tale.js','6-day.js','9-end.js']
import re
b='\n'.join(open(os.path.join(H if os.path.exists(os.path.join(H,f)) else G,f),encoding='utf8').read().strip() for f in F)
b=b.replace("typeof HAP!=='undefined'?HAP:null",'window.HAP||null');b=b.replace("a.wait=60;F.pk.visible=false","a.wait=60;if(F.pk)F.pk.visible=false");b=re.sub(r"(?<![\w.$'])(GRW|HAP|MND|__LMP|__FLW)(?=\.)",r'window.\1',b)+'\nreturn {ok:1};\n'
open(H+'/all.js','w',encoding='utf8').write(b)
s=far(s,'ghost',[H+'/all.js'],sys.argv[2])
s=s.replace(END,"// ==== V24 GHOST PAGE ====\nsetTimeout(()=>ACR.load('ghost').catch(e=>console.warn('ghost later',e.message)),2500);\n// ==== V24 GHOST PAGE END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v24 jghost ok')
