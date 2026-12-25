p='src/1-snow.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("(SNW.n|0)>2||","(SNW.n|0)>0||")
one("const a=YOU.yaw,lawn=(x,z)=>{try{return floorType(x,z)==='grass'}catch(e){return false}};if(!lawn(x,z)||!lawn(x+Math.sin(a)*.9,z+Math.cos(a)*.9)||!free(x+Math.sin(a)*.66,z+Math.cos(a)*.66,.2))return 0;if(SNW.L.some(b=>hy(b.x-x,b.z-z)<2.2)||SNW.men","const w=SNW.L.some(b=>b.r>.3&&hy(b.x-x,b.z-z)<16)||SNW.men.some(m=>m.fr&&m.b.length<3&&hy(m.x-x,m.z-z)<14);if(!w&&SNW.sc_<2.5)return 0;if(!lawn(x,z)||scoop(x,z)==null)return 0;if(SNW.L.some(b=>b.r<=.3&&hy(b.x-x,b.z-z)<(w?6:2.2))||SNW.men")
one("const w=SNW.L.some(b=>b.r>.3&&hy(b.x-x,b.z-z)<16)||SNW.men.some(m=>m.fr&&m.b.length<3&&hy(m.x-x,m.z-z)<14);if(w){if(SNW.sc_<1.3)return 0;","if(w){if(SNW.sc_<1.3)return 0;")
one("if(SNW.sc_<2.5)return 0;const q=SET.snq","const q=SET.snq")
one("const a=YOU.yaw,x=YOU.x+Math.sin(a)*.66,z=YOU.z+Math.cos(a)*.66;const b=SNW.cur=mkBall(x,z,.15);","const a0=scoop(YOU.x,YOU.z),a=a0==null?YOU.yaw:a0,x=YOU.x+Math.sin(a)*.66,z=YOU.z+Math.cos(a)*.66;YOU.yaw=a;const b=SNW.cur=mkBall(x,z,.15);")
one("// what he can do, on the thing itself\n","""// what he can do, on the thing itself
const lawn=(x,z)=>{try{return floorType(x,z)==='grass'}catch(e){return false}},scoop=(x,z)=>{for(const k of [0,.7,-.7,1.4,-1.4,2.1,-2.1,3.14]){const a=YOU.yaw+k,X=x+Math.sin(a)*.8,Z=z+Math.cos(a)*.8;if(lawn(X,Z)&&free(X,Z,.25)&&!SNW.L.some(b=>hy(b.x-X,b.z-Z)<b.r+.4))return a}return null};
""")
open(p,'w',encoding='utf8').write(s)
