// Sunday: Wendell's late-show TV plays the reel
const O=process.env.OUT||'/tmp/r4/e/shots/tv';
module.exports=[require('./shots.js'),["1",12000],
["(()=>{const r=typeof wxfReel==='function'?wxfReel(Date.now()):null;TV.force=true;const q=spotWorld('neighbor','fireA');wxClose();const M=window.__mocha;if(M.cam().mode!=='walk')M.setCamMode('walk');M.you(q.x,q.z);return JSON.stringify({reel:r&&r.title,tv:[TV.x,TV.z],q})})()",3000],
["'start:'+inStart('neighbor','you',null,'in')",9000],
["(()=>{CAM.push('wxtest',{prio:3,tx:TV.x,ty:1.1,tz:TV.z,dist:3.2,pitch:.25,yaw:(TV.mesh?Math.atan2(TV.mesh.getWorldDirection(new THREE.Vector3()).x,TV.mesh.getWorldDirection(new THREE.Vector3()).z):0),lock:true,ease:12,range:[.5,120]});wxClose();return JSON.stringify({IN:IN.on,pid:IN.pid,film:TV.film&&TV.film.title,me:!!(TV.film&&TV.film.me),on:TV.on,n:TV.n})})()",8000,O+"-1.png"],
["wxClose();JSON.stringify({film:TV.film&&TV.film.title,n:TV.n,err:typeof wxF!=='undefined'?wxF.err:null})",12000,O+"-2.png"],
];
