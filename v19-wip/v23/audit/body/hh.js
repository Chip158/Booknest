// hand in hand with the layer: how far is his hand from the meeting point? node hh.js TAG DIR
const {run,S}=require('./rig');const out=__dirname+'/f/';const T=process.argv[2],dir=process.argv[3];
run({dir,hour:14.5,date:'2026-10-20',w:390,h:560,dsf:1.5},async R=>{await R.ev(`stp(60);YOU.x=-10;YOU.z=4.5;YOU.yaw=1.57;stp(60);G.act=null;G.route=null;G.target=null;G.mode='idle';G.timer=60;G.x=-9;G.z=5.4;G.vx=G.vz=0;stp(60);HH.min=0;const L=ACTS.filter(a=>a.p==='library'&&!/^(bikeride|sleep|movie|ferry|ride|bench)$/.test(a.fx||''));startAct(L[0]);stp(20);1`);
console.log('take',await R.ev(`JSON.stringify([hhCan(),hhTake(),HH.on,G.mode])`));
console.log(T,await R.ev(`(()=>{const v=new THREE.Vector3(),q=visitor.userData.wk,L=[];for(let i=0;i<24;i++){stp(15);if(HH.w>.9){visitor.updateMatrixWorld(true);q.R.grip[HH.arm].getWorldPosition(v);L.push([+v.distanceTo(HH.H).toFixed(3),+HH.w.toFixed(1),YOU.moving>.1?'m':'s'])}}return JSON.stringify([HH.on,L])})()`));
await R.film(out+T+'-g-hand.jpg','1',{n:8,k:12,cw:200,ch:287});});
