# inst.py IN.html OUT.html MAP.json : counts every catch at run time
import re,sys,json
s=open(sys.argv[1],encoding='utf8').read()
a=s.rfind('<script>\n');b=s.find('</script>',a);src=s[a+8:b];M=[];n0=s[:a+8].count('\n')
out=[];p=0
for m in re.finditer(r'\bcatch(?:\((\w+)\))?\{',src):
    i=len(M);ln=n0+src.count('\n',0,m.start())+1 if False else 0
    M.append([m.start(),src[max(0,m.start()-160):m.start()+60]])
    v=m.group(1) or '__e';out.append(src[p:m.start()]);out.append('catch('+v+'){self.__CE&&self.__CE('+str(i)+','+v+');');p=m.end()
out.append(src[p:]);o=''.join(out)
# line numbers
pos=[x.start() for x in re.finditer('\n',src)];import bisect
for x in M:x[0]=n0+1+bisect.bisect_left(pos,x[0])
open(sys.argv[2],'w',encoding='utf8').write(s[:a+8]+o+s[b:]);json.dump(M,open(sys.argv[3],'w'));print('catches',len(M))
