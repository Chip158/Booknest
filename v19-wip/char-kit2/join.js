// joins the kit: k1..k7, then w1, h1, h2, then p-*.js (each p file in its own block, so its helpers cannot clash with those of another).
// A file that does not parse (or clashes with the files before it) is replaced by its last good copy (src/.good), so one broken save never stops the others.
const fs=require('fs'),vm=require('vm'),P=require('path'),D=P.join(__dirname,'src'),G=P.join(D,'.good');
const ok=(t)=>{try{new vm.Script('(()=>{'+t+'\n})');return null}catch(e){return e.message+' '+(String(e.stack).split('\n')[0].match(/:(\d+)$/)||['',''])[1]}};
exports.files=()=>{const a=fs.readdirSync(D);  /* order: kit, s1..s5, s6-<family>.js (heads and hats, shared scope), p files (tables, each in its own block; the later table with the same id wins) */ return ['k1','k2','k3','k4','k5','k6','k7','k9','w1','h1','h2','s1','s2','s3','s4','s5'].map(x=>x+'.js').filter(x=>a.includes(x)).concat(a.filter(x=>/^s6-.*\.js$/.test(x)).sort(),a.filter(x=>/^p-.*\.js$/.test(x)).sort((x,y)=>(x==='p-guy.js'?-1:y==='p-guy.js'?1:x<y?-1:1)))};
exports.join=(o={})=>{try{fs.mkdirSync(G)}catch(e){}let t='';const used={};
  const X=process.env.EXTRA,xs=X?fs.readdirSync(X).filter(f=>/^(s6-|p-).*\.js$/.test(f)):[],Q=process.env.KIT,own=f=>Q&&fs.existsSync(P.join(Q,f)),/* KIT=<folder>: join tries changed kit files (any name) before they go into src */R=f=>P.join(own(f)?Q:xs.includes(f)?X:D,f),A=[...new Set(exports.files().concat(xs))].sort((x,y)=>{const k=f=>/^p-/.test(f)?2:/^s6-/.test(f)?1:0;return k(x)-k(y)||(k(x)===2?(x==='p-guy.js'?-1:y==='p-guy.js'?1:x<y?-1:1):0)});  /* EXTRA=<folder>: its s6-*.js and p-*.js are joined as well, or in place of the file of that name (one worker looks at his own files without touching src) */
  for(const f of A){const wrap=s=>/^p-/.test(f)?'{\n'+s+'\n}\n':s+'\n';let s=fs.readFileSync(R(f),'utf8');let e=ok(t+wrap(s));
    if(e){let g=null;try{g=fs.readFileSync(P.join(G,f),'utf8')}catch(_){}console.log('!! '+f+' does not parse: '+e+(g!=null&&!ok(t+wrap(g))?' -> using its last good copy':' -> LEFT OUT'));s=g!=null&&!ok(t+wrap(g))?g:'';used[f]='old'}
    else{used[f]='ok';if(!own(f)&&!xs.includes(f))try{if(fs.readFileSync(P.join(G,f),'utf8')!==s)throw 0}catch(_){const q=P.join(G,'.'+f+process.pid);fs.writeFileSync(q,s);fs.renameSync(q,P.join(G,f))}}
    t+=(o.names?'// ---- '+f+'\n':'')+wrap(s)}
  t+='wkFin();\n';return{t,used}};
exports.k8=()=>fs.readFileSync(P.join(D,'k8.js'),'utf8');
if(require.main===module){const r=exports.join();console.log(JSON.stringify(r.used),(r.t.length/1024).toFixed(1)+' KB')}
