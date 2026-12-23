const near="(()=>{let b=null,bd=1e9;const A=wxT.sp;for(let i=0;i<wxT.sn;i++){const o=i*10,d=Math.hypot(A[o]-X,A[o+2]-Z);if(d<bd&&A[o+9]>.5){bd=d;b=[A[o],A[o+2]]}}window._p=b;return JSON.stringify(b)})()";
module.exports=[require('./shots.js'),
[near.replace('X','(-20)').replace('Z','24')],
["wxCam(_p[0],_p[1],0.5,5,.9)",7000],
["wxClose();'x'",2500,"/tmp/r4/e/shots/t11-close.png"],
[near.replace('X','30').replace('Z','52')],
["wxCam(_p[0],_p[1],2.5,6,.85)",7000],
["wxClose();'x'",2500,"/tmp/r4/e/shots/t11-home.png"],
];
