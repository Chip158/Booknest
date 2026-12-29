# python3 -I edits.py IN OUT : v24 card "ghost" (the guest sheet). The whole card is the second file "ghost"; in the page only one line that fetches it while the window is still fogged. No old line of the game is changed.
import sys,os,re,subprocess
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]));N='/tmp/claude-0/s/506499491324/scratchpad/v24';sys.path.insert(0,N+'/cards/across');from far import far
END="BOOT.done();// V20 speed: all is built, the clock may run";assert s.count(END)==1
F=['1-cloth.js','2-fly.js','3-secrets.js','3b-stage.js','3c-way.js','4-see.js','4b-line.js','5-tale.js','6-day.js','6b-land.js','9-end.js'];O=os.path.dirname(os.path.abspath(sys.argv[2]))
b='\n'.join(open(os.path.join(H,f),encoding='utf8').read().strip() for f in F if os.path.exists(os.path.join(H,f)))
b=b.replace("typeof HAP!=='undefined'?HAP:null",'window.HAP||null');b=re.sub(r"(?<![\w.$'])(GRW|HAP|MND|PLY|X24|__LMP|__FLW)(?=\.)",r'window.\1',b)+'\nreturn {ok:1};\n'
a=os.path.join(O,'.ghost-all.js');open(a,'w',encoding='utf8').write(b)
s=far(s,'ghost',[a],sys.argv[2]);os.remove(a)
s=s.replace(END,"// ==== V24 GHOST PAGE ====\nsetTimeout(()=>ACR.load('ghost').catch(e=>console.warn('ghost later',e.message)),2500);\n// ==== V24 GHOST PAGE END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v24 ghost ok')
