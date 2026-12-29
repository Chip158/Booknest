// ==== V24 KEEP 1 ==== what was, stays. In the page only: which pictures the game has kept by itself (S.x24.kp), their place among his photos, and the fetching. The right second, the album and the next morning live in the second file
(()=>{const obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v),ok=q=>Array.isArray(q)&&/^[a-z]{2,9}\+?$/.test(q[0])&&q[1]>1.6e9,X=window.X24;
/* L = [[moment, second it was taken, its line: a number of the list or his own words], ...] · n = the ones he has not looked at · m = [day, moment] the last one Mocha has looked over to */
const fix=v=>{if(!obj(v))return undefined;const o=Object.assign({},v);o.L=(Array.isArray(v.L)?v.L:[]).filter(ok).map(q=>q.slice(0,3)).slice(-26);o.n=(Array.isArray(v.n)?v.n:[]).filter(k=>o.L.some(q=>q[0]===k));return o};
if(X)X.kp={fix,join:(a,b)=>{const M=new Map();for(const q of [...b.L,...a.L]){const p=M.get(q[0]);if(!p||q[1]>p[1])M.set(q[0],q)}const o=Object.assign({},b,a);o.L=[...M.values()].sort((p,q)=>p[1]-q[1]).slice(-26);/* seen on one of the two phones is seen */o.n=a.n.filter(k=>b.n.includes(k)||!b.L.some(q=>q[0]===k)).concat(b.n.filter(k=>!a.L.some(q=>q[0]===k)));return o}};
const list=()=>{const v=S&&S.x24&&S.x24.kp;return v&&Array.isArray(v.L)?v.L:[]};window.KEEP={L:list,pid:k=>'k_'+k,on:0};
/* they live where all photos live and go to the same shelf of the account. When room is short they go BEFORE any picture he took himself (the front of the album is what goes first) */
{const f=photoKeep;photoKeep=function(){const r=f.apply(this,arguments),k=list().map(q=>'k_'+q[0]);if(k.length){r.album=k.concat(r.album);r.all=[...new Set([...r.all,...k])]}return r}}
if(ACR.first)ACR.first.splice(2,0,'keep');const get=()=>{if(BOOT.el||!ACR.F.keep){setTimeout(get,1200);return}ACR.plan('keep').then(m=>m.start(),()=>{setTimeout(get,45e3)})};setTimeout(get,3500)})();
// ==== V24 KEEP 1 END ====
