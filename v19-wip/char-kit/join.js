// joins the kit: k1..k7, then w1, h1, h2, then p-*.js (each p file in its own block, so its helpers cannot clash with those of another).
// A file that does not parse (or clashes with the files before it) is replaced by its last good copy (src/.good), so one broken save never stops the others.
const fs=require('fs'),vm=require('vm'),P=require('path'),D=P.join(__dirname,'src'),G=P.join(D,'.good');
const ok=(t)=>{try{new vm.Script('(()=>{'+t+'\n})');return null}catch(e){return e.message+' '+(String(e.stack).split('\n')[0].match(/:(\d+)$/)||['',''])[1]}};
exports.files=()=>{const a=fs.readdirSync(D);return ['k1','k2','k3','k4','k5','k6','k7','k9','w1','h1','h2'].map(x=>x+'.js').filter(x=>a.includes(x)).concat(a.filter(x=>/^p-.*\.js$/.test(x)).sort((x,y)=>(x==='p-guy.js'?-1:y==='p-guy.js'?1:x<y?-1:1)))};
exports.join=(o={})=>{try{fs.mkdirSync(G)}catch(e){}let t='';const used={};
  for(const f of exports.files()){const wrap=s=>/^p-/.test(f)?'{\n'+s+'\n}\n':s+'\n';let s=fs.readFileSync(P.join(D,f),'utf8');let e=ok(t+wrap(s));
    if(e){let g=null;try{g=fs.readFileSync(P.join(G,f),'utf8')}catch(_){}console.log('!! '+f+' does not parse: '+e+(g!=null&&!ok(t+wrap(g))?' -> using its last good copy':' -> LEFT OUT'));s=g!=null&&!ok(t+wrap(g))?g:'';used[f]='old'}
    else{used[f]='ok';try{if(fs.readFileSync(P.join(G,f),'utf8')!==s)throw 0}catch(_){const q=P.join(G,'.'+f+process.pid);fs.writeFileSync(q,s);fs.renameSync(q,P.join(G,f))}}
    t+=(o.names?'// ---- '+f+'\n':'')+wrap(s)}
  t+='wkFin();\n';return{t,used}};
exports.k8=()=>fs.readFileSync(P.join(D,'k8.js'),'utf8');
if(require.main===module){const r=exports.join();console.log(JSON.stringify(r.used),(r.t.length/1024).toFixed(1)+' KB')}
