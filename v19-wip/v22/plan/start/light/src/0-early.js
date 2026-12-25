// ==== V22 LIGHT A ==== the shared numbers, one patch for every toon material (no new program), two lines in the post shader, one small bloom material
// The town's lights are painted once into one small top-view picture (LUM.c, 512 x 512, drawn in block B): how much warm light falls on each spot. Every wall, person, tree, snow drift and paving stone reads it at its own place,
// a step in front of its own surface, so what faces a lamp is bright and what turns away is not. LUM.m: two lights that move (Mocha, the lantern on the walker's pack).
const LUM={err:null,U:{tlT:{value:null},tlO:{value:new THREE.Vector4(-68,-114,1/200,1/200)},tlK:{value:new THREE.Vector4(0,3,9.5,.30)},tlM:{value:[new THREE.Vector4(0,-99,0,.5),new THREE.Vector4(0,-99,0,.8)]},tlC:{value:[new THREE.Vector3(),new THREE.Vector3()]},
  // sun haze: air in front of a low sun takes its colour (view-space direction, strength | colour)
  tlS:{value:new THREE.Vector4(0,0,-1,0)},tlH:{value:new THREE.Color()}},
 P:{lmB:{value:null},lmK:{value:0},lmS:{value:0},lmA:{value:new THREE.Vector3(1,1,1)},lmH:{value:new THREE.Vector3(1,1,1)},lmC:{value:new THREE.Vector3(0,0,0)},lmR:{value:new THREE.Vector4(.5,.5,0,0)}},on:1,bl:[],w:0,h:0};
{const t=new THREE.DataTexture(new Uint8Array(4),1,1,THREE.RGBAFormat);t.needsUpdate=true;LUM.U.tlT.value=t;LUM.P.lmB.value=t;LUM.t0=t}
PATCH.push({id:'T',test:m=>!!m.isMeshToonMaterial&&bendOK(m)&&!m.userData.sea,apply(sh,m){const a='#include <lights_fragment_end>',f='#include <fog_fragment>';if(!sh.vertexShader.includes('#include <fog_vertex>')||!sh.fragmentShader.includes(a))return;Object.assign(sh.uniforms,LUM.U);
 sh.vertexShader='varying vec3 vTl;\n'+sh.vertexShader.replace('#include <fog_vertex>','{vec4 tw=vec4(transformed,1.);vec3 tn=objectNormal;\n#ifdef USE_INSTANCING\ntw=instanceMatrix*tw;tn=mat3(instanceMatrix)*tn;\n#endif\ntw=modelMatrix*tw;tn=normalize(mat3(modelMatrix)*tn+vec3(1e-5));vTl=vec3(tw.xz+tn.xz*'+(m.userData.wk||m.userData.ghost?'1.5':'1.1')+',tw.y);}\n#include <fog_vertex>');
 sh.fragmentShader='uniform sampler2D tlT;uniform vec4 tlO;uniform vec4 tlK;uniform vec4 tlM[2];uniform vec3 tlC[2];uniform vec4 tlS;uniform vec3 tlH;varying vec3 vTl;\n'+sh.fragmentShader.replace(a,a+`
if(tlK.x>.003){vec3 tl=texture2D(tlT,(vTl.xy-tlO.xy)*tlO.zw).rgb*(1.-smoothstep(tlK.y,tlK.z,vTl.z))*tlK.x;for(int i=0;i<2;i++){vec3 d=vec3(vTl.x-tlM[i].x,vTl.z-tlM[i].y,vTl.y-tlM[i].z);tl+=tlC[i]/(1.+dot(d,d)*tlM[i].w);}
 // (what is lit stays a little under the lamps themselves: a soft ceiling that keeps the colour, so nothing burns out and only real lights glow)
 vec3 tb=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse,tx=tb+diffuseColor.rgb*tl*${m.userData.ghost?'.42':m.userData.wk?'.6':'1.'};float tm=max(tx.r,max(tx.g,tx.b)),tc=max(.50,max(tb.r,max(tb.g,tb.b)));if(tm>tc)tx*=(tc+tlK.w*(1.-exp((tc-tm)/tlK.w)))/tm;reflectedLight.indirectDiffuse+=tx-tb;}`)
 .replace(f,`#ifdef USE_FOG
{float tf=smoothstep(fogNear*.25,fogFar*.8,fogDepth);float tg=max(0.,dot(normalize(-vViewPosition),tlS.xyz));gl_FragColor.rgb+=tlH*(tlS.w*tf*(tg*tg*tg*.6+.18))*(1.-gl_FragColor.rgb*.6);}
#endif
`+f)}});
// wet streets: whatever shines on the screen (the glow picture of the frame before) stands on its head in the wet ground, as long broken streaks. Seven small reads, only where it is wet; no draw, no program
LUM.W={lwT:{value:LUM.t0},lwM:{value:new THREE.Matrix4()},lwK:{value:0}};
{const f=px3P;px3P=function(){const r=f.apply(this,arguments),v=PATCH.find(p=>p.id==='v'),e='outgoingLight=c;}}';if(v){const a0=v.apply;v.apply=function(sh,m){a0.call(this,sh,m);if(sh.fragmentShader.split(e).length!==2){LUM.err='wet';return}Object.assign(sh.uniforms,LUM.W);sh.fragmentShader='uniform sampler2D lwT;uniform mat4 lwM;uniform float lwK;\n'+sh.fragmentShader.replace(e,`if(lwK>.01){vec3 ls=vec3(0.),R=vec3(rd.x,max(.02,V.y+n.y*.10),rd.y);float sw=0.,js=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5);for(int i=0;i<9;i++){float q=(float(i)+js*.45)/9.,s=(1.5+D*.35)+q*q*62.;vec4 h=lwM*vec4(vWr.xyz+R*s,1.);if(h.w<.1)break;vec2 uv=h.xy/h.w*.5+.5;uv.x+=n.x*.05*(1.-pd*.5);float w=smoothstep(0.,.06,uv.x)*smoothstep(1.,.94,uv.x)*smoothstep(1.,.92,uv.y)*step(0.,uv.y);ls+=texture2D(lwT,uv).rgb*w;sw+=1.;}
 ls*=3.4/max(sw,1.);ls/=1.+1.9*max(ls.r,max(ls.g,ls.b));c+=ls*(1.-c*.6)*lwK*on*(.26+.60*fr)*mix(1.-.55*jt,1.3,pd);}`+e)}}return r}}
// the Sound and the lake take the same streaks: lanterns, the wheel and shop windows lie on the water after dark
{const f=pxSea;pxSea=function(){const q=f.apply(this,arguments),a0=q.apply,e='gl_FragColor=vec4(c,1.);}';q.apply=function(sh,m){a0.call(this,sh,m);if(sh.fragmentShader.split(e).length!==2){LUM.err='sea';return}Object.assign(sh.uniforms,LUM.W);sh.fragmentShader='uniform sampler2D lwT;uniform mat4 lwM;uniform float lwK;\n'+sh.fragmentShader.replace(e,`if(lwK>.2){vec3 ls=vec3(0.),R=vec3(-V.x+n.x*.30,max(.03,V.y+n.y*.08),-V.z+n.y*.30);for(int i=0;i<7;i++){float q=(float(i)+.5)/7.,s=(3.+D*.25)+q*q*95.;vec4 h=lwM*vec4(vWx+R*s,1.);if(h.w<.1)break;vec2 uv=h.xy/h.w*.5+.5;ls+=texture2D(lwT,uv).rgb*(smoothstep(0.,.06,uv.x)*smoothstep(1.,.94,uv.x)*smoothstep(1.,.92,uv.y)*step(0.,uv.y));}ls*=.5;ls/=1.+1.6*max(ls.r,max(ls.g,ls.b));c+=ls*lwK*(.25+.75*fr)*(.45+1.1*gs);}`+e)};return q}}
// post: a soft sharpener (the picture is drawn at 1.5 pixels a point and the phone stretches it to 3), the glow of everything that shines, and a split tone (cool darks, warm lights)
{const b='vec3 col=c.rgb;',a='vec4 c=texture2D(tDiffuse,vUv);',h='uniform sampler2D tDiffuse;';let fs=post.fragmentShader;Object.assign(post.uniforms,LUM.P);
 if(fs.split(a).length===2&&fs.split(b).length===2&&fs.split(h).length===2){post.fragmentShader=fs.replace(h,h+'uniform sampler2D lmB;uniform float lmK;uniform float lmS;uniform vec3 lmA;uniform vec3 lmH;uniform vec3 lmC;uniform vec4 lmR;')
  .replace(a,a+`
  if(lmS>0.){vec2 lp=1./res;vec3 n1=texture2D(tDiffuse,vUv+vec2(lp.x,0.)).rgb,n2=texture2D(tDiffuse,vUv-vec2(lp.x,0.)).rgb,n3=texture2D(tDiffuse,vUv+vec2(0.,lp.y)).rgb,n4=texture2D(tDiffuse,vUv-vec2(0.,lp.y)).rgb,lo=min(c.rgb,min(min(n1,n2),min(n3,n4))),hi=max(c.rgb,max(max(n1,n2),max(n3,n4)));c.rgb=clamp(c.rgb+(c.rgb*4.-n1-n2-n3-n4)*lmS*.25,lo-.02,hi+.02);}`)
  .replace(b,`if(lmK>0.){vec3 lb=texture2D(lmB,vUv).rgb*lmK;lb/=1.+.9*max(lb.r,max(lb.g,lb.b));c.rgb=1.-(1.-min(c.rgb,1.))*(1.-min(lb,.96));}
  if(lmR.z>0.){vec2 rs=(lmR.xy-vUv)*.055;vec2 rp=vUv+rs*fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5);vec3 ra=vec3(0.);float rw=1.;for(int i=0;i<12;i++){ra+=texture2D(lmB,rp).rgb*rw;rw*=.90;rp+=rs;}c.rgb+=ra*lmR.z*(1.-c.rgb*.75);}
  if(lmR.w>0.){vec2 sq=(vUv-lmR.xy)*vec2(res.x/res.y,1.);float sd=length(sq);c.rgb=mix(c.rgb,vec3(1.,.86,.64),lmR.w*(.62*exp(-sd*5.)+.22*exp(-sd*1.6)));}
  `+b+`{float ly=dot(col,vec3(.3,.55,.15));col*=mix(lmA,lmH,smoothstep(lmC.y,lmC.z,ly));col=mix(col,col*col*(3.-2.*col),lmC.x);}`)}else LUM.err='post'}
// one material, three jobs (mode 0: what shines, at a quarter size; 1: half the size again; 2: back up, softly, added)
LUM.mk=add=>new THREE.ShaderMaterial({uniforms:{tS:{value:LUM.t0},px:{value:new THREE.Vector2()},mo:{value:0},kp:{value:new THREE.Vector4(.7,.3,1,1)}},depthTest:false,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NoBlending,transparent:!!add,
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`uniform sampler2D tS;uniform vec2 px;uniform float mo;uniform vec4 kp;varying vec2 vUv;
vec3 T(float x,float y){vec3 c=texture2D(tS,vUv+px*vec2(x,y)).rgb;if(mo<.5){float m=max(c.r,max(c.g,c.b)),s=(m-min(c.r,min(c.g,c.b)))/max(m,.01);c*=smoothstep(kp.x,kp.x+kp.y,m)*mix(kp.w,1.,smoothstep(.10,.38,s));}return c;}
void main(){vec3 c;if(mo<1.5)c=(T(-1.,-1.)+T(1.,-1.)+T(-1.,1.)+T(1.,1.))*.25;else c=((T(-1.,-1.)+T(1.,-1.)+T(-1.,1.)+T(1.,1.))+(T(0.,-1.4)+T(-1.4,0.)+T(1.4,0.)+T(0.,1.4))*2.)/12.;gl_FragColor=vec4(c*kp.z,1.);}`});
LUM.mD=LUM.mk(0);LUM.mU=LUM.mk(1);LUM.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),LUM.mD);LUM.q.frustumCulled=false;LUM.q.visible=false;postScene.add(LUM.q);
LUM.sc=new THREE.Scene();LUM.sq=new THREE.Mesh(LUM.q.geometry,LUM.mD);LUM.sq.frustumCulled=false;LUM.sc.add(LUM.sq);
// ==== V22 LIGHT A END ====
