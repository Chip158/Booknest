const O=process.env.OUT||'/tmp/r4/e/tests/crit/L';
const st="wxClose();JSON.stringify({c:GFX.calls,t:GFX.tris,nq:wxT.nq,p:renderer.info.programs.length,sn:wxT.sn,srn:wxT.srn,lpn:wxT.lpn,lrn:wxT.lrn,err:wxT.err,ms:wxT.stat.ms})";
module.exports=[require('../shots.js'),["wxClose();1",3000],["wxClose();1",25000],
[st,500,O+"-follow.png"],
["(()=>{wxClose();const M=window.__mocha;if(M.cam().mode!=='walk')M.setCamMode('walk');M.you(-22,26);let k=0;window._iv=setInterval(()=>{k++;YOU.x=-22+k*.11;YOU.z=26-k*.035+Math.sin(k*.05)*.6;YOU.yaw=Math.atan2(.11,-.035);if(k>150)clearInterval(_iv)},100);CAM.push('wxtest',{prio:3,target:visitor,dist:8,pitch:.62,yaw:-1.9,lock:false,ease:6,range:[1,120]});return 'walk'})()",18000],
[st,500,O+"-walk.png"],
["CAM.pop&&CAM.pop('wxtest');wxCam(-8,14,0.9,13,.62)",8000],[st,500,O+"-street.png"],
["wxCam(-33,31,0.5,13,.62)",8000],[st,500,O+"-square.png"],
["wxCam(-16,24,2.2,13,.62)",8000],[st,500,O+"-lawn.png"],
["(()=>{const h=byId.hill;return h?wxCam(h.dx,h.dz,0.6,16,.7):'nohill'})()",8000],[st,500,O+"-hill.png"],
];
