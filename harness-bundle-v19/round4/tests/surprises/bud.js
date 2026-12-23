// budget: same views on before/after; draws (GFX.calls, incl. shadow passes when they redraw), triangles, programs; then the cost of the WX frame hook; then Battery saver
const has="typeof wxT!=='undefined'";
const V=[["street",-8,14,0.9,13,.62],["lawn",-16,24,2.2,13,.62],["square",-33,31,0.5,13,.62],["far",-20,20,0.6,40,.75]];
const S=[require('./shots.js'),["1",20000]];
for(const [n,x,z,y,d,p] of V){S.push([`wxCam(${x},${z},${y},${d},${p})`,7000]);S.push([`(()=>{let c=0,t=0,k=0;const L=[];return JSON.stringify({v:'${n}',c:GFX.calls,t:GFX.tris,p:renderer.info.programs.length,nq:${has}?wxT.nq:-1})})()`,1500])}
S.push([`(()=>{if(!(${has}))return 'no wx';const f0=wxTrackFrame;let n=0,ms=0;window._wxp=()=>({n,ms:+(ms/Math.max(1,n)).toFixed(3)});wxTrackFrame=function(dt){const t=performance.now();const r=f0(dt);ms+=performance.now()-t;n++;return r};return 'instr'})()`,15000]);
S.push([`(()=>{if(!(${has}))return 'no wx';return JSON.stringify({hook:_wxp(),build:wxT.stat,grid:+WXG.ms.toFixed(0),sn:wxT.sn,srn:wxT.srn,lpn:wxT.lpn,lrn:wxT.lrn})})()`]);
S.push([`(()=>{__mocha.tier(0);return 'tier0 '+TIER.n})()`,14000]);
S.push([`JSON.stringify({tier:TIER.n,saver:SET.saver,on:${has}?wxT.on:-1,vis:${has}&&wxT.mesh?wxT.mesh.visible:-1,c:GFX.calls,p:renderer.info.programs.length})`]);
module.exports=S;
