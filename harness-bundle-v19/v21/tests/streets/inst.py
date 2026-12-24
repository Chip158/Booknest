import re,sys
s=open('/tmp/v21/streets/index.html',encoding='utf8').read()
s=s.replace("function put(key,P,N,C,U,I,A){","function put(key,P,N,C,U,I,A){if(window.__tg){const t=window.__TT||(window.__TT={});t[window.__tg]=(t[window.__tg]||0)+I.length/3}",1)
i=s.index('// ==== V21 STREETS A ====');j=s.index('// ==== V21 STREETS A END ====')
A=s[i:j];n=0
def tag(m):
    global n;n+=1;return "window.__tg='s%02d %s';"%(n,m.group(1)[:40].replace("'",""))+m.group(0)
A=re.sub(r'(?m)^ *// (.{0,60})',lambda m:tag(m),A)
# per-item tags
A=A.replace("{K.job='streets';","{K.job='streets';for(const nm of ['hydrant','post','bin','lantern','steps','bench','lamp3','bollard','barrel','crate','tuft','bulbs','sign','wall','planks']){const f=K[nm];if(f)K[nm]=(...a)=>{const t=window.__tg;window.__tg=nm;try{return f(...a)}finally{window.__tg=t}}}",1)
s=s[:i]+A+s[j:]
s=s.replace("V21.build.park=(p,grp)=>{","V21.build.park=(p,grp)=>{window.__tg='park';",1)
s=s.replace("if(U)b.uv=true;","if(U)b.uv=true;if(wx>73.5&&wx<76&&wz>19.5&&wz<21.5){(window.__PL=window.__PL||[]).push((window.__tg||'-')+'@'+wx.toFixed(2)+','+wz.toFixed(2)+':'+n+':'+key+':'+new Error().stack.split('\\n').slice(2,6).map(x=>x.trim().slice(0,70)).join('<'))}",1)
open(sys.argv[1]+'/index.html','w',encoding='utf8').write(s)
print(n)
