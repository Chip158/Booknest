// snow filling the marks in: the guy walks a loop on the lawn while it snows; then the snow clock is moved on (test-only) 0 / 6 / 12 / 24 minutes
const O=process.env.OUT||'/tmp/r4/e/shots/fill';
const X=+(process.env.FX||-16),Z=+(process.env.FZ||24);
module.exports=[require('../shots.js'),["1",10000],
[`(()=>{wxClose();const M=window.__mocha;if(M.cam().mode!=='walk')M.setCamMode('walk');M.you(${X}-4,${Z});let k=0;window._iv=setInterval(()=>{k++;const a=k*.03;YOU.x=${X}+Math.cos(a)*4;YOU.z=${Z}+Math.sin(a)*2.2;YOU.yaw=Math.atan2(-Math.sin(a)*4,Math.cos(a)*2.2);if(k>400)clearInterval(_iv)},100);CAM.push('wxtest',{prio:3,tx:${X},ty:0,tz:${Z},dist:10,pitch:1.0,yaw:2.2,lock:true,ease:12,range:[1,120]});return WEATHER.kind})()`,42000],
["clearInterval(_iv);YOU.x+=9;wxClose();JSON.stringify({wk:WEATHER.kind,cl:+wxT.cl.toFixed(1),lpn:wxT.lpn,nq:wxT.nq})",3000,O+"-00.png"],
["wxT.cl+=6;wxT.t4=1;'6'",2000,O+"-06.png"],
["wxT.cl+=6;wxT.t4=1;'12'",2000,O+"-12.png"],
["wxT.cl+=12;wxT.t4=1;'24'",2000,O+"-24.png"],
];
