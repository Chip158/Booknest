const O=process.env.OUT||'/tmp/r4/e/tests/crit/fin/a-trail';
module.exports=[require('../shots.js'),["wxClose();1",4000],
["(()=>{if(IN.on){try{inExit&&inExit()}catch(e){}}const far=ACTS.filter(a=>byId[a.p]&&!byId[a.p].interior&&Math.hypot(byId[a.p].x-G.x,byId[a.p].z-G.z)>60);const a=far[0];if(!a)return 'nofar';startAct(Object.assign({},a),'test');return 'go '+a.p+' '+a.doing})()",30000],
["wxClose();JSON.stringify({mode:G.mode,IN:IN.on,vis:mocha.visible,lrn:wxT.lrn,nq:wxT.nq})",500,O+"-1.png"],
["(()=>{wxClose();CAM.push('wxtest',{prio:3,target:mocha,dist:10,pitch:.8,yaw:(mocha.rotation.y||0)+1.9,lock:false,ease:6,range:[1,120]});return 'cam'})()",8000,O+"-2.png"],
["wxClose();'x'",6000,O+"-3.png"]];
