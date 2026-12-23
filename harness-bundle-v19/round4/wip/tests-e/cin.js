// Saturday 20:30: walk into the cinema and look at the screen
const O=process.env.OUT||'/tmp/r4/e/shots/cin';const D=+(process.env.CD||22);
module.exports=[require('./shots.js'),["1",4000],
["(()=>{const q=spotWorld('cinema','seat');wxClose();const M=window.__mocha;if(M.cam().mode!=='walk')M.setCamMode('walk');M.you(q.x,q.z);return 'in'})()",4000],
["'start:'+inStart('cinema','you',null,'in')",9000],
[`(()=>{const P=byId.cinema,q=toWorld(P,0,-P.d/2+.3);CAM.push('wxtest',{prio:3,tx:q.x,ty:4.4,tz:q.z,dist:${D},pitch:.16,yaw:P.ry,lock:true,ease:12,range:[1,120]});wxClose();return 'scr'})()`,9000,O+"-a.png"],
["wxClose();'x'",14000,O+"-b.png"],
];
