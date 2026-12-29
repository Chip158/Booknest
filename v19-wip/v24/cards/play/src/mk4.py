# builds w/4-fight.js out of the old one: keeps the parts that were good, takes the new ones from w/new4.js  (sections marked  //@name )
import re
W='/dev/shm/play/w/';C='/tmp/claude-0/s/506499491324/scratchpad/v24/cards/play/judge-good/4-fight.js'
o=open(C,encoding='utf8').read();n=open(W+'new4.js',encoding='utf8').read();B=open(W+'new4b.js',encoding='utf8').read()
for k,v in re.findall(r'//@@(\w+)\n(.*?)(?=\n//@@|\Z)',B,re.S):
    assert n.count('//@@'+k)==1,k
    n=n.replace('//@@'+k,v)
def cut(a,b):
    i=o.index(a);j=o.index(b,i);return o[i:j]
old={
 'lines':cut("const L={first:","const MOL="),
 'mol':'',
 'pose2':cut("{const f=moPose;moPose=","// ---------- the lens while").replace("[.52,.82+.03*Math.sin(T*9+i),.2]","M.st==='tow'?[.34,.56,-.46]:[.52,.82+.03*Math.sin(T*9+i),.2]").replace("/* (never so far","if(M.st==='tow'&&M.lean)body.rotation.x+=.26*M.lean;/* (never so far").replace("body.rotation.x=clamp(body.rotation.x,-.5,.5)","body.rotation.x=clamp(body.rotation.x,M.face?-.04:M.st==='tow'||M.st==='pull'?-.1:-.3,.5)"),
 'pose':cut("{const f=moPose;moPose=","// ---------- the lens while"),
 'side':cut("const side=PLY.side=","{const f=youUmb;"),
 'hooks':cut("{const f=youUmb;","// ---------- it begins"),
 'heapon':cut("let hl=null;PLY.heapOn","// ---------- what is left tomorrow").replace("hill=(x,y,z,R,H,s)=>","hill=(x,y,z,R,H,s,more)=>").replace("hl=PLY.hill(R,H,s);","hl=PLY.hill(R,H,s,1,more);"),
 'left':cut("// ---------- what is left tomorrow","// ---------- every picture").replace("hill(q.x,f0,q.z,R,H,3);for(let i=0;i<14;i++){const a=r()*P2,d=R*(.95+.4*r());PLY.HP.push({x:q.x+Math.sin(a)*d,y:f0+.03,z:q.z+Math.cos(a)*d,r:.08+.14*r(),k:1,f:.7,a:0,b:1,c:0,t:r()*9})}","hill(q.x,f0,q.z,R,H,3,rim(R,H));PLY.HP.push({k:0});").replace(",r=seeded(77);",";").replace("F.big=1;try{save()}","F.big=1;if(window.HAP&&window.HAP.next)try{window.HAP.next('fight','there is a boot in the heap. it is not mine. tomorrow somebody will miss it.',[H.x,H.z])}catch(e){}try{save()}"),
 'book':cut("const book=A=>","const st=document.createElement"),
}
def f(m):
    k=m.group(1)
    if k not in old: raise SystemExit('no '+k)
    return old[k]
r=re.sub(r'//@(\w+)',f,n)
open(W+'4-fight.js','w',encoding='utf8').write(r);print(len(o),len(r))
