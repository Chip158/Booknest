// eye booth: node booth.js DIR OUT ids(comma)|all [hour] : every person near, five looks from the front, both ends in three quarter and profile
const {run}=require('./rig');const fs=require('fs');const [dir,out,ids,hr]=process.argv.slice(2);
run({dir,hour:+(hr||13),date:'2026-04-20',w:300,h:300,dsf:1},async R=>{
await R.ev(`WEATHER.kind='clear';WEATHER.t=9999;YOU.x=-6;YOU.z=0;YOU.yaw=0;stp(60);BDY.hush0=BDY.hush;1`);
const all=(await R.ev(`Object.keys(WKIT.FOLKB).filter(k=>!/^(pepper|mocha|crowd)$/.test(k)).concat([...Array(6).keys()].map(i=>'crowd'+i)).join(',')`)).split(',');
const L=ids==='all'?all:ids.split(',');console.log(L.length,L.join(' '));
await R.ev(`window.BG=null;window.booth=(id)=>{if(BG){scene.remove(BG);try{BG.userData.wk.near.geometry.dispose()}catch(e){}}const F=WKIT.FOLKB[id];let g=F&&F.make?F.make({id,look:{}}):WKIT.wkMake(id.startsWith('crowd')?WKIT.wkWho(id):id,{});if(!g.userData.k)g.userData.k=chK();g.scale.setScalar(g.userData.wk.L.sc||1);BG=g;g.position.set(-14,.05,2);scene.add(g);g.userData.wk.near.visible=true;g.userData.wk.near.frustumCulled=false;return 1};
window.anB=(n)=>{for(let i=0;i<n;i++){const a=BG.userData.al;if(a){a.hb="";a.hn=9;a.gn=9;a.gt=null;a.tk=0}BG.userData.st.mouth="smile";BG.userData.wk.late=1;chibiAnim(BG,1/60,T);WKIT.wkPost(BG.userData,1/60,T)}BG.updateMatrixWorld(true)};
window.BB={r:0,yaw:0};FC=()=>{const u=BG.userData,h=u.wk.c.hd,s=BG.scale.y,v=new THREE.Vector3();u.wk.R.hd.getWorldPosition(v);const y=v.y+.26*s*(u.wk.L.hs||1),a=BB.yaw,d=4;return[v.x+Math.sin(a)*d,y+.12,v.z+Math.cos(a)*d,v.x,y,v.z,11.5*(u.wk.L.hs||1)*s]};1`);
const V=[[0,0,0],[0,-1,0],[0,1,0],[0,0,-1],[0,0,1],[.75,-1,0],[.75,1,0],[-.75,-1,0],[-.75,1,0],[1.35,-1,0],[1.35,1,0],[-1.35,1,0]];
for(let p=0;p*8<L.length;p++){const Q=L.slice(p*8,p*8+8);await R.ev(`strip(${Q.length*V.length},${+process.env.CELL||170},${+process.env.CELL||170},${V.length});1`);
for(const id of Q){const e=await R.ev(`booth('${id}');anB(80);BDY.err+' '+BDY.last`);if(!/^0/.test(e))console.log(id,e);
for(const [a,x,y] of V){const r=await R.ev(`(async()=>{BB.yaw=${a};BDY.gz=[${x},${y}];anB(3);await pic1();snap(${a}===0&&${x}===0&&${y}===0?'${id}':'');return 1})()`);if(r!=='1'){console.log(id,r)}}}
const u=await R.p.evaluate(()=>window.__ev(`STR.c.toDataURL('image/jpeg',.92)`));fs.writeFileSync(out+'-'+p+'.jpg',Buffer.from(u.split(',')[1],'base64'));console.log('sheet',p)}});
