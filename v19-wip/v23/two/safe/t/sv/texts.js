// all string literals of the v22 blocks that look like words for the player. node texts.js TOWN from to  -> "line: text"
const fs=require('fs');const L=fs.readFileSync(process.argv[2],'utf8').split('\n');const a=+process.argv[3],b=+process.argv[4];let acorn=null;try{acorn=require('acorn')}catch(e){}
const src=L.slice(a-1,b).join('\n');
// simple tokenizer: strings '..' ".." `..` , skips comments and regex (heuristic)
const out=[];let i=0,line=a;const n=src.length;let prev='';
function str(q){let s='';i++;const l0=line;while(i<n){const c=src[i];if(c==='\\'){s+=src[i+1]==='n'?' / ':src[i+1];i+=2;continue}if(c==='\n')line++;if(c===q){i++;break}if(q==='`'&&c==='$'&&src[i+1]==='{'){let d=1,j=i+2,inner='';while(j<n&&d){const ch=src[j];if(ch==='{')d++;if(ch==='}')d--;if(ch==='`'||ch==="'"||ch==='"'){// nested string
 const sv=i;i=j;const r=str(ch);inner+='«'+r+'»';j=i;continue}if(d)inner+=ch;if(ch==='\n')line++;j++}i=j;s+='{'+inner.slice(0,60)+'}';continue}s+=c;i++}out.push([l0,s]);return s}
while(i<n){const c=src[i];if(c==='\n'){line++;i++;continue}if(c==='/'&&src[i+1]==='/'){while(i<n&&src[i]!=='\n')i++;continue}if(c==='/'&&src[i+1]==='*'){while(i<n&&!(src[i]==='*'&&src[i+1]==='/')){if(src[i]==='\n')line++;i++}i+=2;continue}
 if(c==='/'&&/[(,=:\[!&|?{};+\n]|^$|n$/.test(prev)&&!/[\w)\]]/.test(prev)){let k=i+1,cl=0;while(k<n){const ch=src[k];if(ch==='\\'){k+=2;continue}if(ch==='[')cl=1;if(ch===']')cl=0;if(ch==='/'&&!cl)break;if(ch==='\n')break;k++}i=k+1;prev=')';continue}
 if(c==="'"||c==='"'||c==='`'){str(c);prev=')';continue}if(!/\s/.test(c))prev=c;i++}
const seen=new Set();for(const [l,s] of out){const t=s.trim();if(!/[a-zA-Z]{2,}[ ,.!?'’]+[a-zA-Z]/.test(t))continue;if(/^(#|\.|precision|uniform|varying|attribute|vec|float|void|M\d|rgba|linear|<svg)/.test(t)&&!/[a-z]{3} [a-z]{3} /.test(t))continue;if(/gl_|vec3|vec4|mix\(|display:|position:absolute|px;|px solid|font:/.test(t)&&!/<b>|<p>|<span>/.test(t))continue;if(seen.has(t))continue;seen.add(t);console.log(l+': '+t)}
