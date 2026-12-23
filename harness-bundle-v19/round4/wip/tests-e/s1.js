const O=process.env.OUT||'/tmp/r4/e/shots/a';
module.exports=[require('./shots.js'),["1",14000],
["wxCam(-8,14,0.9,13,.62)",8000],["wxClose();JSON.stringify({c:GFX.calls,t:GFX.tris,nq:typeof wxT!=='undefined'?wxT.nq:-1})",2500,O+"-street.png"],
["wxCam(-16,24,2.2,13,.62)",8000],["wxClose();JSON.stringify({c:GFX.calls,t:GFX.tris,nq:typeof wxT!=='undefined'?wxT.nq:-1})",2500,O+"-lawn.png"],
["wxCam(-33,31,0.5,13,.62)",8000],["wxClose();JSON.stringify({c:GFX.calls,t:GFX.tris,nq:typeof wxT!=='undefined'?wxT.nq:-1})",2500,O+"-square.png"],
];
