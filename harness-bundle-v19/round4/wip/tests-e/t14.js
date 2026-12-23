module.exports=[require('./shots.js'),
["1",25000],
["(()=>{const m={};const A=wxT.sp;for(let i=0;i<wxT.sn;i++){const o=i*10,ga=A[o+9],k=(ga>.95?'L':ga>.2?'P':ga>.05?'S':'R')+Math.round(A[o]/8)*8+','+Math.round(A[o+2]/8)*8;m[k]=(m[k]||0)+1}const E=Object.entries(m).sort((a,b)=>b[1]-a[1]);return ['L','P','R'].map(c=>E.filter(e=>e[0][0]===c).slice(0,6).map(e=>e.join(':')).join(' ')).join(' || ')})()"],
];
