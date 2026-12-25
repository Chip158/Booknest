// ==== V23 LAMP A ==== one field of light over the whole town. Whoever needs the dark borrows it: the lamp of every evening (a front that runs to the water) and __LMP.dim(f) (anybody: f(x,z,t) from 0 to 1 is multiplied into windows, street lamps, strings, neon, halos and pools). It is the engine of the power cut, only told where
const LMP=window.__LMP={on:0,t:0,un:0,arr:0,err:'',sp:1,pause:0,src:null,lab:'',D:null,F:null,pre:null};
{const M=LMP,cl=(v,a,b)=>v<a?a:v>b?b:v,hy=Math.hypot;
 M.bad=(e,w)=>{if(!M.err){M.err=w+': '+(e&&e.message);console.warn('V23 lamp',w,e)}};
 // the light at a place: the run's front times the borrowed field. null = the town burns as always and nothing here costs anything
 const held=M.held=()=>!!(M.F||M.D),at=M.at=(x,z)=>(M.F?M.F(x,z):1)*(M.D?cl(+M.D.f(x,z,M.D.t)||0,0,1.6):1);
 {const f=wdPk;wdPk=function(x,z){return held()&&!wdO.on?at(x,z):f(x,z)}}
 // neon, screens and signs answer by the place they hang at
 {const f=wdEmGet;wdEmGet=function(){const L=f.apply(this,arguments);if(held())try{const m=new Map();for(const q of L)m.set(q.m,q);scene.traverse(o=>{if(!o.material||!m.size)return;for(const a of Array.isArray(o.material)?o.material:[o.material]){const q=m.get(a);if(q){m.delete(a);o.getWorldPosition(tmpV);if(o.geometry&&o.geometry.boundingSphere&&hy(tmpV.x,tmpV.z)<1)tmpV.add(o.geometry.boundingSphere.center);q.lx=tmpV.x;q.lz=tmpV.z}}})}catch(e){M.bad(e,'em')}return L}}
 {const f=wdEmRun;wdEmRun=function(po){if(!held())return f.apply(this,arguments);const L=wdO.em;if(!L)return;for(const q of L){const p=Math.min(1,q.lx==null?po:at(q.lx,q.lz));if(q.c){const k=(q.f||.25)+(1-(q.f||.25))*p;q.m.color.copy(q.c).multiplyScalar(k);continue}const v=q.m[q.k];if(q.s>=0&&Math.abs(v-q.s)>1e-6)q.b=v;q.s=q.b*p;q.m[q.k]=q.s}}}
 // the small halos: the shared table is multiplied by the place for as long as it lasts, and given back exactly
 let A0=null,A1=null,n0=0,own=new Set(),hs=null;
 const halos=()=>{const G3=GLOWPTS;if(!A0){A0=G3.A.slice();A1=G3.A.slice();n0=G3.n;hs=new Set(LAMPS.halo)}for(;n0<G3.n;n0++)A0[n0]=A1[n0]=G3.A[n0];/* the table grows while it runs */for(let i=0;i<n0;i++){if(own.has(i))continue;if(G3.A[i]!==A1[i])A0[i]=hs.has(i)?.68:G3.A[i];const v=A0[i]*(G3.K[i]===2?1:at(G3.P[i*3],G3.P[i*3+2]));G3.A[i]=A1[i]=v}G3.at.a.needsUpdate=true};
 const halosBack=()=>{if(!A0)return;const G3=GLOWPTS;for(let i=0;i<n0;i++)if(!own.has(i))G3.A[i]=A0[i];G3.at.a.needsUpdate=true;A0=A1=null};
 // the Christmas halos of the house fronts lie in a table of their own
 let X=null;const more=()=>{if(!X){X=[];scene.traverse(o=>{if(o.isPoints&&o.name==='ylhalo'&&o.geometry.attributes.galpha){const p=o.geometry.attributes.position.array,a=o.geometry.attributes.galpha;X.push({p,a,b:a.array.slice()})}})}for(const q of X){const A=q.a.array,B=q.b,p=q.p;for(let i=0;i<A.length;i++)A[i]=B[i]*at(p[i*3],p[i*3+2]);q.a.needsUpdate=true}},moreBack=()=>{if(X)for(const q of X){q.a.array.set(q.b);q.a.needsUpdate=true}X=null};
 M.mine=i=>{own.add(i);return i};// a point of light that burns in the dark (a match)
 {const f=wdDim;wdDim=function(){if(!held())return f.apply(this,arguments);const o=POOLS.m.opacity;f.apply(this,arguments);GLOWPTS.u.uPo.value=1;POOLS.m.opacity=o*wdX.po}}
 // once a picture while it lasts
 M.glass=()=>{const q=Math.round(nightAmt*6);if(q===LUM.oq&&LUM.off)return;LUM.oq=q;LUM.off=LUM.off||LWV.off.clone();LWV.off.copy(LUM.off).multiplyScalar(1-.8*q/6);for(let i=0;i<LWV.N;i++){const k=LWV.k[i];LWV.k[i]=-9;lampK(i,Math.max(0,k))}};
 let lt=0;M.hold=dt=>{const O=wdO;if(!M.up){M.up=1;try{wdKeep()}catch(e){}wdO.em=null;/* a lamp that is off is milk glass by day and dark glass at night: said now, the game says it only while nothing changes */M.glass()}O.mv=1;O.dir=1;O.on=0;O.tw=performance.now();O.ck=2;O.t0=Date.now();wdX.po=M.D&&M.D.o&&M.D.o.po&&!M.F?cl(+M.D.o.po()||0,0,1):Math.min(1,at(camS.tx,camS.tz));halos();const w=LX.lux<.42?1:0;for(let i=0;i<LWV.N;i++){const p=LAMPS.pts[i];lampK(i,w*at(p[0],p[1]))}if(LWV.dirty){LAMPS.heads.instanceColor.needsUpdate=true;LWV.dirty=0}
  // windows and strings at once, not at the slow beat of the clockwork: only so the edge of the light is an edge
  if((lt-=dt)<=0){lt=.07;LX.tA=.4;try{wltTick(.25,1);b41Pat10();more()}catch(e){M.bad(e,'win')}}};
 // and everything burns again as it did
 M.back=()=>{if(!M.up)return;M.up=0;const O=wdO;O.mv=0;wdX.po=1;O.sk=0;LX.tA=0;halosBack();moreBack();try{for(const s of B41.strands)if(s.im.instanceColor){s.im.instanceColor.array.set(s.base);s.im.instanceColor.needsUpdate=true;s.dim=false}wdTree(1)}catch(e){}try{if(O.em)wdEmBack()}catch(e){}GLOWPTS.u.uPo.value=1;const w=LX.lux<.42?1:0;LWV.on=w;LWV.run=false;for(let i=0;i<LWV.N;i++){LWV.k[i]=-9;lampK(i,w)}};
 // f(x,z,t): t = seconds since it was given. dim(null) gives everything back. false = not now (the power is out anyway)
 // the lit letters over the shops share one light: they know a line across the town (x of the line, which side is lit)
 const line=M.line=()=>{if(!held()||wdO.on)return null;if(M.F){if(M.t<M.T.dk+.25)return null;const r=M.front||0,q=r*r-63*63;return[q>0?M.src0[0]-Math.sqrt(q):1e4,-1]}return M.D&&M.D.o&&M.D.o.line?M.D.o.line():null};
 {const f=b8Frame;b8Frame=function(){const r=f.apply(this,arguments);const q=line();if(q&&!IN.on)LUM.U.tlW.value.set(q[0],q[1]);return r}}
 {const f=v21Frame;v21Frame=function(){const r=f.apply(this,arguments);if(line()&&!IN.on&&LUM.on)V21U.night.value=Math.max(nightAmt,Math.min(1,(LUM.gd||0)*1.5));return r}}
 // a hearth behind a window is only a red spark while everybody holds his breath, and the one lamp a closed shop leaves on goes out too
 {const f=wltEval;wltEval=function(s){const r=f.apply(this,arguments);if(held()&&!wdO.on&&s.wdx!=null){const k=Math.min(1,at(s.wdx,s.wdz));s.tl*=s.fl===2||s.fl===3?.1+.9*k:k}return r}}
 M.dim=(f,o)=>{if(typeof f!=='function'){M.D=null;if(!M.F)M.back();return true}if(wdO.on||IN.on&&0)return false;if(M.D){M.D.f=f;M.D.o=o}else M.D={f,t:0,o};return true};
 STYLE.skyHooks.push(()=>{if(!held()||wdO.on||IN.on)return;const k=Math.max(0,1-wdX.po);if(k<.004)return;hemi.intensity*=1-.42*k;sun.intensity*=1-.5*k;const U=skyMat.uniforms;for(const u of ['top','bot','hC','cL','cM','cS'])if(U[u]&&U[u].value.multiplyScalar)U[u].value.multiplyScalar(1-.34*k);scene.fog.color.multiplyScalar(1-.34*k)});
 V21.tick.push(dt=>{if(M.D){M.D.t+=Math.min(.12,dt||0);if(!M.F&&!wdO.on)try{M.hold(dt)}catch(e){M.bad(e,'dim');M.dim(null)}}});
}
// ==== V23 LAMP A END ====
