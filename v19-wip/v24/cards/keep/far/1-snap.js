// ==== V24 KEEP, SECOND FILE ==== the right second: the game knows it, and keeps ONE picture of it, without asking. Not a second picture is drawn for it: what has just been drawn for his eyes is copied, everything else happens later, when nothing goes on
const KP=window.KEEP,hy=Math.hypot,cl=(v,a,b)=>v<a?a:v>b?b:v,tr=(f,d)=>{try{return f()}catch(e){return d}},w_=k=>window[k]||{},bad=(e,w)=>{KP.err=w+': '+(e&&e.message);if((KP.en=(KP.en|0)+1)<3)console.warn('V24 keep',w,e)};
const st=()=>{const x=S.x24&&typeof S.x24==='object'?S.x24:(S.x24={}),v=x.kp&&typeof x.kp==='object'?x.kp:(x.kp={});if(!Array.isArray(v.L))v.L=[];if(!Array.isArray(v.n))v.n=[];return v};KP.st=st;
// ---------- the moments. ok = it is so far, now · w = these words stand on the screen, and d seconds later it is so far · c = [where in the picture, across and down, how wide] · l = what he writes below it, dry and exact
const FT=(s,a)=>{const F=w_('PLY').F;return!!F&&F.on&&F.st===s&&F.fT>=a},own=()=>!!w_('PLY').F.own;
const M=KP.M={
 eyes:{ok:()=>FT('poof',1.78)&&w_('PLY').F.ct==null,c:[.5,.42,1],l:['this is the second before i stopped being nice.']},
 heap:{ok:()=>FT('heap',own()?2.7:3.75),c:[.5,.45,1],l:['i won. what did i win','that was all my snow. it came back.','he ran. so he is the dry one.'],i:()=>own()?1:w_('PLY').F.esc?2:0},
 mind:{ok:()=>{const m=w_('MND').wk;return!!m&&m.t>4.12/* (he has turned round once, and shows his face again, still high up) */},c:[.5,.46,1],l:['there were more sentences in there.'],
  /* his very first sentence of his own is what stands below it */s:()=>{const r=tr(()=>w_('MND').wk.r.say);return typeof r==='string'?r:''},dim:1},
 draw:{w:/you remembered it better than me/,d:.35,p:1,l:['i drew it before you came. that one is somebody.']},
 sheet:{w:/now it is twenty past/,d:.55,c:[.5,.5,1],l:['it was twenty past. it still is.']},
 barrel:{w:/nine out of ten/,d:.5,c:[.5,.5,1],l:['those were sorted.']},
 bath:{w:/eight out of ten/,d:.5,c:[.5,.5,1],l:['it was occupied.']},
 cups:{/* the tower bends over his hat, and he looks at his cup */ok:()=>{const q=w_('INQ').S;return!!q&&q.ux!=null&&!q.car&&!q.fell&&hy(q.lx,q.lz)>1.0},c:[.5,.45,1],l:['i only wanted the one.']},
 look:{w:/IT LOOKED AT ME/,d:.6,c:[.5,.52,1],l:['it looked at everybody. gus was first.']},
 boat:{w:/It is a sheet\./,d:6.7,c:[.5,.55,1],l:['you gave it eyes. it used them.']},
 island:{w:/that is not an island/,d:.5,c:[.5,.55,1],l:['we were sitting on her. she was polite about it.']},
 whale:{w:/don.t blink first/,d:3.5,c:[.5,.52,1],l:['she asked the way. with one eye.']},
 wash:{w:/^oh\. HELLO\.$/,d:.6,c:[.5,.5,1],l:['nobody had eyes. i had a pen.']},
 ball:{w:/he looks like somebody who lives here|he can swim\. look/,d:.9,c:[.5,.53,1],l:['he had no nose. now he lives here.']},
 hold:{w:/HOLD IT!/,d:.4,c:[.5,.53,1],l:['the town leaned. he had the rope.']},
 sled:{ok:()=>{const q=w_('PLY').S;return!!q&&q.on&&q.st==='bank'&&q.t>2.1},c:[.46,.43,.9],l:['we stopped. he stopped a little deeper.']}};
for(const k in M)M[k].k=k;
// ---------- what stands on the screen now (four times a second, only while something great goes on)
const SEL='#bubble.show,.hapW,.flsay.on,.grwB.on,#grwT.on,.hapB'; 
const words=()=>{let s=[];for(const e of document.querySelectorAll(KP.sel||SEL)){const t=e.textContent;if(t)s.push(t.trim())}return s};
const great=()=>!!(w_('HAP').on||w_('GRW').on||w_('SHT').on||w_('ACR').on||w_('MND').wk||tr(()=>w_('PLY').F.on,0)||tr(()=>w_('PLY').S.on,0));
let run=0,pt=0,seen={};
const eve=()=>tr(()=>w_('HAP').eve('small'),0);/* the last evening of the year belongs to somebody else, all of it */
// ---------- the picture
const JB=[];const take=m=>{const C=renderer.domElement,W=C.width,H=C.height;let x=0,y=0,pw=W,ph=W*1.25;if(ph>H){ph=H;pw=H/1.25}const c=typeof m.c==='function'?m.c():m.c||[.5,.5,1];pw*=c[2];ph*=c[2];x=cl(c[0]*W-pw/2,0,W-pw);y=cl(c[1]*H-ph/2,0,H-ph);
 const bw=Math.round(Math.min(1000,pw)),k=document.createElement('canvas');k.width=bw;k.height=Math.round(bw*1.25);const g=k.getContext('2d');g.drawImage(C,x,y,pw,ph,0,0,k.width,k.height);
 if(m.p){/* it is no photo but the sheet of paper itself, as it lies in his hand */const q=document.querySelector('#grwL canvas');if(!q)return;const s=q.width/innerWidth,PW=330,PH=440,z=Math.min((innerWidth-24)/PW,(innerHeight-250)/PH),y0=Math.max(64,(innerHeight-PH*z)/2-54),x0=(innerWidth-PW*z)/2;k.width=Math.round(PW*z*s);k.height=Math.round(PH*z*s);g.drawImage(q,x0*s,y0*s,PW*z*s,PH*z*s,0,0,k.width,k.height)}
 if(m.dim)tr(()=>{/* the street was dark round him (that is laid over the picture on the screen) */const p=project(mocha.position.x,mocha.position.y+.55,mocha.position.z),q=bw/(pw/W*innerWidth),X=(p.x-x/W*innerWidth)*q,Y=(p.y-y/H*innerHeight)*q,r=g.createRadialGradient(X,Y,0,X,Y,330*q);r.addColorStop(0,'rgba(255,240,205,.1)');r.addColorStop(.25,'rgba(255,236,196,.05)');r.addColorStop(.52,'rgba(24,18,46,.42)');r.addColorStop(1,'rgba(16,12,34,.74)');g.fillStyle=r;g.fillRect(0,0,k.width,k.height)});
 JB.push({m,c:k,t:Date.now(),l:m.s&&m.s()||(m.i?m.i():0)});KP.took=m.k;setTimeout(dev,900)};
{const f=fsRender;fsRender=function(){const n0=renderer.info.render.frame,r=f.apply(this,arguments),m=KP.due;if(m&&renderer.info.render.frame>n0/* (nothing was drawn just now: the next one) */){KP.due=null;const t0=ACR.T();try{take(m)}catch(e){bad(e,"take")}KP.ms=ACR.T()-t0}return r}}
// ---------- it is developed later, piece by piece. The large one stays on this phone (own drawer), a small one goes to his photos and to the account
let db=null;const DB=()=>db||(db=new Promise(r=>{try{const q=window.indexedDB.open('mocha-keep',1);q.onupgradeneeded=()=>q.result.createObjectStore('p');q.onsuccess=()=>r(q.result);q.onerror=q.onblocked=()=>r(null)}catch(e){r(null)}}));
const put=async(k,v)=>{const d=await DB();if(!d)return 0;return new Promise(r=>{try{const t=d.transaction('p','readwrite');t.objectStore('p').put(v,k);t.oncomplete=()=>r(1);t.onerror=t.onabort=()=>r(0)}catch(e){r(0)}})},big=KP.big=async k=>{const d=await DB();if(!d)return'';return new Promise(r=>{try{const q=d.transaction('p').objectStore('p').get(k);q.onsuccess=()=>r(typeof q.result==='string'?q.result:'');q.onerror=()=>r('')}catch(e){r('')}})};
const url=(c,q)=>new Promise(r=>{try{c.toBlob(b=>{if(!b){r('');return}const f=new window.FileReader();f.onload=()=>r(String(f.result));f.onerror=()=>r('');f.readAsDataURL(b)},'image/jpeg',q)}catch(e){r('')}});
/* a night picture on paper wants a little more light than on a screen: the darker it is, the more */const light=c=>tr(()=>{const s=document.createElement('canvas');s.width=16;s.height=20;const g=s.getContext('2d',{willReadFrequently:true});g.drawImage(c,0,0,16,20);const d=g.getImageData(0,0,16,20).data,L=[];for(let i=0;i<d.length;i+=4)L.push(d[i]*.3+d[i+1]*.59+d[i+2]*.11);L.sort((a,b)=>a-b);if(L[L.length-1]<14){c.no=1;return}/* (black: there was nothing on the glass) */const m=L[L.length>>1],k=cl((104-m)/104,0,.8)*.62;KP.lum=[Math.round(m),+k.toFixed(2)];if(k<.04)return;const q=c.getContext('2d');q.save();q.globalCompositeOperation='screen';q.globalAlpha=k;q.drawImage(c,0,0);q.globalCompositeOperation='soft-light';q.globalAlpha=k*.5;q.fillStyle='#ffd9a0';q.fillRect(0,0,c.width,c.height);q.restore()});
let bz=0;const dev=async()=>{if(bz)return;bz=1;try{while(JB.length){const j=JB.shift(),k=j.m.k;await ACR.pic();if(!j.m.p&&!j.m.dim)light(j.c);if(j.c.no)continue;await ACR.pic();const B=await url(j.c,.86);await ACR.pic();const s=document.createElement('canvas');s.width=Math.min(480,j.c.width);s.height=Math.round(s.width*j.c.height/j.c.width);const g=s.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(j.c,0,0,s.width,s.height);await ACR.pic();const A=await url(s,.74);if(A.length<2e3)continue;
  /* the first one of a moment stays for ever. When it happens again days later there is one more page for the last time */const v=st(),o=v.L.find(q=>q[0]===k),id=o&&!j.m.p?(j.t/1e3-o[1]<4*86400?'':k+'+'):k;if(!id)continue;await put(id,B);v.L=v.L.filter(q=>q[0]!==id);v.L.push([id,Math.round(j.t/1e3),j.l]);if(!v.n.includes(id))v.n.push(id);PHOTOS['k_'+id]=A;SV_(id);KP.last=id;KP.fresh=id;KP.sz=[B.length,A.length]}}catch(e){bad(e,'dev')}bz=0};
/* the account may still have the one from last time under this name */const SV_=id=>tr(()=>{const P=svPh();P.up.delete('k_'+id);delete P.no['k_'+id];KP.sv=1});
// ---------- writing all photos down takes a phone a moment: that is done when nobody looks at a picture that moves
/* the small copies of the older ones are only kept here as long as they are nowhere else: from the fifteenth on the large one of this phone and the one on the account's shelf are enough */const HV=new Set(),thin=()=>{const L=st().L.slice(0,-14);if(!L.length)return;const P=svPh();for(const q of L){const k='k_'+q[0];if(PHOTOS[k]&&P.up.has(k)&&HV.has(q[0])){delete PHOTOS[k];svDropped(k)}else if(PHOTOS[k]&&!HV.has(q[0]))big(q[0]).then(b=>{if(b)HV.add(q[0])})}};
const calm=()=>!great()&&!(YOU.moving>.05)&&STICK.id===null;let sv0=0;const write_=f=>{if(!KP.sv||!f&&!calm())return;KP.sv=0;tr(thin);tr(()=>savePhotos());tr(()=>save())};addEventListener('pagehide',()=>write_(1));document.addEventListener('visibilitychange',()=>{if(document.hidden)write_(1)});
/* for every other card: the best second is NOW. id of small letters, his line below it (small letters, one dry sentence), c = [across, down, how wide] of the picture */KP.now=(id,line,c)=>{if(eve()||!/^[a-z]{2,9}$/.test(id))return false;if(!M[id])M[id]={k:id,l:[line||'that was that.'],c:c||[.5,.47,1]};else if(line)M[id].l=[line];KP.due=Object.assign({},M[id],line?{s:()=>line}:0);return true};
let sT=0;const snapTick=dt=>{if(KP.sv&&(sT+=dt)>4){sT=2;write_(sv0++>30)}if(!great()){run=0;return}if(eve())return;if(!run){run=1;seen={};pt=0}
 for(const k in M){const m=M[k];if(seen[k]===2)continue;if(seen[k]>2){if(T>=m.at){seen[k]=2;KP.due=m}continue}if(m.ok&&tr(m.ok,0)){seen[k]=2;KP.due=m}else if(m.f&&tr(m.f,0)){seen[k]=3;m.at=T+m.d}}
 if((pt-=dt)>0)return;pt=.1;const L=words();for(const k in M){const m=M[k];if(m.w&&!seen[k]&&L.some(t=>m.w.test(t))){seen[k]=3;m.at=T+m.d-.05}}};
