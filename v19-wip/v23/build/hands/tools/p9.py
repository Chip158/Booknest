p='src/1-snow.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("h=mv>.0005?Math.atan2(mx,mz):YOU.yaw;let b=SNW.cur;","h0=mv>.0005?Math.atan2(mx,mz):YOU.yaw;let b=SNW.cur,h=h0;/* near the other one, and nearly on the way to it, his hands find the line by themselves */if(b&&mv>.0005&&b.r>=.2){let t=null,td=3.4;for(const q of SNW.L)if(q!==b&&q.r>=.22&&!(SNW.mo&&SNW.mo.b===q)){const d=hy(q.x-b.x,q.z-b.z)-q.r-b.r;if(d<td){td=d;t=q}}for(const m of SNW.men)if(m.fr&&m.b.length<3){const d=hy(m.x-b.x,m.z-b.z)-m.R-b.r;if(d<td){td=d;t=m}}if(t){const e=wrap(Math.atan2(t.x-b.x,t.z-b.z)-h0);if(Math.abs(e)<.62)h=h0+e*.8}}")
open(p,'w',encoding='utf8').write(s)
