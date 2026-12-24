#!/usr/bin/env python3
# last3/index.html = before.html + short edits of old lines + the blocks LAST3 and LAST3 B
import sys
D='/tmp/v21/last3/';s=open(D+'before.html',encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n:sys.exit('build: %d hits for %r'%(c,a[:90]))
    s=s.replace(a,b)
# 1 no bunting on the square's two wires (lanterns hang there now), no bulbs across the cemetery's name
rep("addBunting(L1.map(p=>[p[0],p[1]-.12,p[2]]));addBunting(POLBU[0]);addBunting(POLBU[1]);","addBunting(L1.map(p=>[p[0],p[1]-.12,p[2]]));")
rep("addStrand(L5,.45,'garden');addStrand(L6,.45,'garden');","addStrand(L5,.45,'garden');")
rep("kPole(8.4,77.4,3.4);kPole(14.6,77.4,3.4);kPole(8.4,87.2,3.4);kPole(14.6,87.2,3.4)}}","kPole(8.4,77.4,4.3);kPole(14.6,77.4,4.3)}}")
rep("L5=[[8.4,3.3,77.4],[14.6,3.3,77.4]]","L5=[[8.4,4.2,77.4],[14.6,4.2,77.4]]")
rep("kCrook(13.4,83.2,-Math.PI/2);","kCrook(13.4,83.2,Math.PI/2);")
# 2 sign cards without black corners: the cell is filled to its edge first
rep("=>(g,w,h)=>{g.fillStyle=fg;sgRR(g,1,1,w-2,h-2,12);g.fill();","=>(g,w,h)=>{g.fillStyle=fg;g.fillRect(0,0,w,h);")
rep("return(g,w,h)=>{g.fillStyle='#fffaf2';sgRR(g,6,6,w-12,h-12,30);g.fill();","return(g,w,h)=>{g.fillStyle='#fffaf2';g.fillRect(0,0,w,h);")
for k,m in (('a','// ==== V21 STAND-INS ===='),('b','// ==== JOIN (v20)')):
    t=open(D+'src/%s.js'%k,encoding='utf8').read().strip('\n');n='LAST3'+(' B' if k=='b' else '')
    if s.count(m)!=1:sys.exit(m)
    s=s.replace(m,'// ==== V21 %s ====\n%s\n// ==== V21 %s END ====\n%s'%(n,t,n,m));print(n,len(t.encode())/1000,'KB')
open(D+'index.html','w',encoding='utf8').write(s)
