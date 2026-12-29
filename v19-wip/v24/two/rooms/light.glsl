#if NUM_DIR_LIGHTS > 0
${m.userData.wk||m.userData.ppl||m.userData.ghost||m.userData.rim&&m.vertexColors&&!m.userData.seaLit?'reflectedLight.directDiffuse*=tlE;reflectedLight.indirectDiffuse*=tlE;':''}
if(tlF.w>.003){vec3 rw=(vec4(vViewPosition,0.)*viewMatrix).xyz,rn=(vec4(normal,0.)*viewMatrix).xyz;vec2 rq=cameraPosition.xz-rw.xz-tlR.xy;
 vec3 rp=vec3(rq.x*tlR.z-rq.y*tlR.w,cameraPosition.y-rw.y,rq.x*tlR.w+rq.y*tlR.z);rn=vec3(rn.x*tlR.z-rn.z*tlR.w,rn.y,rn.x*tlR.w+rn.z*tlR.z);
 float rt=(rp.z-tlD.w)/tlD.z;if(rt>.02){vec2 ru=(rp.xy-tlD.xy*rt-tlN.xz)*tlN.yw;if(ru.x>0.&&ru.x<1.&&ru.y>0.&&ru.y<1.){
  float rs=directLight.color.g/max(.0001,directionalLights[NUM_DIR_LIGHTS-1].color.g);
  vec3 rc=texture2D(tlP,ru).rgb*tlF.rgb*(tlF.w*(.22+.78*smoothstep(.02,.30,dot(rn,-normalize(tlD.xyz))))*(.10+.90*clamp(rs,0.,1.)));
  vec3 r0=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse,r1=r0+(diffuseColor.rgb*.88+.05)*rc;float rm=max(r1.r,max(r1.g,r1.b)),rk=max(.60,max(r0.r,max(r0.g,r0.b)));if(rm>rk)r1*=(rk+.38*(1.-exp((rk-rm)/.38)))/rm;reflectedLight.indirectDiffuse+=r1-r0;}}}
#endif
