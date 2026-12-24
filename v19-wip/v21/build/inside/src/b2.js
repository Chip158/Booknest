// ---- the camera in the rooms: a little lower, so a phone shows faces and shelves and not mostly boards. LAYOUTS[shop].pit = its own angle
function inPit(P,por){const L=P&&P.lyt;if(!por)return POLR.pit.l;return L&&L.pit||(P&&P.shell&&P.id!=='home'?.68:POLR.pit.p)}
{const f=polRoomDist;polRoomDist=function(P){const por=innerWidth<innerHeight;if(!por||!P)return f(P);const a=POLR.pit.p;POLR.pit.p=inPit(P,1);try{const L=P.lyt,d=f(P);return P.shell&&P.id!=='home'&&L?Math.max(6.5,d*(L.near||.9)):d}finally{POLR.pit.p=a}}}// (a tenth nearer: people are bigger on a phone)
{const f=inCam;inCam=function(P,who){const e=f(P,who);if(e&&e.owner==='room'&&innerWidth<innerHeight)e.pitch=inPit(P,1);return e}}
{const f=flRefit;flRefit=function(){const r=f.apply(this,arguments),e=CAM.cur;if(IN.on&&IN.P&&e&&e.owner==="room"&&innerWidth<innerHeight){e.pitch=inPit(IN.P,1);inSnap(e)}return r}}
