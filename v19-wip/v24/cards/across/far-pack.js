// node far-pack.js TOWN.html NAME OUTDIR file.js ... : makes a second file of the game. The source is written as if it stood in the game itself: every word of the game may be read, called and set.
// Here each word that belongs to the game is found (acorn, with scopes) and becomes _$.word; the game gets a small table with a getter (and a setter where the file sets it) for exactly these words. No eval, no `with`.
// Prints one JSON line: {u: file name, n: bytes, get: the table as text}. A word that neither the game nor the browser knows stops the build.
const fs=require('fs'),path=require('path'),acorn=require('/tmp/claude-0/s/506499491324/scratchpad/v22/audit/speed/tools/node_modules/acorn'),zlib=require('zlib');
const [town,name,out,...files]=process.argv.slice(2),h=fs.readFileSync(town,'utf8');
if(files.some(f=>/_\$/.test(fs.readFileSync(f,'utf8'))))throw 'the name _$ belongs to the packer';const src=files.map(f=>fs.readFileSync(f,'utf8').trim()).join('\n'),body='(function(_$){'+src+'\n})';
const vars=(p,o)=>{if(!p)return;if(p.type==='Identifier')o.push(p.name);else if(p.type==='ObjectPattern')p.properties.forEach(q=>vars(q.value||q.argument,o));else if(p.type==='ArrayPattern')p.elements.forEach(q=>vars(q,o));else if(p.type==='AssignmentPattern')vars(p.left,o);else if(p.type==='RestElement')vars(p.argument,o)};
// ---- the words of the game: what is declared at the top of its main function
const top=new Set();{const a=h.lastIndexOf('<script>\n'),b=h.indexOf('</script>',a);let S=h.slice(a+8,b);if(S.indexOf('(async()=>{')<0&&S.indexOf('(async ()=>{')<0){/* town.html before the frame is put round it: several scripts, one scope */S=[...h.matchAll(/<script>\n?([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(s=>!/^window\.THREE\|\|/.test(s)).join('\n;\n');S='(async()=>{'+S+'\n})'}
 const T=acorn.parse(S,{ecmaVersion:'latest',sourceType:'script'});let F=null;const find=n=>{if(!n||typeof n!=='object'||F)return;if(Array.isArray(n)){for(const q of n)find(q);return}if(/Function/.test(n.type||'')&&n.async&&n.body.type==='BlockStatement'&&n.body.body.length>500){F=n;return}for(const k in n)if(k!=='type'&&n[k]&&typeof n[k]==='object')find(n[k])};find(T.body);if(!F)throw 'main function not found';
 const decl=n=>{for(const s of n){if(s.type==='VariableDeclaration')s.declarations.forEach(d=>{const o=[];vars(d.id,o);o.forEach(x=>top.add(x))});else if((s.type==='FunctionDeclaration'||s.type==='ClassDeclaration')&&s.id)top.add(s.id.name)}};decl(F.body.body);
 const vr=n=>{if(!n||typeof n!=='object')return;if(Array.isArray(n)){n.forEach(vr);return}if(/Function/.test(n.type||''))return;if(n.type==='VariableDeclaration'&&n.kind==='var')n.declarations.forEach(d=>{const o=[];vars(d.id,o);o.forEach(x=>top.add(x))});for(const k in n)if(n[k]&&typeof n[k]==='object')vr(n[k])};F.body.body.forEach(vr)}
// ---- the free words of the file
const A=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'}),free=[];// [start,end,name,how]  how: r read, s shorthand property, c called, w set
const hoist=(n,S)=>{if(!n||typeof n!=='object')return;if(Array.isArray(n)){n.forEach(q=>hoist(q,S));return}if(/Function/.test(n.type||''))return;if(n.type==='VariableDeclaration'&&n.kind==='var')n.declarations.forEach(d=>{const o=[];vars(d.id,o);o.forEach(x=>S.add(x))});for(const k in n)if(n[k]&&typeof n[k]==='object')hoist(n[k],S)};
const lex=(L,S)=>{for(const s of L){if(s.type==='VariableDeclaration')s.declarations.forEach(d=>{const o=[];vars(d.id,o);o.forEach(x=>S.add(x))});else if((s.type==='FunctionDeclaration'||s.type==='ClassDeclaration')&&s.id)S.add(s.id.name)}};
const known=(S,x)=>S.some(q=>q.has(x));
const walk=(n,S,how)=>{if(!n||typeof n!=='object')return;if(Array.isArray(n)){n.forEach(q=>walk(q,S));return}const t=n.type;if(!t)return;
 if(t==='Identifier'){if(!known(S,n.name))free.push([n.start,n.end,n.name,how||'r']);return}
 if(/Function/.test(t)){const s=new Set(['arguments']);if(t==='FunctionExpression'&&n.id)s.add(n.id.name);const o=[];n.params.forEach(p=>vars(p,o));o.forEach(x=>s.add(x));const Q=[s,...S];n.params.forEach(p=>pat(p,Q));if(n.body.type==='BlockStatement'){hoist(n.body.body,s);lex(n.body.body,s);n.body.body.forEach(q=>walk(q,Q))}else walk(n.body,Q);return}
 if(t==='BlockStatement'||t==='StaticBlock'){const s=new Set();lex(n.body,s);n.body.forEach(q=>walk(q,[s,...S]));return}
 if(t==='SwitchStatement'){walk(n.discriminant,S);const s=new Set();n.cases.forEach(c=>lex(c.consequent,s));n.cases.forEach(c=>{walk(c.test,[s,...S]);walk(c.consequent,[s,...S])});return}
 if(/^For/.test(t)){const s=new Set(),i=n.init||n.left;if(i&&i.type==='VariableDeclaration')lex([i],s);const Q=[s,...S];for(const k of ['init','left','test','update','right','body'])if(n[k]){if(k==='left'&&n[k].type!=='VariableDeclaration')pat(n[k],Q,'w');else walk(n[k],Q)}return}
 if(t==='CatchClause'){const s=new Set(),o=[];vars(n.param,o);o.forEach(x=>s.add(x));walk(n.body,[s,...S]);return}
 if(t==='VariableDeclaration'){n.declarations.forEach(d=>{pat(d.id,S);walk(d.init,S)});return}
 if(t==='MemberExpression'){walk(n.object,S);if(n.computed)walk(n.property,S);return}
 if(t==='Property'){if(n.computed)walk(n.key,S);if(n.shorthand&&n.value.type==='Identifier'){if(!known(S,n.value.name))free.push([n.start,n.end,n.value.name,'s'])}else walk(n.value,S);return}
 if(t==='PropertyDefinition'||t==='MethodDefinition'){if(n.computed)walk(n.key,S);walk(n.value,S);return}
 if(t==='LabeledStatement'){walk(n.body,S);return}if(t==='BreakStatement'||t==='ContinueStatement')return;
 if(t==='AssignmentExpression'){pat(n.left,S,'w');walk(n.right,S);return}
 if(t==='UpdateExpression'){pat(n.argument,S,'w');return}
 if(t==='CallExpression'){walk(n.callee,S,n.callee.type==='Identifier'?'c':undefined);n.arguments.forEach(q=>walk(q,S));return}
 if(t==='UnaryExpression'&&n.operator==='typeof'&&n.argument.type==='Identifier'){if(!known(S,n.argument.name)&&top.has(n.argument.name))free.push([n.argument.start,n.argument.end,n.argument.name,'r']);return}
 for(const k in n)if(k!=='type'&&n[k]&&typeof n[k]==='object')walk(n[k],S)};
// a pattern: its names are declared elsewhere, only defaults and computed keys are read; with how='w' it sets
const pat=(p,S,how)=>{if(!p)return;const t=p.type;if(t==='Identifier'){if(how&&!known(S,p.name))free.push([p.start,p.end,p.name,how])}else if(t==='MemberExpression')walk(p,S);else if(t==='ObjectPattern')p.properties.forEach(q=>{if(q.type==='RestElement')pat(q.argument,S,how);else{if(q.computed)walk(q.key,S);if(how&&q.shorthand&&q.value.type==='Identifier'&&!known(S,q.value.name))throw 'shorthand pattern sets '+q.value.name;pat(q.value,S,how)}});else if(t==='ArrayPattern')p.elements.forEach(q=>pat(q,S,how));else if(t==='AssignmentPattern'){pat(p.left,S,how);walk(p.right,S)}else if(t==='RestElement')pat(p.argument,S,how);else walk(p,S)};
walk(A.body,[]);
const glob=new Set('THREE window document navigator performance Math JSON Date Object Array String Number Boolean Map Set WeakMap Promise Error Symbol RegExp Infinity NaN undefined isFinite isNaN parseInt parseFloat setTimeout clearTimeout setInterval clearInterval requestAnimationFrame cancelAnimationFrame console innerWidth innerHeight location addEventListener removeEventListener matchMedia getComputedStyle localStorage sessionStorage Float32Array Int8Array Int16Array Uint8Array Uint16Array Uint32Array Int32Array Uint8ClampedArray structuredClone queueMicrotask Image Path2D Event CustomEvent'.split(' '));
const used=new Map(),bad=new Set();free.sort((a,b)=>a[0]-b[0]);let o='',e=0;
for(const [a,b,x,how] of free){if(top.has(x)){used.set(x,(used.get(x)||0)|(how==='w'?2:1));o+=body.slice(e,a)+(how==='s'?x+':_$.'+x:how==='c'?'(0,_$.'+x+')':'_$.'+x);e=b}else if(!glob.has(x))bad.add(x)}
o+=body.slice(e);if(bad.size){console.error('far '+name+': nobody knows these words: '+[...bad].join(' '));process.exit(1)}
// ---- without comments and spare spaces (the row of tokens stays the same)
const toks=s=>{const L=[];acorn.parse(s,{ecmaVersion:'latest',sourceType:'script',onToken:t=>L.push(t.start,t.end)});return L},idc=/[\w$\u0080-\uffff]/;
{const T=toks(o),R=[];let end=0;for(let i=0;i<T.length;i+=2){const gap=o.slice(end,T[i]),t=o.slice(T[i],T[i+1]);if(gap&&end){if(gap.includes('\n'))R.push('\n');else{const p=o[end-1],q=t[0];if(idc.test(p)&&idc.test(q)||(p==='+'&&q==='+')||(p==='-'&&q==='-')||p==='/'||q==='/'||(p==='<'&&q==='!')||(p==='-'&&q==='>')||/\d/.test(p)&&q==='.')R.push(' ')}}R.push(t);end=T[i+1]}const z=R.join(''),U=toks(z);if(U.length!==T.length)throw 'token count';for(let i=0;i<T.length;i+=2)if(o.slice(T[i],T[i+1])!==z.slice(U[i],U[i+1]))throw 'token '+i;o=z}
const get='{'+[...used].map(([x,k])=>(k&1||1?`get ${x}(){return ${x}}`:'')+(k&2?`,set ${x}(v){${x}=v}`:'')).join(',')+'}';
const v=require('crypto').createHash('sha256').update(o).update(get).digest('hex').slice(0,10),fn='far-'+name+'-'+v+'.js',code='(window.__far=window.__far||{}).'+name+'='+o+';\n';
for(const d of ['test','site']){fs.mkdirSync(path.join(out,d),{recursive:true});for(const f of fs.readdirSync(path.join(out,d)))if(f.startsWith('far-'+name+'-'))fs.unlinkSync(path.join(out,d,f));fs.writeFileSync(path.join(out,d,fn),code)}
{const d=path.join(out,'pack');if(fs.existsSync(d))for(const f of fs.readdirSync(d))if(f.startsWith('far-'+name+'-'))fs.unlinkSync(path.join(d,f))}
const br=zlib.brotliCompressSync(code,{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:9}}).length,gz=zlib.gzipSync(code,{level:9}).length;
console.log(JSON.stringify({u:fn,raw:code.length,gz,br,words:used.size,get}));
