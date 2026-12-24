// prof.js: in-page snippet: triangles of each landmark builder by K function (outermost call)
(()=>{const out={};const names=['box','beam','lathe','cyl','sph','tube','face','wall','rail','bench','tuft','lamp3','scope','roof','card','put','slope','planter','chair','plate','disk'];
const run=(nm,f)=>{const bt=Batcher(36);let depth=0;const C={},T={};const tri=()=>{let n=0;bt.stats;return bt};
 const cnt=()=>{let n=0;return n};const orig={};
 const tot=()=>{let n=0;/* count indices */const s=bt.raw;return n};
 const bk=[];
 for(const k of names)if(K[k]){orig[k]=K[k];K[k]=function(){if(depth++){try{return orig[k].apply(K,arguments)}finally{depth--}}const a=ti();try{return orig[k].apply(K,arguments)}finally{depth--;C[k]=(C[k]||0)+ti()-a}}}
 let B=null;function ti(){let n=0;B.forEach(b=>n+=b.i.length);return n/3}
 const oraw=bt.raw;const map=new Map();bt.raw=function(key,cx,cz){const b=oraw(key,cx,cz);map.set(b,b);return b};B=map;
 K.into(bt);try{K.at(null);K.job='landmarks';f()}catch(e){C.err=e.message}finally{K.into(null);for(const k in orig)K[k]=orig[k]}
 let t=0;map.forEach(b=>t+=b.i.length/3);C.total=t;for(const k in C)C[k]=Math.round(C[k]);out[nm]=C};
const P=byId;run('hill',()=>(()=>{const g=LM.K_hill(P.hill);if(g&&g.next)while(!g.next().done);})());run('prom',()=>(()=>{const g=LM.prom();while(!g.next().done);})());run('needle',()=>(()=>{const g=LM.K_needle(P.needle);while(!g.next().done);})());run('lighthouse',()=>(()=>{const g=LM.K_lighthouse(P.lighthouse);while(!g.next().done);})());run('dock',()=>(()=>{const g=LM.K_ferry(P.ferry||P.dock);while(!g.next().done);})());run('conservatory',()=>(()=>{const g=LM.K_conservatory(P.conservatory);while(!g.next().done);})());run('troll',()=>(()=>{const g=LM.K_troll(P.troll);while(!g.next().done);})());
return JSON.stringify(out)})()
