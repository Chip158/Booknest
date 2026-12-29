from pl import P
p=P();r=p.r
i=p.t.index("const lkGo=dt=>{");j=p.t.index("g.t+=dt*6}",i)
b=p.t[i:j+len("g.t+=dt*6}")]
n=b.replace("walkable(G.x+x,G.z+z)&&!COL.hit(G.x+x*5,G.z+z*5,.28)","walkable(G.x+x,G.z+z)&&(g.b>.25/* (the last bit past a post: he is a ghost) */||!COL.hit(G.x+x*5,G.z+z*5,.28))")
assert n!=b
n=n.replace("g.t+=dt*6}","g.b=(g.b||0)+dt;g.t+=dt*3}")
p.t=p.t.replace(b,n)
p.w()
