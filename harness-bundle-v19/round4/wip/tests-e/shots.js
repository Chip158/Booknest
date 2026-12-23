// helpers installed in the page (through __ev): wxShot(x,z,yaw,dist,pitch) puts the walker there in walk view; wxGrid() where the marks are
const src=function(){
 window.wxClose=()=>{try{f6Close()}catch(e){}try{panelOpen(false)}catch(e){}document.querySelectorAll('button').forEach(b=>{if(/^(×|✕|Into town)$/.test(b.textContent.trim())&&b.offsetParent)b.click()})};
 window.wxShot=(x,z,yaw,dist,pitch)=>{const M=window.__mocha;wxClose();try{STYLE.shots.reset&&STYLE.shots.reset()}catch(e){}if(M.cam().mode!=='walk')M.setCamMode('walk');M.you(x,z);M.cam({yaw,dist,pitch,tx:x,tz:z});M.cam.tick&&M.cam.tick(80,.05);return 'shot'};
 window.wxCam=(x,z,yaw,dist,pitch,y,yx,yz)=>{wxClose();const M=window.__mocha;try{if(M.cam().mode!=='walk')M.setCamMode('walk');M.you(yx!=null?yx:x+2,yz!=null?yz:z+2)}catch(e){}CAM.push('wxtest',{prio:3,tx:x,ty:y||0,tz:z,dist,pitch,yaw,lock:true,ease:12,range:[1,120]});return 'cam'};
 window.wxGrid=()=>{const m={};const add=(A,n)=>{for(let i=0;i<n;i++){const k=Math.round(A[i*10]/10)*10+','+Math.round(A[i*10+2]/10)*10;m[k]=(m[k]||0)+1}};add(wxT.sp,wxT.sn);add(wxT.sr,wxT.srn);add(wxT.lp,wxT.lpn);add(wxT.lr,wxT.lrn);return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,14).map(e=>e.join(':')).join(' ')};
 return 'ok'};
module.exports='('+src.toString()+')()';
