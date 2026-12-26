# second look, round 6: exact replacements, one hit each
V='/tmp/claude-0/s/506499491324/scratchpad/v23/two/'
def rep(f,a,b):
    s=open(V+f).read();assert s.count(a)==1,(f,s.count(a),a[:60]);open(V+f,'w').write(s.replace(a,b))
# 1. "when it gets dark there is a lamp ... you light it" was said at 0:04, in the middle of the good night (0 to 7 o'clock is not before the evening)
rep('flow/six.js',"()=>!(S.lmp&&S.lmp[0]>1)&&hr()<16&&","()=>!(S.lmp&&S.lmp[0]>1)&&hr()>7&&hr()<16&&")
# 2. the paper bags on the snow edge were closed orange boxes near the lens: open at the top now, one looks into the light
a="P=[[-1,0,-1],[1,0,-1],[1,0,1],[-1,0,1],[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]].map(([a,b,c])=>{a*=w*(b?1.1:.9);c*=w*(b?.9:.8);return[x+a*C+c*S_,y+b*h,z-a*S_+c*C,b]});BGI.push(ED.length);for(const [a,b,c,d,k] of [[4,7,6,5,.5],[3,2,6,7,1],[1,0,4,5,.86],[2,1,5,6,.94],[0,3,7,4,.9]])for(const t of [[a,b,c],[a,c,d]]){const v=t.map(i=>P[i]),g=u=>k===.5?u?[1.5,.86,.34]:[.42,.34,.28]:null;ED.push([v,v.map(()=>[0,1,0]),v.map(p=>g(1)||(p[3]?[1.5*k,1.02*k,.56*k]:[2.5*k,1.62*k,.74*k])),v.map(()=>g(0)||[.86*k,.78*k,.66*k])])}})}"
b="P=[0,1,.62].flatMap(b=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,c])=>{a*=w*(.9+.2*b);c*=w*(.8+.1*b);return[x+a*C+c*S_,y+b*h,z-a*S_+c*C,b]}));/* open at the top: one looks into the light */BGI.push(ED.length);for(const [a,b,c,d,k] of [[3,2,6,7,1],[1,0,4,5,.86],[2,1,5,6,.94],[0,3,7,4,.9],[8,11,10,9,0],[10,11,7,6,0],[8,9,5,4,0],[9,10,6,5,0],[11,8,4,7,0]])for(const t of [[a,b,c],[a,c,d]]){const v=t.map(i=>P[i]);ED.push([v,v.map(()=>[0,1,0]),v.map(p=>k?p[3]?[1.32*k,.96*k,.58*k]:[2.6*k,1.72*k,.8*k]:p[3]<1?[3,2.3,1.3]:[2,1.42,.8]),v.map(()=>k?[.86*k,.78*k,.66*k]:[.46,.38,.31])])}})}"
rep('year/3-boats.js',a,b)
rep('year/3-boats.js',"j<30;j++","j<54;j++")
