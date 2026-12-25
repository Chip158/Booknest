// node gl.js DIR DATE HOUR sv : programs made at the start: when, how long, and what waits for them
const L=require('./lib2');const fs=require('fs');
const init=()=>{const G=window.__GL={l:[],c:[],q:[],up:0,upn:0,buf:0,bufms:0,tex:0,texms:0,fd:0};const P=WebGL2RenderingContext.prototype;const w=(k,f)=>{const o=P[k];P[k]=function(...a){const t=performance.now();const r=o.apply(this,a);f(performance.now()-t,t,a,this);return r}};
w('linkProgram',(d,t)=>G.l.push([Math.round(t),+d.toFixed(1)]));w('compileShader',(d,t)=>G.c.push([Math.round(t),+d.toFixed(1)]));w('getProgramParameter',(d,t,a)=>{if(d>.5)G.q.push([Math.round(t),+d.toFixed(1),a[1]])});
w('bufferData',(d,t,a)=>{G.buf+=(a[1]&&a[1].byteLength)||0;G.bufms+=d});for(const k of ['texImage2D','texSubImage2D'])w(k,(d)=>{G.tex++;G.texms+=d});for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])w(k,(d,t)=>{if(!G.fd)G.fd=Math.round(t);G.dn=(G.dn||0)+1;G.dms=(G.dms||0)+d})};
(async()=>{const [dir,date,h,sv='save14',n=1]=process.argv.slice(2);for(let k=0;k<+n;k++){
const o=await L.open({dir,date,hour:+h,save:L.sv(sv),init});
let a;for(let i=0;i<600;i++){const r=await o.ev("JSON.stringify([+(performance.now()/1000).toFixed(2),!BOOT.el?1:0,Math.round(BOOT.t0),BOOT.ms,Math.round(BOOT.shown||0),FSTA.log,PXS.ms,PROGS.ms,PREWARM.ms])");try{a=JSON.parse(r)}catch(e){await o.p.waitForTimeout(100);continue}if(a[1])break;await o.p.waitForTimeout(100)}
const g=await o.p.evaluate(()=>window.__GL);const s=x=>Math.round(x.reduce((q,y)=>q+y[1],0));
console.log(dir.split('/').slice(-2).join('/'),'t0',a[2],'built(ms)',a[3],'shown',a[4],JSON.stringify(a[5]),'sky',a[6],'progs',a[7]);
console.log('  links',g.l.length,s(g.l),'ms; compiles',g.c.length,s(g.c),'ms; asks',g.q.length,s(g.q),'ms; buffers MB',(g.buf/1e6).toFixed(1),Math.round(g.bufms),'ms; tex',g.tex,Math.round(g.texms),'ms; first draw',g.fd,'draws',g.dn,Math.round(g.dms),'ms');
if(process.env.V)console.log('  link times',g.l.map(x=>x[0]).join(' '),'\n  asks',g.q.map(x=>x.join(':')).join(' '));
await o.close()}process.exit(0)})().catch(e=>{console.log('FAIL',e.message.slice(0,300));process.exit(1)});
