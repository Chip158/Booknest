(async()=>{const M=__mocha,w=ms=>new Promise(r=>setTimeout(r,ms)),R=[],till=async(f,ms)=>{const t=performance.now();while(performance.now()-t<ms){if(f())return Math.round(performance.now()-t);await w(100)}return -1};
R.push('hits '+JSON.stringify([-36,-36.5,-37,-37.5,-38,-38.5,-39,-39.5,-40].map(x=>[x,COL.hit(x,33,.3),COL.hit(x,31.5,.3),COL.hit(x,34.5,.3)])));
R.push('circ '+JSON.stringify(V21.circ.filter(c=>Math.hypot(c[0]+38,c[1]-33)<5)));
for(const [x,z] of [[-36.5,33],[-38,35],[-36.5,33],[-38,35],[-37,32.4],[-36.8,33.5]]){at(x,z,1.57);await w(700);const d=inDoorOf('townhall');const g=M.inside.tapGo(d.wx-d.nx*1.5,d.wz-d.nz*1.5);const L=[];for(let i=0;i<80&&!IN.on;i++){await w(100);if(i%8===0)L.push(YOU.x.toFixed(1)+','+YOU.z.toFixed(1))}R.push(x+','+z+' '+(IN.on?'IN':'NO')+' tap '+JSON.stringify(g)+' hit '+COL.hit(x,z,.3)+' '+L.join(' '));if(IN.on){await w(900);M.inside.exit({fade:false})}await w(600)}
return R.join('\n')})()
