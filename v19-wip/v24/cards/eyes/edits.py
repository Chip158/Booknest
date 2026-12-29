# python3 -I edits.py IN OUT : V26 card "eyes": the look of the ordinary places. Three small replacements and one line in the first file, all the rest in the second file (far/*.js)
import sys,os
H=os.path.dirname(os.path.abspath(sys.argv[0]));sys.path[:0]=[os.path.join(H,'..','across'),os.path.join(H,'..','..','across')];from far import far,END
s=open(sys.argv[1],encoding='utf8').read();bad=0
def rep(a,b):
    global s,bad
    n=s.count(a)
    if n!=1:print('eyes: %d times: %s'%(n,a[:110]));bad+=1;return
    s=s.replace(a,b)
rd=lambda *p:open(os.path.join(H,*p),encoding='utf8').read().strip()
# the red hat: soft wool with a tip that hangs over, a brim of fur and a fluffy ball (was a cone with corners)
i=s.find("case'santahat':{const c=add(new THREE.ConeGeometry");j=s.find("break}",i)
if i<0 or j<0:print('eyes: no hat');bad+=1
else:s=s[:i]+rd('hat.js')+s[j:]
# with a hat on his head the headphones stay at home: band and cups stuck out of the fur
rep("applyOutfit=function(){const r=f.apply(this,arguments);try{hat()}catch(e){hhErr(e,'hat')}return r}","applyOutfit=function(){const r=f.apply(this,arguments);try{hat();let c=0,p;for(const id in worn){const i=(S.owned.find(o=>o.id===id)||{}).item;if(i==='headphones')p=worn[id];else if(HHAT[i])c=1}if(p)p.visible=!c}catch(e){hhErr(e,'hat')}return r}")
# the thin lines of small lamps across the streets: round glass instead of little diamonds
rep("gem(c,q[0],y+.03,q[2],.052,w,1.25,.075);halo(q[0],y,q[2],w,.62,.36)","bulb(c,q[0],y,q[2],.058,w,1.25)")
# the paper snowflakes over the streets: fine arms with barbs and little knobs (six flat sticks before)
i=s.find("const flake=(c,x,y,z,r,ax)=>");j=s.find("halo(x,y,z,ICE,r*4.4,.22)};",i)
if i<0 or j<0:print('eyes: no flake');bad+=1
else:s=s[:i]+rd('flake.js')+s[j:]
# the last flakes that drift in dry weather: near the lens they were lumps as big as an egg
rep("dmy.scale.setScalar(sc);dmy.updateMatrix();leafMesh","dmy.scale.setScalar(snow?sc*clamp((dmy.position.distanceTo(camera.position)-2)/5,0,1):sc);dmy.updateMatrix();leafMesh")
# water close to the piers by day: two flat blues. Now small quick ripples lie on it, light above and dark below, finer the nearer
rep("  float hi=smoothstep(.612,.640,k),lo=","  if(D<42.){float q=smoothstep(42.,9.,D),e=texture2D(wT,w*.23+n*.35+vec2(sT*.021,-sT*.013)).b*.62+texture2D(wT,w.yx*.41-n*.25+sT*.017).b*.38;c=mix(c,mix(r,cL,.55),smoothstep(.565,.61,e)*q*.34*lit);c*=1.-.15*q*smoothstep(.435,.39,e);}\n  float hi=smoothstep(.612,.640,k),lo=")
# the rainbow crossing is painted on stones: every stone took the paint in its own way, some have lost it
rep("if(rain)for(let i=0;i<6;i++)for(const u of [-2.76,-.92,.92])q4(RB[i],L0+i*.35,L0+(i+1)*.35,u,u+1.84);","if(rain)for(let i=0;i<6;i++)for(let k=0;k<16;k++){const w=K.R(),u=-2.76+k*.345;if(w>.05)q4(K.jit(RB[i],.16),L0+i*.35+.012,L0+(i+1)*.35-.014,u+.01,u+.332-(w>.88?.12:0))}")
# and the ordinary crossings are laid of bricks, not of two sheets of paper
rep("else for(let i=0;i<15;i++)q4(i%2?'#EAD9B8':'#8E4C3C',L0,L1,-2.8+i*5.6/15,-2.8+(i+1)*5.6/15)}","else for(let i=0;i<15;i++)for(let k=0;k<6;k++)q4(K.jit(i%2?'#E6D5B4':'#8E4C3C',.12),L0+k*.35+.012,L0+k*.35+.338,-2.79+i*5.6/15,-2.81+(i+1)*5.6/15)}")
if bad:sys.exit(1)
F=['a-lib.js','b-walls.js','c-ground.js','d-lines.js','e-cabin.js','f-shore.js','g-roofs.js','h-glow.js','z-run.js']
s=far(s,'eyes',[os.path.join(H,'far',f) for f in F],sys.argv[2])
one=s.count(END)
if one!=1:sys.exit(1)
s=s.replace(END,"try{ACR.first.unshift('eyes');ACR.plan('eyes').catch(()=>{})}catch(e){}\n"+END)# (after the line that says where the file is)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v26 eyes ok')
