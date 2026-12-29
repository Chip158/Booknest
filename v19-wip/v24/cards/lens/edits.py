# python3 -I edits.py IN OUT : V25 card "lens": nothing stands before a face. Shader part = exact replacements in the two old see-through patches (one uniform for all of the town, no new programs), the rest = one own block (main.js) directly before the clock may run
import sys,os
H=os.path.dirname(os.path.abspath(sys.argv[0]));s=open(sys.argv[1],encoding='utf8').read();bad=0
def rep(a,b):
    global s,bad
    n=s.count(a)
    if n!=1:print('lens: %d times: %s'%(n,a[:90]));bad+=1;return
    s=s.replace(a,b)
# the uniforms live with the old ones: lnP four windows (x, y, radius in picture points, how deep), lnK how far each is open
rep("pB:{value:new THREE.Color('#DCE8F4')},gsF:{value:0}})}","pB:{value:new THREE.Color('#DCE8F4')},gsF:{value:0},lnP:{value:Array.from({length:4},()=>new THREE.Vector4(0,0,1,0))},lnK:{value:new THREE.Vector4()}})}")
a="const PATCHI=Object.fromEntries(PATCH.map(p=>[p.id,p]));"
rep(a,open(H+'/paint.js',encoding='utf8').read()+a)
# foliage and hanging signs
rep("sh.uniforms.pP=pxR().pP;sh.uniforms.gK=m.userData.gk||{value:1};sh.fragmentShader='uniform vec4 pP;","sh.uniforms.pP=pxR().pP;sh.uniforms.gK=m.userData.gk||{value:1};lnsU(sh,m);sh.fragmentShader=LNSG+'uniform vec4 pP;")
rep("smoothstep(1.5,3.1,pd)*step(pP.w,7.))));}if(vk<.99){","smoothstep(1.5,3.1,pd)*step(pP.w,7.))));}vk=min(vk,lnV(pd-.65));if(vk<.99){")
# everything painted into the big mesh of the town, props, snow
rep("{const dots=(sh,k,own,m)=>{sh.uniforms.v2S=own||{value:1};","{const dots=(sh,k,own,m,ln)=>{if(ln)lnsU(sh,m);sh.uniforms.v2S=own||{value:1};")
rep("sh.fragmentShader='uniform vec4 pP;uniform float v2N;uniform float v2F;","sh.fragmentShader=(ln?LNSG:'')+'uniform vec4 pP;uniform float v2N;uniform float v2F;")
rep("')vk=min(vk,'+k+');if(vk<.99){","')vk=min(vk,'+k+');'+(ln?'if(v2S>.5'+(fl?'&&!(abs(vGk.y)>.75&&vGk.x<v2F)':'')+')vk=min(vk,lnV(pd));':'')+'if(vk<.99){")
rep("smoothstep(v2N+.05,v2N+.5,pd))',m&&m.userData.v2s||null,m)}}","smoothstep(v2N+.05,v2N+.5,pd))',m&&m.userData.v2s||null,m,1)}}")
END="BOOT.done();// V20 speed: all is built, the clock may run"
b=open(H+'/main.js',encoding='utf8').read().strip()+'\n'
rep(END,b+END)
if bad:sys.exit(1)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v25 lens ok, %d bytes'%len(b))
