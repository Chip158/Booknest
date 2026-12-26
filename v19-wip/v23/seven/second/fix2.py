import sys
B='/tmp/claude-0/s/506499491324/scratchpad/v23/two/'
def rep(f,a,b,n=1):
    s=open(B+f).read();c=s.count(a)
    if c!=n: sys.exit(f'{f}: {c} x {a[:60]}')
    open(B+f,'w').write(s.replace(a,b))
# 4. on every walk away from the fishing place the rod that leans there lay across the whole picture, right before the lens: a rod within two steps of the lens is not there
rep('hands/src/2-fish.js',"RM.visible=camera.position.x<-22;lamp_(dt||0)","RM.visible=camera.position.x<-22;if(RM.visible)rodL_();lamp_(dt||0)")
rep('hands/src/2-fish.js',"r.o=o;for(const g of [A_,B_])","r.o=o;r.w=[X,y,Z];for(const g of [A_,B_])")
rep('hands/src/2-fish.js',"BOOT.late(()=>{try{rods()}catch(e)","/* a rod so near to the lens lies across the whole picture: it is not there until the lens has gone on */let nr=null;const rodL_=()=>{const c=camera.position,d_=r=>{const w=r.w,x=c.x-w[0]+.27*r[2],y=c.y-w[1]-.02,z=c.z-w[2]+.27*r[3],a=.686*r[2],b=.727,e=.686*r[3],t=clamp(x*a+y*b+z*e,0,2.5);return Math.hypot(x-a*t,y-b*t,z-e*t)};if(FSH.on){if(nr&&nr!==FSH.r)take(nr,0);nr=null;return}if(nr){if(d_(nr)>2.7){take(nr,0);nr=null}return}for(const r of RODS)if(r.w&&hy(r[0]-c.x,r[1]-c.z)<5&&d_(r)<2.1){nr=r;take(r,1);return}};\nBOOT.late(()=>{try{rods()}catch(e)")
print('ok')
