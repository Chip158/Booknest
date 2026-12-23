// in-page contrast audit over computed styles: every element with its own visible text inside the given roots.
// background = first opaque-ish background up the tree (alpha blended over the next one), gradients read by their first colour stop; text colour blended by opacity.
module.exports=function audit(sel){const P=s=>{const m=String(s).match(/rgba?\(([^)]+)\)/);if(!m)return null;const a=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return[a[0],a[1],a[2],a.length>3?a[3]:1]};
 const L=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
 const blend=(t,b)=>[t[0]*t[3]+b[0]*(1-t[3]),t[1]*t[3]+b[1]*(1-t[3]),t[2]*t[3]+b[2]*(1-t[3]),1];
 const bgOf=el=>{const st=[];for(let e=el;e&&e.nodeType===1;e=e.parentElement){const cs=getComputedStyle(e);let c=P(cs.backgroundColor);if((!c||c[3]===0)&&cs.backgroundImage&&cs.backgroundImage!=='none'){const g=P(cs.backgroundImage);if(g)c=g}if(c&&c[3]>0){st.push(c);if(c[3]>=.99)break}}
   let b=[255,255,255,1];if(st.length&&st[st.length-1][3]<.99)b=[120,110,100,1];for(let i=st.length-1;i>=0;i--)b=blend(st[i],b);return b};
 const out=[];let n=0;const roots=[...document.querySelectorAll(sel)];
 for(const r of roots)for(const el of [r,...r.querySelectorAll('*')]){if(!el.childNodes)continue;let own='';for(const x of el.childNodes)if(x.nodeType===3)own+=x.nodeValue;own=own.trim();
   const ph=(el.nodeName==='INPUT'&&!el.value&&el.placeholder)?el.placeholder:'';if(!own&&!ph)continue;if(el.closest('[disabled],.fmHid,[aria-hidden="true"]'))continue;
   const rc=el.getBoundingClientRect();if(rc.width<1||rc.height<1)continue;const cs=getComputedStyle(el);if(cs.visibility==='hidden'||cs.display==='none')continue;
   let op=1;for(let e=el;e&&e.nodeType===1;e=e.parentElement){const o=+getComputedStyle(e).opacity;if(o<1)op*=o}if(op<.05)continue;
   if(/^[\p{Extended_Pictographic}\s️‍·•|✓✕×‹›…]+$/u.test(own||ph))continue;// emoji and pure symbols carry no reading text
   const bg=bgOf(el);let c=P(ph?getComputedStyle(el,'::placeholder').color:cs.color);if(!c)continue;c=[c[0],c[1],c[2],c[3]*op];const fc=blend(c,bg);
   const a=L(fc),b=L(bg),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);n++;
   if(ratio<4.5)out.push({t:(own||ph).slice(0,40),r:+ratio.toFixed(2),c:cs.color,bg:'rgb('+bg.slice(0,3).map(Math.round).join(',')+')',cls:(el.id?'#'+el.id:'')+'.'+String(el.className||'').slice(0,30),fs:cs.fontSize,path:(el.parentElement&&(el.parentElement.id||el.parentElement.className)||'').toString().slice(0,30)})}
 return{n,fail:out}}
