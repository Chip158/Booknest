// ---- LIFE 8: JANUARY 6, HOW TO MISS A TRAIN (5.4). Only when somebody is there to see it; the letter, the note and the news of the next day come from KRLCAL. r = seconds since the doors of Tamarack's train opened ----
const KRLT={d:0,s:0,run:0};
const krlWatch=()=>camS.mode==='walk'&&!IN.on&&!!KR.pos()&&Math.hypot(YOU.x-147.6,YOU.z-6)<34;
function krlLen(ax,az,bx,bz){try{const r=navRoute(ax,az,bx,bz,null);let L=0,x=ax,z=az;for(let i=0;i<r.n;i++){L+=Math.hypot(r.P[2*i]-x,r.P[2*i+1]-z);x=r.P[2*i];z=r.P[2*i+1]}return L+Math.hypot(bx-x,bz-z)||30}catch(e){return 40}}
const KRLTP=[148.5,8.4];// three metres before the last open door
function krlTrain(now){if(KL.md(now)!==106)return;const K=KR.S(),Y=new Date(now).getFullYear();if((K.ev.miss|0)===Y)return;const se=tamSeason(now);if(!se)return;const r=(now-se.td)/1e3,L=KRLT;if(r<-150)return;if(r>75){if(L.s){L.s=0;KR.free('train')}KR.mark('ev.miss');return}
 if(!krlWatch()&&L.s<3)return;if(TK.open&&TK.id==='krampus'&&r>-3)talkClose(true);
 if(L.s===0){if(r<-120||r>-70||KR.on||TK.open||!krAt('krplat'))return;L.s=1;L.t=r;KR.hold('train',240);KR.pose('pockets',5);KR.say('the curtains. i have forgotten the curtains. one moment. it will not leave without me',5);return}
 if(L.s===1&&r>L.t+5.5){L.s=2;KR.go(HOMEPT.caboose.x,HOMEPT.caboose.z,null,()=>{KR.hold('train',240)},2.8);return}
 if(L.s===2){if(!L.len)L.len=krlLen(HOMEPT.caboose.x,HOMEPT.caboose.z,KRLTP[0],KRLTP[1]);if(r>=Math.max(3,27-L.len/5.2)&&r<30&&!KR.on)krlMiss(se);}}
function krlMiss(se){const L=KRLT;L.s=3;if(TK.open)talkClose(true);const at=()=>(Date.now()-se.td)/1e3,f=navFloor(149,2),pos=new THREE.Vector3(149.25,f+1.75,1.1);let there=0;
 KR.ring();
 KR.start('train',{sec:75,cine:1,s:0,shot:(dt,R)=>{const c=!R.cc;R.cc=1;const p=KR.pos();return{pos,at:p.x>146.6?null:{x:148.4,y:f,z:13.5},rt:.24,s:4,cut:c}},you:()=>{YOU.moving=0;return false},
  frame(dt,R){const t=at(),st=KR.o.userData.st;if(!R.go){R.go=1;KR.go(KRLTP[0],KRLTP[1],Math.PI,()=>{there=1;KR.hold('train',240)},5.2)}if(st)st.run=krT().walk?1:0;if(krT().walk&&(R.b=(R.b||0)+dt)>1.1){R.b=0;KR.bell(.8,.95+Math.random()*.2)}
   if(there&&R.s===0){R.s=1;R.w=R.t;KR.bell(1);try{emote(KR.o,'!',1.1)}catch(e){}}
   else if(R.s===1&&R.t>R.w+1.2){R.s=2;KR.pose('shoe')}
   if(R.s<3&&t>41.5){if(!there){KR.put(KRLTP[0],KRLTP[1],Math.PI)}R.s=3;KR.pose('shoe');toast('🚂 Tamarack, from the window: "'+KRDAY.train.tam+'"');setTimeout(()=>{try{if(KR.on)youPhotoQ()}catch(e){}},900)}
   else if(R.s===3&&t>47){R.s=4;KR.pose(null);KR.face(151,-20,1);krlSub(KRDAY.train.gone+'.')}
   else if(R.s===4&&t>50.5){R.s=5;KR.pose('shy');krlSub('the doors closed so fast.')}else if(R.s===5&&t>53.2){R.s=6;krlSub('for a slow train.')}
   else if(R.s===6&&t>56){R.s=7;KR.face(YOU.x,YOU.z,1);KR.pose('pockets');krlSub('i will have to stay another year.')}else if(R.s===7&&t>59){R.s=8;KR.pose(null);krlSub('it cannot be helped. is that soup')}else if(R.s===8&&t>63)KR.stop('done')},
  end(){krlHush();L.s=0;KR.mark('ev.miss');if(!((KR.S().fn|0)&16)&&G.mode!=='trip')krlFN(4,Date.now());try{youRelAdd('krampus',3)}catch(e){}KR.free('train');KR.free('go')}})}
// one photo by itself, like on the wheel
function youPhotoQ(){p21Flash();const t0=toast;let pid=null;toast=function(){};try{pid=youPhoto()}finally{toast=t0}if(pid)p21Print(pid)}
await BOOT.r();
// two devices: the small bit fields of this block are joined, not compared (S.kr.lb once-ever things; S.kr.cb letters and news of the same year)
{const u=svUnion;svUnion=function(a,b){const g=(q,k)=>q&&q.kr&&typeof q.kr[k]==='number'?q.kr[k]|0:0,A=['lb','cb','cy'].map(k=>g(a,k)),B=['lb','cb','cy'].map(k=>g(b,k)),N=b&&b.kr&&typeof b.kr==='object'?Object.entries(b.kr).filter(q=>typeof q[1]==='number'):[],r=u.apply(this,arguments);try{if(a&&b&&a.born===b.born&&a.kr){for(const [k,v] of N)if(!(a.kr[k]>=0))a.kr[k]=v;if(A[0]|B[0])a.kr.lb=A[0]|B[0];if(A[2]&&A[2]===B[2])a.kr.cb=A[1]|B[1];else if(B[2]>A[2])a.kr.cb=B[1];else if(A[2]>B[2])a.kr.cb=A[1]}}catch(e){}return r}}
