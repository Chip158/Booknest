const O=process.env.OUT||'/tmp/r4/e/tests/crit/fin/a-synth';
const lay=(x0,z0,dx,dz,kind,slot)=>`(()=>{const n=CAST.length;for(let k=0;k<90;k++){const t=k/89;wxLive(n+${slot},${x0}+${dx}*t+Math.sin(t*6)*.8,${z0}+${dz}*t,${kind})}wxT.W[(n+${slot})*4]=1e9;wxT.dirty=1;wxBuild();return 'laid '+wxT.lrn+' '+wxT.lpn+' nq '+wxT.nq})()`;
module.exports=[require('../shots.js'),["wxShot(-14,30,0.5,12,.7)",12000],
[lay(-22,22,10,6,8,1)],[lay(-21,24,10,6,0,0)],
["wxCam(-16,25,2.2,11,.75,0,-30,40)",9000],["wxClose();'x'",500,O+"-lawn.png"],
[lay(-12,10,9,8,8,1)],[lay(-12,12,9,8,0,0)],
["wxCam(-8,14,0.9,11,.75,0,-30,40)",9000],["wxClose();'x'",500,O+"-street.png"]];
