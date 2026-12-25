p='2-rooms.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("X.b.home=(p,G)=>{const nest=nestWant(),y=.65,z0=-6.72,cx=nest?-2.75:1.9,w=nest?2.6:2.2,wy=y+1.02;\n  bigWin(","X.b.home=(p,G)=>{const nest=nestWant(),y=.65,z0=-6.72,cx=nest?-2.75:1.9,w=nest?2.6:2.2,wy=y+1.02;if(!nest)return X.oldHome(p,G);\n  bigWin(")
# the strings are kept for the halos
one("for(const [a,b] of L){const P=bulbs(a,b,13,.42);K.tube('#3A3028',P,.01,3);for(const q of P)K.sph('#FFE3A0',q[0],q[1]-.05,q[2],.055,{n:6,m:4})}});","for(const [a,b] of L){const P=bulbs(a,b,13,.42);K.tube('#3A3028',P,.01,3);for(const q of P){K.sph('#FFE3A0',q[0],q[1]-.05,q[2],.055,{n:6,m:4});HL.push([q[0],q[1]-.05,q[2],.20,'#FFB95E',.42,1])}for(const t of [.25,.75])MX.push([a[0]+(b[0]-a[0])*t,4.6,a[2]+(b[2]-a[2])*t,4.6,.20,'#FFD79A',{o:1}])}});")
one("  // fairy lights from wall to wall under the ceiling, and round the window\n","  // fairy lights from wall to wall under the ceiling, and round the window\n  const HL=[],MX=[];\n")
i=s.index("  return{lp:nest?[[-4.9,3.9,-5.2,'#FFDCA6']");j=s.index(" // ---------------- the town hall: a window of coloured glass")
s=s[:i]+r'''  // what burns in the evening: the paper moon, the tent over his bed (its own string of bulbs), the bulb over the cushions, the candle on the box
  HL.push([cx-2.35,4.25,z0+1.3,1.15,'#FFC98A',.34],[2.65,1.75,-4.5,1.7,'#FF9C48',.20],[HMN.box[0]+.25,1.68,HMN.box[1]+.1,.42,'#FF9A48',.55,1,1]);for(const q of bulbs([1.3,2.13,-3.38],[4.0,2.13,-3.38],9,.16))HL.push([q[0],q[1],q[2],.17,'#FFB95E',.45,1]);
  MX.push([cx-2.35,4.2,z0+1.4,4.8,.66,'#FFE2AE',{o:1}],[2.65,1.6,-4.7,3.5,1.0,'#FFAE58',{o:1}],[0,3.6,-3.1,5.0,.42,'#FFC98A'],[HMN.box[0]+.25,1.7,HMN.box[1]+.1,2.7,.72,'#FF9A48',{f:1}]);
  return{lp:[[-4.9,3.9,-5.2,'#FFDCA6'],[2.6,2.1,-4.0,'#FFB45E']],ml:MX,hl:HL,sol:[[cx,z0+.62,(w+1.15)/2,.5]],sp:{s:'b',win:[[-cx-w/2,-cx+w/2,wy,wy+3.4]],n:4,sk:-.34,el:.60,k:1.15}}};
 // the furnished house of an older save: its walls are full (desk, bookcases, a portrait), so the window seat stays out; the sun comes in from the street. It gets the strings of bulbs and a quilt over the sofa
 X.oldHome=(p,G)=>{const HL=[],MX=[];lights(G,()=>{for(const [a,b] of [[[-5.6,5.45,-5.2],[-.8,5.2,-3.8]],[[-.8,5.2,-3.8],[3.8,5.45,-5.4]]]){const P=bulbs(a,b,13,.42);K.tube('#3A3028',P,.01,3);for(const q of P){K.sph('#FFE3A0',q[0],q[1]-.05,q[2],.055,{n:6,m:4});HL.push([q[0],q[1]-.05,q[2],.20,'#FFB95E',.42,1])}for(const t of [.25,.75])MX.push([a[0]+(b[0]-a[0])*t,4.6,a[2]+(b[2]-a[2])*t,4.6,.24,'#FFD79A',{o:1}])}});
  return{mx:MX,hl:HL}};
'''+s[j:]
# what goes with the room
one("if(L&&r.lp)L.SP[pid]=Object.assign(L.SP[pid]||{},{lp:r.lp});","if(L)for(const k of ['lp','ml','mx','hl'])if(r[k])(L.SP[pid]||(L.SP[pid]={}))[k]=r[k];")
# Mocha finds his way round it too
one("const w=toWorld(p,x,z),q=[w.x,w.z,t?b:a,t?a:b];q.k='rdx:'+pid;COLX.push(q)}};","const w=toWorld(p,x,z),q=[w.x,w.z,t?b:a,t?a:b];q.k='rdx:'+pid;COLX.push(q)}if(p.w&&p.kind==='home'){p.solX=(p.solX||[]).filter(b=>!b.rdx).concat((L||[]).map(([x,z,a,b])=>{const q=[x-a,z-b,x+a,z+b];q.rdx=1;return q}));try{regrid(p);navDirty()}catch(e){}}};")
open(p,'w',encoding='utf8').write(s)
q='1-light.js';s=open(q,encoding='utf8').read()
one("   if(H){const w=toLoc(p,H.x,H.z);","   if(sp.mx)for(const [x,y,z,r,i,c,o] of sp.mx)lampAt(p,x,y,z,r,i,c,o);if(H){const w=toLoc(p,H.x,H.z);")
open(q,'w',encoding='utf8').write(s)
