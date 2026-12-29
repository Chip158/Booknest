# mkall.py : the nine files -> all.js, as the packer wants it (words of other cards only with window.)
import os,re,sys
H=os.path.dirname(os.path.abspath(__file__));F=sorted(f for f in os.listdir(H) if re.match(r'^\d+[a-z]?-.*\.js$',f))
b="\n".join(open(os.path.join(H,f),encoding='utf8').read().strip() for f in F).replace("const GRW=window.__GRW=","const GRW=window.GRW=window.__GRW=",1).replace("(()=>{const PI=Math.PI,V3=THREE.Vector3","(()=>{try{const PI=Math.PI,V3=THREE.Vector3",1)+"\n}catch(e){GRW.err='boot '+e.message;console.error('grow boot',e)}})();\nreturn {ok:1};\n"
b=re.sub(r"(?<![\w.$'])(HAP|MND|PLY|SHT|X24|__FAR|__LMP|__PX|__FLW)(?=\.)",r'window.\1',b);b=re.sub(r'(?<![\w.$])devicePixelRatio','window.devicePixelRatio',b)
open(sys.argv[1] if len(sys.argv)>1 else os.path.join(H,'all.js'),'w',encoding='utf8').write(b)
