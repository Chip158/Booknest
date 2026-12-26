# exact replacements of the second look, 1st lot
import sys
V='/tmp/claude-0/s/506499491324/scratchpad/v23/two/'
def rep(f,a,b):
    p=V+f;s=open(p,encoding='utf-8').read();n=s.count(a)
    if b in s: print('already',f);return
    assert n==1,(f,n,a[:60]);open(p,'w',encoding='utf-8').write(s.replace(a,b));print('ok',f)
# 1. from ten to six the lens over the water looked at the middle of the street, not at the two of them: who stood a little to the north (where the walk hand in hand ends) had Mocha outside the picture
rep('year/2-midnight.js',"const keysA=(x,z)=>{const c=z-.62,h=mid_(x,z),K=","const keysA=(x,z)=>{const c=z-.62,h=mid_(x,z),m=h?(c-.7)*.85:0/* the lens stands before the two of them, not before the middle of the street: whoever stood a little to the north had Mocha outside the picture from ten to six */,K=")
rep('year/2-midnight.js',"[-8.65,-84,13.4,3,-1.50,.13,46],[-6.4,-79.5,10.6,2.8,-1.505,.14,46],[-4.1,h?-75:-76,h?7:8.6,2.2,-1.53,h?.105:.13,47]]","[-8.65,-84,13.4,3+m,-1.50,.13,46],[-6.4,-79.5,10.6,2.8+m,-1.505,.14,46],[-4.1,h?-75:-76,h?7:8.6,2.2+m,-1.53,h?.105:.13,47]]")
# 2. he strolled off in the middle of the wait: Mocha stood at the rail alone until midnight ("waiting for midnight next to you", 27 steps away)
rep('year/2-midnight.js',"  if(r!=null&&r>-660&&r<-16&&stay()&&!lmp()){try{const d=","  /* he had taken the hand and strolled off in the middle of the wait: Mocha stood at the rail until midnight, waiting \"next to you\", 27 steps away. After twenty seconds he thinks again where he would like to be */if(r!=null&&r<-30&&r>(prom()?-1500:-650)&&G.mode==='activity'&&G.act&&(G.act.hx==='nyp'||G.act.flw==='midnight')&&out()&&!ndl()&&!fly()&&!ride()&&!lmp()&&!HH.on&&!HH.inv&&!TK.open&&hy(G.x-YOU.x,G.z-YOU.z)>10&&!(YOU.moving>.05)){if((NY.aw=(NY.aw||0)+.5)>20){NY.aw=0;if(!prom())NY.no=1;if(G.timer>1)G.timer=1}}else NY.aw=0;\n  if(r!=null&&r>-660&&r<-16&&stay()&&!lmp()){try{const d=")
# 3. two questions with two answers each within thirteen seconds ("mountains or sea?" and then "the yellow plane, or the record shop?")
rep('flow/five.js',"||bubbleT>0||HQ.on||F.who()||HH.on||busy_()||(STICK.id!==null&&a<14)","||bubbleT>0||HQ.on||T-HQ.last<40/* he has just asked about mountains and sea: one question at a time */||F.who()||HH.on||busy_()||(STICK.id!==null&&a<14)")
# 4. the iron fence went away before the lens and its string of lights stayed in the air
rep('body/src/walk4.js',"&&b.max.y<2.2})}))};","&&b.max.y<2.2})}));\n  /* and the string of lights on it: when the bars went the bulbs hung in the air */scene.traverse(m=>{if(!m.isInstancedMesh||m.name!=='string'||!m.count||m.count>80)return;const L=[];for(let i=0;i<m.count;i++){const e=m.instanceMatrix.array;V.set(e[i*16+12],e[i*16+13],e[i*16+14]).applyMatrix4(m.matrixWorld);L.push([V.x,V.z,V.y])}for(const q of F)if(L.every(p=>p[2]<2.4&&Math.abs((q.h?p[1]:p[0])-q.v)<.35&&(q.h?p[0]:p[1])>q.a-1&&(q.h?p[0]:p[1])<q.b+1)){q.R.push(m);break}})};")
