// ==== V22 SPEED: where we left off ==== the opening picture is the last thing he saw. A small photo of the view (about 40 KB, kept beside the save in a store of its own, never in the room the save needs)
const LAST={t:0,n:0,kb:0,err:''};
function lastKeep(now){try{if(LAST.busy||!GOV.fr||BOOT.el||PF.bad||cv.width<8||!window.indexedDB||CAM.cur||G.mode==='trip'&&camS.mode!=='walk')return;LAST.busy=1;LAST.t=performance.now();
 const W=390,H=Math.round(W*innerHeight/innerWidth),c=document.createElement('canvas');c.width=W;c.height=H;fsRender(1);/* the canvas holds its picture only until the browser takes it: drawn and copied in one go */c.getContext('2d').drawImage(cv,0,0,W,H);
 c.toBlob(b=>{LAST.busy=0;if(!b)return;LAST.kb=Math.round(b.size/1024);const q=indexedDB.open('mocha-pic',1);q.onupgradeneeded=()=>q.result.createObjectStore('p');q.onerror=()=>{};q.onsuccess=()=>{try{const d=q.result,x=d.transaction('p','readwrite');x.objectStore('p').put({b,at:Date.now(),w:W,h:H},'last');x.oncomplete=()=>{LAST.n++;d.close()};x.onabort=x.onerror=()=>d.close()}catch(e){LAST.err=e.message}}},'image/jpeg',.74)}catch(e){LAST.busy=0;LAST.err=e.message}}
LIFE.on('last',v=>{if(!v)lastKeep()});// he looks away: that is the view he will come back to
LIFE.every(()=>{const n=performance.now();if(n-LAST.t>15e4&&Date.now()-lastInput>6e3&&!UIQ.level&&!mapOpen&&!TK.open&&n>4e4)lastKeep()},5000);// and now and then in a calm moment, in case the phone closes the page without a word
// ==== V22 SPEED: where we left off END ====
