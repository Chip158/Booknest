(()=>{const R=[];const n=byId.needle;const go=(nm,x,z,dx,dz,s)=>{YOU.x=x;YOU.z=z;window.__mocha.you(x,z);for(let i=0;i<s;i++)youStep(dx,dz,1,1/30,0);R.push(nm+' '+[x,z].map(v=>v.toFixed(1)).join(',')+' -> '+YOU.x.toFixed(2)+','+YOU.z.toFixed(2))};
R.push('needle '+n.x+','+n.z);for(let k=0;k<6;k++){const a=k/6*Math.PI*2+Math.PI/6;go('feet'+k,n.x+Math.cos(a)*11,n.z+Math.sin(a)*11,-Math.cos(a),-Math.sin(a),200)}
go('rail-z9',-58.5,10,-1,0,90);go('rail-z18',-58.5,18,-1,0,90);go('rail-hb',-58.5,-40.6,-1,0,60);return R.join('\n')})()
