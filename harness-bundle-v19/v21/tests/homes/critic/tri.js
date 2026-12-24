// in-page: rerun our builders into a scratch batcher and attribute triangles to the source position of each top-level K call
(()=>{const TB=Batcher(1e9),keys=['vc','wal','gd','gdl','glas','sgn','win','sign','leaf','board'],cells=['0,0','-1,0','0,-1','-1,-1'];
const tot=()=>{let n=0;for(const k of keys)for(const c of cells){const [a,b]=c.split(',').map(Number);const bk=TB.raw(k,a*1e9+1,b*1e9+1);n+=bk.i.length/3}return n};
const skip=new Set(['job','M','R','rr','pk','col','mix','dim','jit','at','push','pop','sub','put','part','into','sink','seed','world','lit','text','card','goods','jitter']);
const O={},orig={};let dep=0;const res={};
for(const k of Object.keys(K)){const d=Object.getOwnPropertyDescriptor(K,k);if(!d||d.get||typeof K[k]!=='function'||skip.has(k))continue;orig[k]=K[k];K[k]=function(){if(dep++){try{return orig[k].apply(this,arguments)}finally{dep--}}const a=tot();try{return orig[k].apply(this,arguments)}finally{dep--;const n=tot()-a;if(n){const st=(new Error().stack||'').split('\n').slice(2).map(s=>(s.match(/:(\d+):(\d+)\)?$/)||[]).slice(1).join(':')).filter(Boolean);const key=O.cur+' '+k+' @'+st.slice(0,2).join(' ');res[key]=(res[key]||0)+n}}}}
const op=K.part;K.part=function(f){K.into(TB);try{f()}finally{K.into(TB)}const g=new THREE.Group();return g};
const p=byId.home,run=(n,f)=>{O.cur=n;const a=tot();try{f()}catch(e){res[n+' ERR '+e.message]=1}res['TOTAL '+n]=tot()-a};
K.into(TB);
run('shell',()=>hmShell(p,new THREE.Group(),[]));run('yardIn',()=>hmYardIn(p));run('hat',()=>hmHat(0,0));run('back',()=>hmBack(p));
run('pink',()=>hmBungalow({x:18,z:72,ry:Math.PI},'pink'));run('blue',()=>hmBungalow({x:80,z:44,ry:0},'blue'));
run('willa',()=>hmWilla(byId.willa||PLACES.find(q=>q.id==='willa'),new THREE.Group()));run('wendell',()=>hmWendell(byId.neighbor,new THREE.Group()));
K.into(null);K.part=op;for(const k in orig)K[k]=orig[k];
return JSON.stringify(Object.entries(res).sort((a,b)=>b[1]-a[1]))})()
