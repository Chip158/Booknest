# python3 -I edits.py IN OUT : V23 card "lamp". Every old line is replaced exactly once; the own block goes directly before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('lamp: NOT ONCE (%d): %s'%(n,a[:140]))
    s=s.replace(a,b)
rd=lambda *p:open(os.path.join(H,*p),encoding='utf8').read().strip()
END="BOOT.done();// V20 speed: all is built, the clock may run"
# the gum wall is never bare
one("GUM.tex=(()=>{const t=new THREE.DataTexture(new Uint8Array([142,96,86,255]),1,1,THREE.RGBAFormat);","GUM.tex=(()=>{const W=256,H=128,D=new Uint8Array(W*H*4),R=seeded(77),C=[[226,122,158],[238,232,222],[128,190,172],[226,196,96],[152,116,186],[98,152,204],[220,98,84],[196,150,140],[236,170,186]];for(let i=0;i<D.length;i+=4){D[i]=142;D[i+1]=96;D[i+2]=86;D[i+3]=255}for(let n=0;n<7600;n++){const c=C[R()*9|0],x=R()*W|0,y=R()*H|0,k=.72+R()*.4,r=R()<.3?2:1;for(let b=0;b<=r;b++)for(let a=0;a<=(b%2?r:1);a++){const i=((y+b)%H*W+(x+a)%W)*4;D[i]=Math.min(255,c[0]*k);D[i+1]=Math.min(255,c[1]*k);D[i+2]=Math.min(255,c[2]*k)}}const t=new THREE.DataTexture(D,W,H,THREE.RGBAFormat);")
# the fogged window
one('<div class="bb"><i id="bootB"></i></div></div></div>','<div class="bb"><i id="bootB"></i></div></div></div>'+rd('fog.html'))
# the one place in the start where everything still waited: the two small shaders of the last picture step were asked for at once, and the browser answered only when all the others before them were ready
one("renderer.compile(postScene,postCam)}catch(e){PROGS.err=","await BOOT.run(compG(null,postCam,postScene,null,1))}catch(e){PROGS.err=")
# the paper bags with candles: they come when it is dark enough to see them burn, and none stands before a door
one("||Math.abs(x-3)<2.2&&s>0)continue;const z=s*(3.05+R()*.06),","||Math.abs(x-3)<2.2&&s>0||PLACES.some(p=>{const d=DBY[p.id];return d&&Math.abs(d.wx-x)<1.2&&d.wz*s>0&&Math.abs(d.wz)<8}))continue;const z=s*(3.05+R()*.06),")
one("(YLD.bag?nightAmt>.25:nightAmt>.3)","(YLD.bag?nightAmt>.5:nightAmt>.55)")
# in fog one saw fence and wall through his sheet: he is a little softer there, not a dirty window
one("ghostMat.opacity=1-(.16-.06*u)*e;","ghostMat.opacity=1-(.04-.015*u)*e;")
# the post of a light string is folded away from its foot on (two black wedges of its fir rope stayed in the snow)
one("const pst=(x,z,y1,root)=>{const P=flPeel({id:'cam:post',x,z,hw:.36,hd:.36,y0:.2,","const pst=(x,z,y1,root)=>{const P=flPeel({id:'cam:post',x,z,hw:.36,hd:.36,y0:root?-.6:.2,")
# Mocha's sheet: white at night (white.js drives it)
one("moEdge={value:new THREE.Vector4(.78,.77,.93,.64)};","moEdge={value:new THREE.Vector4(.78,.77,.93,.64)},moWh={value:new THREE.Vector4(1.0,1.03,.955,0)},moWp={value:new THREE.Vector4(.64,.87,.12,0)};")
one("apply(sh){sh.uniforms.moEdge=moEdge;sh.fragmentShader='uniform vec4 moEdge;\\n'","apply(sh){sh.uniforms.moEdge=moEdge;sh.uniforms.moWh=moWh;sh.uniforms.moWp=moWp;sh.fragmentShader='uniform vec4 moEdge;uniform vec4 moWh;uniform vec4 moWp;\\n'")
one("if(!gl_FrontFacing){if(opacity<.995)discard;outgoingLight*=vec3(.66,.66,.86);}}\\ngl_FragColor","if(!gl_FrontFacing){if(opacity<.995)discard;outgoingLight*=vec3(.66,.66,.86);}if(moWh.w>0.){float ml=max(gl_FrontFacing?.15:.34,dot(outgoingLight,vec3(.2126,.7152,.0722))),mh=pow(ml,moWp.x);mh=mh>moWp.y?moWp.y+(1.-moWp.y)*(1.-exp((moWp.y-mh)/(1.-moWp.y))):mh;outgoingLight=mix(outgoingLight,mix(moWh.rgb*mh,outgoingLight*mh/ml,moWp.z),moWh.w);}}\\ngl_FragColor")
one(END,"// ==== V23 CARD LAMP ====\n"+"\n".join(rd(*f.split('/')) for f in ['fog.js','field.js','white.js','lamp.js','open.js','rest.js','first.js'])+"\n// ==== V23 CARD LAMP END ====\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 lamp ok')
