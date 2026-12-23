const O=process.env.OUT||'/tmp/r4/e/tests/crit/corn';
module.exports=[require('../shots.js'),["wxClose();1",3000],
["(()=>{const r=wxfReel(Date.now());const a=Object.assign({},WXF_ACT);if(!WXF_ACT.ok(Date.now()))return 'notok';startAct(a,'test');const q=spotWorld('cinema','seat');G.x=q.x;G.z=q.z;mocha.position.x=q.x;mocha.position.z=q.z;return JSON.stringify({mode:G.mode,act:G.act&&G.act.doing,r:r&&r.title})})()",20000],
["JSON.stringify({mode:G.mode,act:G.act&&G.act.doing,fx:G.act&&G.act.fx,movie:!!MOVIE,film:MOVIE&&MOVIE.film.title,prop:moPropFor(G.act),you:wxF.reel&&wxF.reel.wx.map(s=>s.you)})"],
["(()=>{const q=spotWorld('cinema','seat');wxClose();const M=window.__mocha;if(M.cam().mode!=='walk')M.setCamMode('walk');M.you(q.x+1.2,q.z+1);return 'in:'+inStart('cinema','you',null,'in')})()",9000],
["(()=>{wxClose();const p=mocha.position;CAM.push('wxtest',{prio:3,tx:p.x,ty:p.y+.7,tz:p.z,dist:7,pitch:.06,yaw:(byId.cinema.ry||0)+Math.PI,lock:true,ease:12,range:[.5,120]});return 'cam'})()",6000,O+"-0.png"],
["wxF.hide=performance.now();'hide'",1200,O+"-1.png"],
["'x'",4500,O+"-2.png"]];
