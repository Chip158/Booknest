// the kit without a browser: node nk.js 'code'   (three.js + the joined src with a dummy canvas; finds errors and checks numbers in a second; nothing is drawn)
const fs=require('fs'),vm=require('vm'),P=require('path'),J=require('./join.js');
const ctx2d=()=>new Proxy({},{get:(t,k)=>k in t?t[k]:k==='getImageData'?(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4),width:w,height:h}):k==='createImageData'?(w,h)=>({data:new Uint8ClampedArray(w*h*4)}):/^create.*Gradient|createPattern/.test(k)?()=>({addColorStop(){}}):k==='measureText'?()=>({width:10}):()=>{},set:(t,k,v)=>{t[k]=v;return true}});
const cv=()=>{const c={width:1,height:1,style:{}};const g=ctx2d();c.getContext=()=>g;return c};
const G={console,performance,Math,setTimeout,document:{createElement:cv,createElementNS:cv,body:{appendChild(){}}},window:{},self:{},navigator:{userAgent:''}};G.globalThis=G;vm.createContext(G);
vm.runInContext(fs.readFileSync(P.join(__dirname,'view','three.min.js'),'utf8'),G);if(!G.THREE)G.THREE=G.window.THREE||G.self.THREE;
const run=fs.readFileSync(P.join(__dirname,'view','run.js'),'utf8'),a=run.indexOf('// the same numbers'),b=run.indexOf('window.show=');
exports.G=G;exports.ev=c=>vm.runInContext(c,G);
vm.runInContext(fs.readFileSync(P.join(__dirname,'view','env.js'),'utf8')+J.join({names:1}).t+run.slice(a,b),G,{filename:'kit'});
if(require.main===module){const r=vm.runInContext(process.argv[2]||'Object.keys(FOLKB).map(i=>{try{if(FOLKB[i].make){const g=FOLKB[i].make({id:i,look:{}});return i+" own builder "+(g.userData.top||"")}if(Array.isArray(FOLKB[i]))return i+" list";const u=wkMake(i).userData;for(const ps of [null,"seat","sit","nap","wave","read","photo","hop","inspect"]){u.st.pose=ps;anim(u,.4)}u.st.pose=null;u.st.mv=1;anim(u,.4);return i+" h "+u.top.toFixed(2)+" "+JSON.stringify(WKSTAT[i])}catch(e){return i+" ERROR "+(e.stack||e).split("\\n").slice(0,4).join(" | ")}}).join("\\n")',G);if(r!==undefined)console.log(typeof r==='string'?r:JSON.stringify(r))}
