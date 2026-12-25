(()=>{
F6.on&&f6Close();F6.pend=0;p21AskCard=()=>{};try{KR.end&&KR.on&&KR.end()}catch(e){}
window.L=[];const H=()=>{const d=new Date();return (d.getMonth()+1)+'-'+d.getDate()+' '+d.toTimeString().slice(0,8)};
const plc=()=>{try{const p=placeOf(YOU.x,YOU.z);return IN.on?IN.pid:(p&&p.id)||''}catch(e){return''}};
const log=(who,t,x)=>{if(t==null)return;L.push([H(),who,String(t),isQuiet?'q':'',G.mode[0]+(G.act?':'+(G.act.p||'')+':'+(G.act.doing||'').slice(0,40):''),x||''])};
{const f=say;say=function(t,d,k){bubbleT=bubbleT>0?bubbleT+1e-7:bubbleT;const b0=bubbleT,r=f.apply(this,arguments);const b=bubble.textContent;log(k?'mocha~':'mocha',bubbleT!==b0?b:t,bubbleT!==b0?'':'DROP');return r}}
{const f=wSay;wSay=function(t){if(!t)return f.apply(this,arguments);wBubT=wBubT>0?wBubT+1e-7:wBubT;const b0=wBubT,r=f.apply(this,arguments);log('wendell',wBubT!==b0?bubble2.textContent:t,wBubT!==b0?'d'+Math.round(Math.hypot(W.x-YOU.x,W.z-YOU.z)):'DROP');return r}}
{const f=kSay;kSay=function(k,t){const r=f.apply(this,arguments);if(r!==false&&t){let nm='?';try{nm=k.id||k.name||'npc'}catch(e){}let vis=1;try{const v=k.obj.getWorldPosition(new THREE.Vector3());vis=Math.round(Math.hypot(v.x-YOU.x,v.z-YOU.z))}catch(e){}log('k:'+nm,t,'d'+vis)}return r}}
{const f=ntcPush;ntcPush=function(t){log('toast',t);return f.apply(this,arguments)}}
{const f=addEntry;addEntry=function(tag,x,pl,t){const n=S.diary.length,r=f.apply(this,arguments);const e=S.diary[0];log('diary:'+tag,e&&Math.abs(+e.t-(t||Date.now()))<5e3&&e.tag===tag?e.text:x,(t?new Date(t).toString().slice(4,21):'')+' @'+(pl||''));return r}}
{const f=txAdd;txAdd=function(w,x,t){log('text:'+w,typeof x==='string'?x:JSON.stringify(x));return f.apply(this,arguments)}}
{const f=ncShow;ncShow=function(t,s){const r=f.apply(this,arguments);if(r)log('card',t+' / '+(s||''));return r}}
{const f=p21Card;p21Card=function(a,b){log('p21card',a+' / '+b);return f.apply(this,arguments)}}
{const f=startAct;startAct=function(a,why){log('ACT',a?[a.p,a.s||'',a.fx||'',a.doing||'',a.hx||''].join('|'):'null',why||'');return f.apply(this,arguments)}}
if(typeof f6Open==='function'){const f=f6Open;f6Open=function(){const r=f.apply(this,arguments);try{log('today',(document.querySelector('#f6')||{}).innerText||'')}catch(e){}return r}}
window.mailSeen=new Set((S.mail||[]).map(m=>m.t+'|'+m.from));window.chkMail=()=>{for(const m of S.mail||[]){const k=m.t+'|'+m.from;if(!mailSeen.has(k)){mailSeen.add(k);log('mail:'+m.from,m.text||m.s||JSON.stringify(m).slice(0,300))}}};
cancelAnimationFrame(GOV.rq);window.raf0=window.requestAnimationFrame.bind(window);window.__rq=[];window.requestAnimationFrame=f=>{if(!/GOV\.rq/.test(String(f).slice(0,120)))window.__rq.push(f);return 1};
{const ct0=window.clearTimeout.bind(window),M=new Map();let n=1e6;window.setTimeout=(f,ms,...a)=>{const id=++n;M.set(id,{f,a,at:performance.now()+(+ms||0)});return id};window.clearTimeout=id=>{if(!M.delete(id))ct0(id)};window.__due=()=>{const t=performance.now();for(const [id,q] of [...M])if(q.at<=t){M.delete(id);try{typeof q.f==='function'?q.f(...q.a):0}catch(e){console.error('timer '+e.message)}}}}
{const IV=new Map();let n=5e6;const si0=window.setInterval.bind(window),ci0=window.clearInterval.bind(window);window.setInterval=(f,ms,...a)=>{const id=++n;IV.set(id,{f,a,ms:Math.max(20,+ms||0),at:performance.now()+(+ms||0)});return id};window.clearInterval=id=>{if(!IV.delete(id))ci0(id)};window.__ivs=()=>{const t=performance.now();for(const [id,q] of [...IV])if(q.at<=t){q.at=t+q.ms;try{q.f(...q.a)}catch(e){console.error('iv '+e.message)}}}}
for(const r of LIFE.T){if(r.h){clearInterval(r.h);r.h=setInterval(r.fn,r.ms)}}
window.__flush=()=>{const q=window.__rq.splice(0),t=performance.now();for(const f of q)try{f(t)}catch(e){console.error('raf '+e.message)}window.__due();window.__ivs()};
window.COST={};{const r0=GOV.run.bind(GOV),SK=new Set(('adapt lens leaves flies water sea clouds rain bend style beacons ferry_ sails ducks film render lf3 tier b12 '+(window.__skip||'')).split(' '));GOV.run=function(n){if(SK.has(n))return;const t=window.__pn();const r=r0.apply(GOV,arguments);COST[n]=(COST[n]||0)+window.__pn()-t;return r}}
UIQ.render=()=>false;renderer.render=function(){};window.__mx=1;try{setTimeout(()=>window.__PX.rush(),1500)}catch(e){}
let part=0,pt=0;const SP=[[-30,34],[-34,-2],[10,3.6],[-20,3.4],[-54,2],[66,2],[14,54]];
window.setPart=q=>{part=q;pt=0};
window.tele=(x,z)=>{YOU.x=x;YOU.z=z;try{__mocha.you(x,z)}catch(e){}camS.tx=x;camS.tz=z};
window.beside=()=>{if(G.mode==='trip'||G.ride)return;if(IN.on){if(IN.ph==='idle'&&!IN.see('mocha'))try{inLeave();tele(-34,-2)}catch(e){L.push(['0-0 0:0:0','ERR',e.message,'','',''])}return}{const p=hhIn(G.x,G.z);if(p&&p!=='cabin'&&byId[p]&&(p==='home'||isOpen(byId[p]))){try{const d=inDoorOf(p);tele(d.wx+d.nx*1.6,d.wz+d.nz*1.6);inStart(p,'you',d,'in')}catch(e){}return}}const d=Math.hypot(YOU.x-G.x,YOU.z-G.z);if(d<7)return;for(let r=2.4;r<6;r+=.6)for(let i=0;i<12;i++){const x=G.x+Math.sin(i*.52)*r,z=G.z+Math.cos(i*.52)*r;if(youFree(x,z)){tele(x,z);return}}};
window.sim=(sec,st)=>{const n=Math.max(1,Math.round(sec/st));for(let i=0;i<n;i++){window.__add+=st*1000;const now=performance.now();last=now-st*1000;lastInput=Date.now();try{EYE.rest.idle=0}catch(e){}
  pt+=st;if(F6.on)try{log('today',(document.querySelector('#f6card')||{textContent:''}).textContent);f6Close()}catch(e){}
  if((i%40)===0){if(part===0){if(camS.mode!=='follow'&&!IN.on)setCamMode('follow')}else{if(camS.mode!=='walk')setCamMode('walk');if(part===1)beside();else if(pt%60<st*41){if(IN.on&&IN.ph==='idle'){try{inLeave()}catch(e){}}if(Math.random()<.5){const q=SP[Math.floor(Math.random()*SP.length)];tele(q[0],q[1])}else{const o=['cafe','market','records','bookstore','library','grocery','bakery','thrift','station','petstore','threads','lantern','arcade','phones','bikes','studio'].filter(id=>byId[id]&&isOpen(byId[id])),id=o.length?o[Math.floor(Math.random()*o.length)]:null;if(id)try{const d=inDoorOf(id);tele(d.wx+d.nx*1.6,d.wz+d.nz*1.6);inStart(id,'you',d,'in')}catch(e){}}}}chkMail()}
  frame(now);window.__flush()}return H()+' '+G.mode+' '+(G.act&&G.act.doing)+' '+Object.values(S.needs).map(v=>Math.round(v)).join('/')};
const D0=(()=>{const d=new Date();d.setHours(0,0,0,0);return d})();
window.jump=(d,hr)=>{const t=new Date(D0);t.setDate(t.getDate()+d);t.setHours(Math.floor(hr),Math.round(hr%1*60),0,0);const df=+t-Date.now();if(df<6e4)return 'stay';log('JUMP',Math.round(df/6e4)+' min');LIFE.pause('hidden');window.__add+=df;last=performance.now();LIFE.resume('visible');window.__flush();return H()+' '+WEATHER.kind+' '+S.diary.length};
return 'ok '+G.mode+' '+JSON.stringify(S.traits)})()
