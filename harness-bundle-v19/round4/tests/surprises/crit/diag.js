const O=process.env.OUT||'/tmp/r4/e/tests/crit/d';
module.exports=[require('../shots.js'),["1",14000],
["JSON.stringify({on:wxT.on,s0:new Date(wxT.s0).toString().slice(0,24),wk:WEATHER.kind,sn:wxT.sn,srn:wxT.srn,lpn:wxT.lpn,lrn:wxT.lrn,nq:wxT.nq,grid:WXG.done,err:wxT.err,G:[G.x|0,G.z|0],cam:CAM.cur&&CAM.cur.mode,snowg:SNOWG.value})",100,O+"-default.png"],
["(()=>{const c=camera.position;return JSON.stringify({cam:[c.x.toFixed(1),c.y.toFixed(1),c.z.toFixed(1)],f:[wxT.fx|0,wxT.fz|0]})})()"],
["wxGrid()"],
["(()=>{const m={};const A=wxT.sp;for(let i=0;i<wxT.sn;i++){const x=A[i*10],z=A[i*10+2];if(Math.hypot(x+33,z-31)<14){const k=A[i*10+7]+':'+A[i*10+9].toFixed(1)+':'+A[i*10+1].toFixed(3);m[k]=(m[k]||0)+1}}return JSON.stringify(m)})()"],
["(()=>{let n=0;const A=wxT.sr;for(let i=0;i<wxT.srn;i++){if(Math.hypot(A[i*10]+33,A[i*10+2]-31)<14)n++}return 'rib near square '+n+' ga='+[0,1,2].map(i=>A[i*10+8]).join(',')})()"],
["wxCam(-33,31,0.5,13,.62)",8000],["wxClose();JSON.stringify({c:GFX.calls,t:GFX.tris,nq:wxT.nq})",2500,O+"-square.png"],
];
