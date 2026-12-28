// the second file: parts of the game that nobody needs in the first minute. ACR.F[name]={u: file, W: the words of the game it uses}. Fetched quietly a minute after the start, or at once when it is wanted. It is a plain script of the same page: no eval, and the browser keeps it for the next time
const ACR=window.ACR={F:{},on:0,at:'',err:'',
 // only bring it here: the script puts one function on the table, nothing of it runs yet
 get(n){const L=ACR.F[n];if(!L)return Promise.reject(new Error('no part '+n));if(L.f)return Promise.resolve(L);return L.p||(L.p=new Promise((ok,no)=>{let k=0;const D=document,bad=()=>{if(++k<3)setTimeout(go,[0,1200,4000][k]);else{L.p=null;L.bad=Date.now();no(new Error('net'))}},
  go=()=>{const s=D.createElement('script'),t=D.getElementById('far-'+n);let d=0;const end=g=>{if(d)return;d=1;clearTimeout(w);s.remove();const f=window.__far&&window.__far[n];if(g&&f){L.f=f;delete window.__far[n];ok(L)}else bad()},w=setTimeout(()=>end(0),40000);
   if(t){/* the one-file edition carries it inside */s.textContent=t.textContent;D.head.appendChild(s);end(1);return}s.async=true;s.onload=()=>end(1);s.onerror=()=>end(0);s.src=L.u+(k?'?again='+k:'');D.head.appendChild(s)};go()}))},
 // and start it: once
 load(n){return ACR.get(n).then(L=>{if(!L.m)try{L.m=L.f(L.W)||{}}catch(e){ACR.err=n+': '+e.message;console.error('far '+n,e);throw e}return L.m})},
 ready:n=>!!(ACR.F[n]&&ACR.F[n].m)};
// quietly, one after the other, when the town has been running for a minute and nobody needs the line
{let i=0;const next=()=>{const L=Object.keys(ACR.F);if(document.hidden||navigator.connection&&navigator.connection.saveData||SET.saver){setTimeout(next,6e4);return}if(i<L.length)ACR.get(L[i++]).then(next,next)};setTimeout(next,ACR.wait||6e4)}
