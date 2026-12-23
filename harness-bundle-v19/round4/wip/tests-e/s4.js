const O=process.env.OUT||'/tmp/r4/e/shots/mocha';
const pick="(()=>{if(window._m)return 'have';if(G.mode!=='travel'||IN.on||!mocha.visible||!wxOut(G.x,G.z))return 'wait '+G.mode+(IN.on?' in':'');window._m=performance.now();wxClose();const M=window.__mocha;if(M.cam().mode!=='walk')M.setCamMode('walk');M.you(G.x+5,G.z+5);CAM.push('wxtest',{prio:3,target:mocha,dist:9,pitch:1.0,yaw:mocha.rotation.y+Math.PI,lock:false,ease:3,range:[1,120]});return 'go'})()";
module.exports=[require('./shots.js'),["1",6000],...Array(70).fill([pick,1500])];
module.exports.after=["(()=>{wxClose();return JSON.stringify({mode:G.mode,lrn:wxT.lrn,inside:!!placeAt(G.x,G.z)})})()"];
