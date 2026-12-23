// follow Mocha while he travels outdoors: his soft drag line behind him
const O=process.env.OUT||'/tmp/r4/e/shots/mocha';
const pick="(()=>{if(window._m)return 'have';if(G.mode!=='travel'||IN.on||!mocha.visible||placeAt(G.x,G.z))return 'wait '+G.mode;window._m=1;wxClose();const M=window.__mocha;if(M.cam().mode!=='walk')M.setCamMode('walk');M.you(G.x+4,G.z+4);CAM.push('wxtest',{prio:3,target:mocha,dist:10,pitch:.8,yaw:mocha.rotation.y+Math.PI,lock:false,ease:3,range:[1,120]});return 'go'})()";
module.exports=[require('./shots.js'),["1",6000],...Array(40).fill([pick,3000]),["wxClose();JSON.stringify({lrn:wxT.lrn,m:window._m||0})",20000,O+"-1.png"],["wxClose();'x'",15000,O+"-2.png"]];
