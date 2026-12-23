module.exports=[require('./shots.js'),
["wxShot(30,0,0.6,14,.75)",8000],
["(()=>{const A=wxT.sp,L=[];let n=0,al=0;const now=(Date.now()-wxT.base)/1e3;for(let i=0;i<wxT.sn;i++){const o=i*10;if(Math.hypot(A[o]-wxT.fx,A[o+2]-wxT.fz)>20)continue;n++;const k=Math.exp(-Math.max(0,wxT.uC-A[o+5])/18)*Math.exp(-Math.max(0,wxT.uR-A[o+6])/40);if(k>.3)al++;if(L.length<5)L.push([+A[o].toFixed(1),+A[o+1].toFixed(3),+A[o+2].toFixed(1),+(now-A[o+4]).toFixed(0),+k.toFixed(2),A[o+9]])}return JSON.stringify({n,al,L,uC:wxT.uC,uR:wxT.uR,U:wxT.mat.uniforms.wxU.value.toArray(),C:wxT.mat.uniforms.wxC.value.toArray()})})()"],
["wxT.mat.uniforms.wxC.value.x=1;wxT.mat.fragmentShader=wxT.mat.fragmentShader.replace('vec3(.62,.6,.79)','vec3(1.,0.,0.)');wxT.mat.needsUpdate=true;'red'",6000,"/tmp/r4/e/shots/t5-red.png"],
];
