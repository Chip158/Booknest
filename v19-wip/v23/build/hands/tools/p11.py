p='src/1-snow.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("// trees and firs before the lens of our own pictures","// (the boughs of a fir reach a little further than the box it is folded away with: green teeth used to stay in the air)\n{const f=flPeel;flPeel=function(o){if(o&&o.id==='tree'&&o.tree&&!o.tree.maple)o.hw=o.hd=Math.max(o.hw,3.7*(o.tree.s||1));return f.apply(this,arguments)}}\n// trees and firs before the lens of our own pictures")
# the scarf lies folded in the snow, not like a life belt
one("const GEO={},geo=k=>GEO[k]||(GEO[k]=k==='scarf'?scarfG(1,'#C4473A','#F2E7D2'):mergeParts(IT[k].g,null))","const GEO={},geo=k=>GEO[k]||(GEO[k]=k==='scarf'?scarfG(1,'#C4473A','#F2E7D2'):k==='scarfL'?scarfL('#C4473A','#F2E7D2'):mergeParts(IT[k].g,null))")
one("// what lies in the snow today:","function scarfL(a,b){const L=[];for(let j=0;j<3;j++)for(let i=0;i<5;i++)L.push(q_('sp:8,6',(i+j)%2?b:a,[-.165+i*.0825+(j%2?.012:-.01),.032+j*.050,(j-1)*.012],[.050,.034,.078-.006*j],[0,(j-1)*.10,0]));for(let i=0;i<3;i++)L.push(q_('b',i%2?a:b,[.215+i*.045,.05-i*.014,.02+i*.012],[.046,.022,.12],[0,-.2,-.25]));for(let i=0;i<4;i++)L.push(q_('c',a,[.355,.014,-.012+i*.028],[.006,.05,.006],[0,0,1.4]));return mergeParts(L,null)}\n// what lies in the snow today:")
one("const e=SNW.ed,m=e.m,a=e.a+e.o,[u,f]=t.home,","const e=SNW.ed,m=e.m,a=e.a+e.o,[u,f]=t.home,nk=IT[t.k].neck;if(nk)t.g.geometry=geo('scarfL');const ")
one("t.g.position.set(x,fy(x,z)+(IT[t.k].neck?.10:.045),z);t.g.scale.setScalar(IT[t.k].neck?.17:","t.g.position.set(x,fy(x,z)+(nk?.012:.045),z);t.g.scale.setScalar(nk?1:")
one("if(IT[t.k].neck)t.g.rotation.set(0,a,0);else if(IT[t.k].top","if(nk)t.g.rotation.set(0,a+.25,0);else if(IT[t.k].top")
one("function pin(t){const m=SNW.ed.m;","function pin(t){if(IT[t.k].neck)t.g.geometry=geo('scarf');const m=SNW.ed.m;")
one("t.g.scale.setScalar(IT[t.k].neck?.2:1.1);","if(IT[t.k].neck)t.g.geometry=geo('scarfL');t.g.scale.setScalar(IT[t.k].neck?1.3:1.1);")
# ten things, two rows, as wide as the picture allows
one("L.forEach((k,i)=>{const row=i<5?0:1,c=i%5,n=row?L.length-5:5,u=(c-(n-1)/2)*(row?.31:.37),f=m.b[0]+.56+row*.56;thing(k,[u,f])});","{const D0=innerHeight>innerWidth?1.95+H*1.2:H*.7+2.6,hf=Math.tan(LENS.fs*Math.PI/360)*Math.min(1,innerWidth/innerHeight);e.sp=row=>Math.min(.62,(D0*(STYLE.fovK||1)*.97-m.b[0]-.56-row*.52)*hf*2*.86/5)}L.forEach((k,i)=>{const row=i<5?0:1,c=i%5,n=row?L.length-5:Math.min(5,L.length),u=(c-(n-1)/2)*e.sp(row)+(k==='stick'?.10:0),f=m.b[0]+.56+row*.52;thing(k,[u,f])});")
one("t.home=[(n%5-2)*(n>4?.31:.37),m.b[0]+.62+Math.floor(n/5)*.50];","t.home=[(n%5-2)*e.sp(n>4?1:0),m.b[0]+.56+Math.min(1,Math.floor(n/5))*.52];")
# while the three of them are at it, his other stories wait
one("// what Mocha thinks of it: one line","{const f=say;say=function(){if((SNW.sc||SNW.ed)&&!HH.my&&!arguments[2])return;return f.apply(this,arguments)}}\n// what Mocha thinks of it: one line")
open(p,'w',encoding='utf8').write(s)
