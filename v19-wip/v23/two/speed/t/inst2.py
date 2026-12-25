# python3 -I inst2.py DIR_IN DIR_OUT : writes a diary of the start into window.__tr
import sys,os,shutil
a,b=sys.argv[1:3];os.makedirs(b,exist_ok=True);shutil.copy(a+'/three.min.js',b)
s=open(a+'/index.html',encoding='utf8').read()
def one(x,y,must=1):
    global s
    n=s.count(x)
    if n!=1:
        print('NOT ONCE',n,x[:70]);
        if must:sys.exit(1)
        return
    s=s.replace(x,y)
TR="(window.__tr=window.__tr||[]).push([Math.round(performance.now()),%s]);"
one(" B.done=()=>{B.dead=0;"," B.done=()=>{"+TR%"'done'"+"B.dead=0;")
one("document.body.classList.add('krcine','lmpon');M.far1(1);if(BOOT.el)try{order()}",TR%"'arrive '+k+' IN '+IN.on+IN.ph"+"document.body.classList.add('krcine','lmpon');M.far1(1);if(BOOT.el)try{order()}",0)
one("const t0=performance.now(),G=F.log,rm=IN.on?IN.pid:'';",TR%"'pfBoot room '+(IN.on?IN.pid:'-')"+"const t0=performance.now(),G=F.log,rm=IN.on?IN.pid:'';",0)
one("const t0=performance.now(),K=khr(),rm=IN.on?IN.pid:''",TR%"'pfBoot room '+(IN.on?IN.pid:'-')"+"const t0=performance.now(),K=khr(),rm=IN.on?IN.pid:''",0)
one("const end=e=>{PF.busy=0;PF.rdy=1;","const end=e=>{"+TR%"'ready'"+"PF.busy=0;PF.rdy=1;")
one("t1=t1||performance.now();if(performance.now()-t1<6000",TR%"'show? n'+n+' IN'+IN.on+' fro'+FRO.L.length+' '+FRO.L.filter(q=>seen(q[0])).length"+"t1=t1||performance.now();if(performance.now()-t1<6000",0)
one("B.show=()=>{const e=B.el;if(!e)return;","B.show=()=>{const e=B.el;if(!e)return;"+TR%"'SHOWN'")
x="LM.ld[n]=Math.max(LM.ld[n]||0,Math.round(d*10)/10);"
one(x,x+"{const Y=LM.tl=LM.tl||{},y=Y[n]=Y[n]||[Math.round(t0),0,0,0];y[1]=Math.round(t0+d);y[2]=Math.round((y[2]+d)*10)/10;y[3]++}")
open(b+'/index.html','w',encoding='utf8').write(s)
