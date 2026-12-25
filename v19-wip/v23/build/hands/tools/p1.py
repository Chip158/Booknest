import re
p='src/1-snow.js';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
# ---- header, season
one("const SNW=window.__SNW={on:0,L:[],men:[],cur:null,ed:null,mo:null,hop:null,d:0,err:null,still:0,said:0};\nif(SEASON.snowy)(()=>{","const SNW=window.__SNW={on:0,L:[],men:[],cur:null,ed:null,mo:null,hop:null,sc:null,st:null,d:0,err:null,still:0,said:0};\n(()=>{")
one("SNW.fix=fix;SNW.put=put;SNW.build=build;","""SNW.fix=fix;SNW.put=put;SNW.build=build;
// ---------- the save: small, optional, looked over when it is loaded, and two devices bring their snow people together ----------
const words=(a,b)=>[...new Set((String(a||'')+' '+String(b||'')).split(' ').filter(w=>/^[a-z]{2,12}$/.test(w)))].slice(0,12).join(' ')+' ',dk_=v=>{v=v|0;return v>20200000&&v<21000000?v:0};
SNW.tidy=y=>{if(!y||typeof y!=='object')return;for(const k of ['snw1','rdf'])if(y[k]!==undefined&&!(y[k]=dk_(y[k])))delete y[k];if(y.snb!==undefined){y.snb=words(y.snb,'');if(y.snb===' ')delete y.snb}if(y.snw!==undefined&&!Array.isArray(y.snw))delete y.snw;
 if(y.fbest!==undefined){const o={},q=y.fbest;if(q&&typeof q==='object'&&!Array.isArray(q))for(const k in FSIZE)if(q[k]>0)o[k]=Math.min(130,Math.round(+q[k])||0);if(Object.keys(o).length)y.fbest=o;else delete y.fbest}};
{const f=svUnion;svUnion=function(a,b){const p=a&&a.you,q=b&&b.you,r=f.apply(this,arguments);try{if(r&&r.you&&p&&q){const y=r.you,k={};for(const m of [...(Array.isArray(p.snw)?p.snw:[]),...(Array.isArray(q.snw)?q.snw:[])])if(m&&m.x!=null)k[m.x+','+m.z]=m;const L=Object.values(k).sort((a,b)=>a.d-b.d).slice(-5);if(L.length)y.snw=L;
 const lo=(a,b)=>a&&b?Math.min(a,b):a||b||0;for(const n of ['snw1','rdf']){const v=lo(dk_(p[n]),dk_(q[n]));if(v)y[n]=v}const w=words(p.snb,q.snb);if(w!==' ')y.snb=w;if(p.fbest||q.fbest){const o={};for(const s of [p.fbest||{},q.fbest||{}])for(const n in s)if(s[n]>0)o[n]=Math.max(o[n]|0,s[n]|0);y.fbest=o}SNW.tidy(y)}}catch(e){}return r}}
// the day the snow is gone: what he wore lies in the grass for that one day, where he stood. Then he is only a page in the album
if(!SEASON.snowy){BOOT.late(()=>{try{SNW.tidy(S.you);const L=S.you&&S.you.snw;if(!L||!L.length)return;const D=+dFromKey(day()),W=L.filter(m=>m&&(D-+dFromKey(m.d|0))/864e5<13);const d0=new Date(D);d0.setDate(d0.getDate()-1);if(!W.length||![11,0,1].includes(d0.getMonth())){S.you.snw=[];save();return}
  const P=[];for(const m of fix(W)){const r=seeded(wxHash('gone'+m.x)),a=m.ry,y=(()=>{try{return navFloor(m.x,m.z)}catch(e){return 0}})(),at=(k,u,f,s,tilt,t)=>{const x=m.x+Math.sin(a)*f+Math.cos(a)*u,z=m.z+Math.cos(a)*f-Math.sin(a)*u;P.push([geo(k),new THREE.Matrix4().compose(new THREE.Vector3(x,y+(k==='scarf'?.10:.05),z),new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt,t,0,'YXZ')),new THREE.Vector3(s,s,s))])};
   let n=0;for(const q of m.it){if(n++>9)break;const k=q[0],u=(r()-.5)*.8,f=(r()-.3)*.7;at(k,u,f,k==='scarf'?.42:1.15,k==='scarf'?0:IT[k].top?-1.571+.25*r():/coal|btn/.test(k)?-1.571:-.1,r()*6)}}
  if(!P.length)return;const g=new THREE.Mesh(merge(P),CHIBI_MAT);g.name='snowgone';g.castShadow=true;g.receiveShadow=true;worldAdd(g);SNW.gone=g;
  V21.act.push({id:'snwgone',ic:'\\u{1F955}',at:()=>{const m=SNW.gm;return m?[m.x,.5,m.z]:[YOU.x,1,YOU.z]},near:(x,z)=>{SNW.gm=null;let b=2.2;for(const m of W){const d=hy(m.x-x,m.z-z);if(d<b){b=d;SNW.gm=m}}return SNW.gm?b*.5+.3:0},label:()=>'Where '+(SNW.gm&&SNW.gm.n||'he')+' stood',run:()=>{const m=SNW.gm;if(!m)return;toast(pick([`${m.n} went out for a walk. He left his things`,`${m.n} is in the river now. He always wanted to see the Sound`,`Only the carrot knows where ${m.n} went`]))}})}catch(e){SNW.err=e.message;v21Err(e)}});SNW.ms=+(performance.now()-t_0).toFixed(1);return}""")
i=s.index("{const f=svUnion;svUnion=function(a,b){const p=a&&a.you&&a.you.snw");j=s.index("\n",i)
s=s[:i]+s[j+1:]
one("SNW.seeds=[[94.2,41.2],[-27,75.5]];\nBOOT.late(()=>{for(const m of fix(S.you&&S.you.snw)){SNW.men.push(m);build(m)}});","""SNW.seeds=[[55.1,67.4,2.75],[94.2,41.2],[-27,75.5]];
// what the save holds and the snow does not (a second phone, a save that came later) is built as well
let sref=null;const sync=()=>{if(!S.you||S.you.snw===sref)return;sref=S.you.snw;for(const m of fix(sref)){if(SNW.men.some(o=>hy(o.x-m.x,o.z-m.z)<.05))continue;SNW.men.push(m);build(m)}};SNW.sync=sync;
BOOT.late(()=>{SNW.tidy(S.you);sync()});""")
one("n:m.n,d:m.d}));try{save()}catch(e){}}","n:m.n,d:m.d}));sref=S.you.snw;try{save()}catch(e){}}")
one("// ---------- save: at most five, about 250 letters each ----------","// ---------- save: at most five, about 250 letters each ----------\nlet sref=null;")
one("let sref=null;const sync=","const sync=")
open(p,'w',encoding='utf8').write(s)
