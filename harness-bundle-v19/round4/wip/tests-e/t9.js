module.exports=[require('./shots.js'),
["wxCam(-27,24,0.3,16,.9)",7000],
["(()=>{const g=wxT.geo,P=g.attributes.position.array,S_=g.attributes.aS.array,W=g.attributes.aW.array,U=g.attributes.uv.array;const out=[];for(let q=0;q<wxT.nq;q+=Math.floor(wxT.nq/6)){const v=q*4;out.push({q,p:Array.from(P.slice(v*3,v*3+12)).map(x=>+x.toFixed(2)),s:Array.from(S_.slice(v*3,v*3+3)).map(x=>+x.toFixed(2)),w:Array.from(W.slice(v*3,v*3+3)).map(x=>+x.toFixed(1)),u:Array.from(U.slice(v*2,v*2+8)).map(x=>+x.toFixed(2))})}return JSON.stringify({nq:wxT.nq,U:wxT.mat.uniforms.wxU.value.toArray().map(x=>+x.toFixed(1)),out})})()"],
];
