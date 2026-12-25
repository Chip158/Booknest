p='src/1-snow.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one(" if(!free(bx,bz,b.r)){/* the ball is stopped: he slides round it or stands */"," if(mv>.001&&!free(bx,bz,b.r)){/* something is in the way of the ball: it slides along it, and he with it */const l=mv*k;for(const q of [.4,-.4,.8,-.8,1.2,-1.2]){const a=b.a+q*(b.sl<0?-1:1),X=x0+Math.sin(a)*l,Z=z0+Math.cos(a)*l,ax=X+Math.sin(a+b.o)*R,az=Z+Math.cos(a+b.o)*R;if(free(ax,az,b.r)&&(youFree(X,Z)||!youFree(x0,z0))){b.sl=q*(b.sl<0?-1:1)<0?-1:1;b.a=b.a+wrap(a-b.a)*Math.min(1,dt*7);YOU.x=X;YOU.z=Z;bx=b.x+Math.sin(a)*l;bz=b.z+Math.cos(a)*l;break}}}\n if(!free(bx,bz,b.r)){/* the ball is stopped: he slides round it or stands */")
open(p,'w',encoding='utf8').write(s)
