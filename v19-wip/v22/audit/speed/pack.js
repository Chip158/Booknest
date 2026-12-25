// node pack.js IN_DIR OUT_DIR [ext] : the game script without comments and spare spaces. Every line keeps its number (fault notes stay readable). Proof: the row of tokens (text by text) and every line
// break between two tokens are the same before and after, so the browser reads the same program. ext = the script goes into its own file town.js (read and translated beside the page, not in its way)
const fs=require('fs'),path=require('path'),acorn=require(path.join(__dirname,'tools/node_modules/acorn')),zlib=require('zlib');
const [inD,outD,...f]=process.argv.slice(2),h=fs.readFileSync(inD+'/index.html','utf8');const a=h.lastIndexOf('<script>\n'),b=h.indexOf('</script>',a);if(a<0||b<0||h.slice(a,a+40).indexOf('(async()=>{')<0)throw 'main script not found';
const src=h.slice(a+8,b),toks=s=>{const L=[];acorn.parse(s,{ecmaVersion:'latest',sourceType:'script',onToken:t=>L.push(t.start,t.end)});return L};
const A=toks(src),out=[];let end=0,cm=0;const idc=/[\w$\u0080-\uffff]/;
for(let i=0;i<A.length;i+=2){const gap=src.slice(end,A[i]),t=src.slice(A[i],A[i+1]);if(gap){let n=0;for(const c of gap)if(c==='\n')n++;if(n)out.push('\n'.repeat(n));else{const p=src[end-1],q=t[0];if(end&&(idc.test(p)&&idc.test(q)||(p==='+'&&q==='+')||(p==='-'&&q==='-')||p==='/'||q==='/'||(p==='<'&&q==='!')||(p==='-'&&q==='>')||/\d/.test(p)&&q==='.'))out.push(' ')}}out.push(t);end=A[i+1]}
const o=out.join('');
const B=toks(o);if(A.length!==B.length)throw 'token count';const nl=(s,x,y)=>s.slice(x,y).split('\n').length;let pa=0,pb=0;for(let i=0;i<A.length;i+=2){if(src.slice(A[i],A[i+1])!==o.slice(B[i],B[i+1]))throw 'token '+i;if(nl(src,pa,A[i])!==nl(o,pb,B[i]))throw 'line break '+i;pa=A[i+1];pb=B[i+1]}
console.log('proven: same',A.length/2,'tokens, same line breaks');
fs.mkdirSync(outD,{recursive:true});for(const q of fs.readdirSync(inD))if(q!=='index.html')fs.copyFileSync(inD+'/'+q,outD+'/'+q);
let html;if(f.includes('ext')){fs.writeFileSync(outD+'/town.js',o);html=h.slice(0,a)+'<script src="town.js"></script>'+h.slice(b+9)}else html=h.slice(0,a+8)+o+h.slice(b);fs.writeFileSync(outD+'/index.html',html);
const z=s=>[Buffer.byteLength(s),zlib.gzipSync(s,{level:9}).length,zlib.brotliCompressSync(s,{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:9}}).length].map(x=>(x/1e6).toFixed(2)).join(' / ');console.log('MB raw / gzip / brotli: before',z(h),' after',z(html+(f.includes('ext')?o:'')));
