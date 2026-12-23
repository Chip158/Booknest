module.exports=[require('./shots.js'),
["(()=>{const q=spotWorld('cinema','seat');wxClose();const M=window.__mocha;if(M.cam().mode!=='walk')M.setCamMode('walk');M.you(q.x,q.z);return JSON.stringify(q)})()",4000],
["(()=>{const b=[...document.querySelectorAll('#near,#near *,button,[role=button]')].find(b=>/Enter Rain City Cinema/.test(b.textContent)&&b.offsetParent);if(b){b.click();return 'clicked'}return 'start:'+inStart('cinema','you',null,'in')})()",9000],
["wxClose();JSON.stringify({IN:IN.on,pid:IN.pid,auto:wxF.auto,MOVIE:!!MOVIE,figs:Object.keys(wxF.fig),err:wxF.err,inVis:byId.cinema.inVis,calls:GFX.calls,progs:renderer.info.programs.length})",3000,"/tmp/r4/e/shots/f4-cinema.png"],
["wxClose();JSON.stringify({auto:wxF.auto,err:wxF.err})",15000,"/tmp/r4/e/shots/f4-cinema2.png"],
];
module.exports.push(["(()=>{const P=byId.cinema,q=toWorld(P,0,-P.d/2+.3);CAM.push('wxtest',{prio:3,tx:q.x,ty:4.6,tz:q.z,dist:11,pitch:.18,yaw:P.ry,lock:true,ease:12,range:[1,120]});wxClose();return 'scr'})()",6000,"/tmp/r4/e/shots/f4-screen1.png"]);
module.exports.push(["wxClose();'x'",9000,"/tmp/r4/e/shots/f4-screen2.png"]);
module.exports.push(["wxClose();JSON.stringify({err:wxF.err,calls:GFX.calls,tris:GFX.tris,progs:renderer.info.programs.length})",12000,"/tmp/r4/e/shots/f4-screen3.png"]);
