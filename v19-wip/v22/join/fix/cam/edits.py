# python3 -I edits.py IN OUT : V22 FIX CAM. Small exact edits on the joined town + one block before BOOT.done();
import sys
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:
        print('NOT',n,a[:110]);sys.exit(1)
    s=s.replace(a,b)
# ---- 1 melting instead of dots: whatever dissolves marks its pixels (alpha .5), and the last picture step averages 4 x 4 of them there. No new program, no draw
one("if(lmS>0.){vec2 lp=1./res;vec3 n1=",
"float mm;{vec2 lp=1./res;vec4 ms=(texture2D(tDiffuse,vUv-lp*.5)+texture2D(tDiffuse,vUv+lp*vec2(1.5,-.5))+texture2D(tDiffuse,vUv+lp*vec2(-.5,1.5))+texture2D(tDiffuse,vUv+lp*1.5))*.25;mm=ms.a;if(mm<.985)c=ms;}\n  if(lmS>0.&&mm>=.985){vec2 lp=1./res;vec3 n1=")
one("  if(ts>0.){float w=max(","  if(ts>0.&&mm>=.985){float w=max(")# (the soft band at the top and the bottom would read the points again)
one("if(fxa>.5){vec2 px=1./res;","if(fxa>.5&&mm>=.985){vec2 px=1./res;")
MARK="const i=sh.fragmentShader.lastIndexOf('}');sh.fragmentShader=sh.fragmentShader.slice(0,i)+'if(v2A<1.&&gl_FragColor.a>.99)gl_FragColor.a=v2A;\\n'+sh.fragmentShader.slice(i)"
one("{const dots=(sh,k,own)=>{sh.uniforms.v2S=own||{value:1};","{const dots=(sh,k,own,m)=>{sh.uniforms.v2S=own||{value:1};sh.uniforms.gK=m&&m.userData.gk||{value:1};")
one("uniform float v2N;uniform float v2F;uniform float v2S;\\nfloat v2B(","uniform float v2N;uniform float v2F;uniform float v2S;uniform float gK;float v2A=1.;\\nfloat v2B(")
one("float pd=1./gl_FragCoord.w;if(pd<pP.w*v2S'","float pd=1./gl_FragCoord.w,vk=gK;if(pd<pP.w*v2S'")
one("+'&&'+k+'<v2B(gl_FragCoord.xy*.5)*.25+v2B(gl_FragCoord.xy)+.01)discard;}')};","+')vk=min(vk,'+k+');if(vk<.99){if(vk<v2B(gl_FragCoord.xy*.5)*.25+v2B(gl_FragCoord.xy)+.01)discard;v2A=.5;}}');"+MARK+"};")
one("PATCH.push({id:'Q',test:v2Prop,apply(sh){dots(sh,'min(","PATCH.push({id:'Q',test:v2Prop,apply(sh,m){dots(sh,'min(")
one("smoothstep(v2N+.05,v2N+.5,pd))')}},{id:'W'","smoothstep(v2N+.05,v2N+.5,pd))',null,m)}},{id:'W'")
one("PATCH.push({id:'p',test:m=>!!m.userData.port,apply(sh){sh.uniforms.pP=pxR().pP;sh.fragmentShader='uniform vec4 pP;\\nfloat pxB2(","PATCH.push({id:'p',test:m=>!!m.userData.port,apply(sh,m){sh.uniforms.pP=pxR().pP;sh.uniforms.gK=m.userData.gk||{value:1};sh.fragmentShader='uniform vec4 pP;uniform float gK;float v2A=1.;\\nfloat pxB2(")
one("if(pd<pP.w){float pr=length(","float vk=gK;if(pd<pP.w){float pr=length(")
one("if(min(smoothstep(.46,1.,pr),max(smoothstep(.20,.33,pd/pP.w)*step(7.,pP.w),smoothstep(1.5,3.1,pd)*step(pP.w,7.)))<pxB2(gl_FragCoord.xy*.5)*.25+pxB2(gl_FragCoord.xy)+.01)discard;}}')}});",
"vk=min(vk,min(smoothstep(.46,1.,pr),max(smoothstep(.20,.33,pd/pP.w)*step(7.,pP.w),smoothstep(1.5,3.1,pd)*step(pP.w,7.))));}if(vk<.99){if(vk<pxB2(gl_FragCoord.xy*.5)*.25+pxB2(gl_FragCoord.xy)+.01)discard;v2A=.5;}}');"+MARK+"}});")
# people between the lens and him: whoever stands three units nearer than he does, in his column of the picture, melts away from head to foot
one("{id:'W',test:m=>!!m.userData.wk,apply(sh,m){dots(sh,'smoothstep(v2N+.05,v2N+1.25,pd)',m===WKIT.WKY?V2Y:null)}}","{id:'W',test:m=>!!m.userData.wk,apply(sh,m){dots(sh,'min(smoothstep(v2N+.05,v2N+1.25,pd),max(max(1.-v2C,smoothstep(.5,1.15,abs(gl_FragCoord.x-pP.x)/pP.z)),smoothstep(-.6,-.15,pd-pP.w)))',m===WKIT.WKY?V2Y:null);sh.uniforms.v2C=V2N.c||(V2N.c={value:0});sh.fragmentShader='uniform float v2C;\\n'+sh.fragmentShader}}")
# the big fir that stood in the middle of the Needle's forecourt, right in front of everybody who comes up Needle Way, stands at its edge now
one("for(const t of trees)if(v21No(V21.treeNo,t.x,t.z))t.off=1;","for(const t of trees)if(Math.hypot(t.x-3.8,t.z+61.3)<.8){t.x=15.5;t.z=-57.5}for(const t of trees)if(v21No(V21.treeNo,t.x,t.z))t.off=1;")
# standing still beside a wall that fills half the picture: the view may slip a little further aside
one("S=w<3.6?A2:A}","S=w<3.6||window.__camfix.wide?A2:A}")
# from inside Lantern Square the shops, Wendell's and Mocha's house hide the far south-east as well (trees, the cemetery, the lake shore and the glass house, a hundred units away)
one("&&z>-90)||x>115&&z<0),add=L=>","&&z>-90)||x>115&&z<0||x>58&&z>12),add=L=>")
one("else if(/^lm-(hill|troll)/.test(o.name))","else if(/^lm-(hill|troll|conservatory)/.test(o.name))")
one("cut:(x,y,z)=>{if(!far(x,y,z))return false;if(at!==T)","cut:(x,y,z)=>{if(window.__camsq&&window.__camsq.has(x.toFixed(0)+','+y.toFixed(0)+','+z.toFixed(0)))return true;if(!far(x,y,z))return false;if(at!==T)")
one("if(YOU.moving>.08)S=B;else{const w=flReach(","if(YOU.moving>.08)S=window.__camfix.hard?window.__camfix.B:B;else{const w=flReach(")
# the landmarks that are built after the first picture (wheel, ferry dock, Needle) hang beside the town, not in it: whoever looks for pieces to fold away looks there too
one("P.st=1;(P.root||WORLD).traverse(o=>{","P.st=1;(P.root||{traverse:f=>{WORLD.traverse(f);for(const q of scene.children)if(q!==WORLD&&/^lm-/.test(q.name||''))q.traverse(f)}}).traverse(o=>{")
# a ghost of a tree or a roof is one even veil now (it was a stack of see-through layers)
one("function flPeelGhost(P){if(P.g)return P.g;","function flGhostD(m){let ok=!!m.userData.port;try{ok=ok||v2Prop(m)}catch(e){}if(!ok||m.transparent)return flGhostM(m);const q=m.clone();q.userData=Object.assign({},m.userData,{gk:{value:1}});return q}\nfunction flPeelGhost(P){if(P.g)return P.g;")
one("const q=new THREE.Mesh(g,flGhostM(m));r.o.updateWorldMatrix","const q=new THREE.Mesh(g,flGhostD(m));r.o.updateWorldMatrix")
one("for(const m of P.g.children)m.material.opacity=a;","for(const m of P.g.children){const q=m.material,g=q.userData.gk;if(g)g.value=a;else q.opacity=a}")
B=open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(sys.argv[0])),'cam.js'),encoding='utf8').read().strip()
if B:one("BOOT.done();// V20 speed","// ==== V22 FIX CAM ====\n"+B+"\n// ==== V22 FIX CAM END ====\nBOOT.done();// V20 speed")
open(sys.argv[2],'w',encoding='utf8').write(s);print('fix cam ok')
