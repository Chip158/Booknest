// node pack.js IN_DIR OUT_DIR [ext] : the game script without comments and spare spaces. Every line keeps its number (fault notes stay readable). Proof: the row of tokens (text by text) and every line
// break between two tokens are the same before and after, so the browser reads the same program. ext = the script goes into its own file town-<version>.js (read and translated beside the page, not in its way)
const fs=require('fs'),path=require('path'),acorn=require('/tmp/claude-0/s/506499491324/scratchpad/v22/audit/speed/tools/node_modules/acorn'),zlib=require('zlib');
const [inD,outD,...f]=process.argv.slice(2),h=fs.readFileSync(inD+'/index.html','utf8');const a=h.lastIndexOf('<script>\n'),b=h.indexOf('</script>',a);if(a<0||b<0||h.slice(a,a+40).indexOf('(async()=>{')<0)throw 'main script not found';
const src=h.slice(a+8,b),toks=s=>{const L=[];acorn.parse(s,{ecmaVersion:'latest',sourceType:'script',onToken:t=>L.push(t.start,t.end)});return L};
const A=toks(src),out=[];let end=0,cm=0;const idc=/[\w$\u0080-\uffff]/;
for(let i=0;i<A.length;i+=2){const gap=src.slice(end,A[i]),t=src.slice(A[i],A[i+1]);if(gap){let n=0;for(const c of gap)if(c==='\n')n++;if(n)out.push('\n'.repeat(n));else{const p=src[end-1],q=t[0];if(end&&(idc.test(p)&&idc.test(q)||(p==='+'&&q==='+')||(p==='-'&&q==='-')||p==='/'||q==='/'||(p==='<'&&q==='!')||(p==='-'&&q==='>')||/\d/.test(p)&&q==='.'))out.push(' ')}}out.push(t);end=A[i+1]}
const o=out.join('');
const B=toks(o);if(A.length!==B.length)throw 'token count';const nl=(s,x,y)=>s.slice(x,y).split('\n').length;let pa=0,pb=0;for(let i=0;i<A.length;i+=2){if(src.slice(A[i],A[i+1])!==o.slice(B[i],B[i+1]))throw 'token '+i;if(nl(src,pa,A[i])!==nl(o,pb,B[i]))throw 'line break '+i;pa=A[i+1];pb=B[i+1]}
console.log('proven: same',A.length/2,'tokens, same line breaks');
fs.mkdirSync(outD,{recursive:true});for(const q of fs.readdirSync(inD))if(q!=='index.html')fs.copyFileSync(inD+'/'+q,outD+'/'+q);
let html,name='';if(f.includes('ext')){// the game script gets the name town-<version>.js: an index.html from yesterday's cache asks for yesterday's file, never for today's. If that one is gone, comes broken or not at all, the page fetches itself fresh once; after that a message with a tap to try again
 const v=require('crypto').createHash('sha256').update(h.slice(0,a)).update(o).digest('hex').slice(0,10),n0=h.slice(0,a+8).split('\n').length-1;name='town-'+v+'.js';
 // line N of this file = line N of the one-file page (fault notes point to the same place)
 fs.writeFileSync(outD+'/'+name,'\n'.repeat(n0)+"if(window.TOWNV!=='"+v+"')throw new Error('town.js of another version');window.TOWNGO=1;"+o);
 const guard=`<script>window.TOWNV='${v}';(()=>{const D=document,G=()=>Promise.all([location.href,'${name}'].map(u=>fetch(u,{cache:'reload'}))),q=s=>D.getElementById(s),say=t=>{const e=q('bootT');if(e&&!window.TOWNGO){D.t0=e.textContent;e.textContent=t}},T=[setTimeout(()=>say('still fetching the town\u2026'),12000),setTimeout(()=>{const e=q('bootT');if(e&&!window.TOWNGO)e.textContent='a slow line. still waiting for the town\u2026'},45000)],
 again=()=>{const go=()=>location.reload();let d=0;const f=()=>{if(!d){d=1;go()}};setTimeout(f,15000);try{G().then(f,f)}catch(e){f()}},
 msg=()=>{const e=q('err');e.textContent="Mocha's town couldn't load all the way. Check your connection and tap to try again \u{1F47B}";e.style.display='flex';e.style.cursor='pointer';e.onclick=()=>{e.textContent='one moment\u2026';e.onclick=null;again()}};
 T.push(setTimeout(()=>{if(!window.TOWNGO)msg()},240000));
 window.townCheck=()=>{T.forEach(clearTimeout);let n=0;try{n=+sessionStorage.getItem('mocha-again')||0;if(window.TOWNGO)sessionStorage.removeItem('mocha-again');else sessionStorage.setItem('mocha-again',n+1)}catch(e){n=9}if(window.TOWNGO){if(D.t0)q('bootT').textContent=D.t0;return}
  if(n>0||navigator.onLine===false)return msg();let d=0;const no=()=>{if(!d){d=1;msg()}};setTimeout(no,20000);try{G().then(r=>{if(r[0].ok&&!d){d=1;location.reload()}else no()},no)}catch(e){no()}}})()</script>`;
 html=h.slice(0,a)+guard+'<script src="'+name+'"></script><script>townCheck()</script>'+h.slice(b+9);html=html.replace('</title>','</title><link rel="preload" as="script" href="'+name+'">')}else html=h.slice(0,a+8)+o+h.slice(b);fs.writeFileSync(outD+'/index.html',html);
const z=s=>[Buffer.byteLength(s),zlib.gzipSync(s,{level:9}).length,zlib.brotliCompressSync(s,{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:9}}).length].map(x=>(x/1e6).toFixed(2)).join(' / ');console.log('MB raw / gzip / brotli: before',z(h),name,' after',z(html+(name?o:'')));
