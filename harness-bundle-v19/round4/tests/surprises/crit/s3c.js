const pickW="(()=>{if(window._w)return 'have '+_w.id;let b=null,bd=1e9;for(const T of TOWN.set){const n=T.n,c=T.c;if(!n.walk||!c.obj.visible||n.inP||!c.obj.parent)continue;const d=Math.random();if(d<bd){bd=d;b=c}}if(!b)return 'none';window._w=b;wxClose();const M=window.__mocha;if(M.cam().mode!=='walk')M.setCamMode('walk');M.you(b.obj.position.x+3,b.obj.position.z+3);CAM.push('wxtest',{prio:3,target:b.obj,dist:11,pitch:.75,yaw:b.obj.rotation.y+Math.PI,lock:false,ease:4,range:[1,120]});return b.id})()";
module.exports=[require('../shots.js'),["1",8000],
...Array(30).fill([pickW,4000]),["1",25000],["wxClose();JSON.stringify({w:_w&&_w.id,walk:TN[_w.id]&&TN[_w.id].walk,lpn:wxT.lpn,nq:wxT.nq})",1000,"/tmp/r4/e/tests/crit/fin/a-follow-1.png"],
["wxClose();'x'",15000,"/tmp/r4/e/tests/crit/fin/a-follow-2.png"],
];
