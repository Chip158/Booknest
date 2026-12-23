module.exports=[require('./shots.js'),
["wxCam(-27,24,0.3,16,.9)",6000],
["wxT.mat.blending=THREE.NormalBlending;wxT.mat.fragmentShader=wxT.mat.fragmentShader.replace('gl_FragColor=vec4(c,1.);','gl_FragColor=vec4(1.,0.,0.,1.);').replace('if(a<.004)discard;','');wxT.mat.vertexShader=wxT.mat.vertexShader.replace('vec4 mvPosition=modelViewMatrix*vec4(position,1.);','vec4 mvPosition=modelViewMatrix*vec4(position+vec3(0.,.5,0.),1.);');wxT.mat.needsUpdate=true;wxClose();'up'",5000,"/tmp/r4/e/shots/t10-up.png"],
["wxT.mat.depthTest=false;wxT.mat.needsUpdate=true;wxClose();'nodepth'",5000,"/tmp/r4/e/shots/t10-nd.png"],
];
