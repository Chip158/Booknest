// the trees of the town without a browser: the game's own functions, 160 trees, every cell; fold each one and all, count from the points
const fs=require('fs'),vm=require('vm');const T=fs.readFileSync(process.argv[2]||'/dev/shm/winter/b2/town.html','utf8');global.self=global;global.window=global;
const THREE=require('/dev/shm/winter/b2/test/three.min.js');global.THREE=THREE;
const fn=n=>{let i=T.search(new RegExp('(^|\\n)\\s*function\\*? ?'+n.replace('$','\\$')+'\\('));if(i<0)throw 'no '+n;i=T.indexOf('function',i);let d=0,j=T.indexOf('{',T.indexOf(')',i));/* parameters may hold braces */let q=null;for(let k=j;k<T.length;k++){const c=T[k];if(q){if(c==='\\')k++;else if(c===q)q=null;continue}if(c==="'"||c==='"'||c==='`'){q=c;continue}if(c==='/'&&T[k+1]==='/'){k=T.indexOf('\n',k);continue}if(c==='/'&&T[k+1]==='*'){k=T.indexOf('*/',k)+1;continue}if(c==='{')d++;if(c==='}'&&!--d)return T.slice(i,k+1)}};
const ln2=p=>{const i=T.indexOf(p),j=T.indexOf('flPeelGhost(P);P.g.visible=P.k<1}}}}',i);if(i<0||j<0)throw 'tree';return T.slice(i,j)+'flPeelGhost(P);P.g.visible=P.k<1}}}}'};const fn2=p=>{const i=T.indexOf(p);const j=T.indexOf('\nconst LKST=',i),k=T.lastIndexOf('};',T.indexOf('// street trees where Main Street has a gap',i));return T.slice(i+p.length,k+1)+';'};const ln=s=>{const i=T.indexOf(s);if(i<0)throw 'no '+s;return T.slice(i,T.indexOf('\n',i))};
const code=`const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;const SEASON={snowy:${process.argv[3]!=='mar'},bare:true},LKOLD=false,SEASON_KEY='winter',V21={lit:{},st:{}},TIER={n:1};const scene=new THREE.Scene();const vegM=new THREE.MeshToonMaterial(),VEG={leaf:vegM,trunk:vegM,snow:vegM,bush:vegM};const trees=[];
${ln('const LKV={M:[]')}
${ln('const LKFR=[')}
${['seeded','Batcher','lkCells','pxGeo','pxTube','pxRidge','pxMapleG','pxMaple','lkWays','lkOff','lkFar','lkFir','lkFringe'].map(fn).join('\n')}
${ln('const lkAt=')}
${ln('const lkFrN=')}
${ln('const LKTP=')}
const camera={position:new THREE.Vector3(0,3,0)};LKV.build=${fn2('LKV.build=')}

const RT=seeded(5150),TB=Batcher();for(let i=0;i<160;i++){const x=RT()*200-50,z=RT()*240-120;if(trees.some(t=>Math.hypot(t.x-x,t.z-z)<5.5))continue;const t={x,z,s:.8+RT()*.6,maple:RT()<.5};trees.push(t)}
trees.forEach(t=>{Batcher.t=t.tri=[];const s=t.s,add=(k,g,c,x,y,z,sx,sy,sz,ry,rz)=>TB.add(k,g,c,t.x+x*s,y*s,t.z+z*s,sx*s,sy*s,sz*s,t.x,t.z,ry,rz);if(t.maple)pxMaple(t,add);else{const lk={x:t.x,z:t.z,s,c:new THREE.Color('#456'),cd:0,v:1,T:[]};LKV.F.push(lk);for(let k=0;k<5;k++){const R=[2.9,2.35,1.85,1.35,.85][k],H=1.7,y=1.15+k*1.25,w=lkFir(k,1);add('leaf',w[1],'#456',0,y,0,R,H,R,1);add('leaf',w[0],'#456',0,y,0,R,H,R,1);if(w[2])add('snow',w[2],'#fff',0,y,0,R,H,R,1);lk.T.push([y,R,H,1])}}});Batcher.t=null;
for(let i=0;i<60;i++)TB.add('bush',new THREE.SphereGeometry(1,8,6),'#fff',RT()*200-50,.4,RT()*240-120,1,.7,1,RT()*200-50,RT()*240-120);
const vis=(o,min)=>{const I=o.geometry.index.array,v=o.geometry.attributes.position.array;let n=0;for(let i=0;i<I.length;i+=3){const a=I[i],b=I[i+1],c=I[i+2];if(a===b)continue;if((v[a*3+1]+v[b*3+1]+v[c*3+1])/3>min)n++}return n};
lkCells(TB);const WORLD=scene,IN={},FL={},CAM={},TK={},EYET={peel:[]},camS={},FLN={tn:0,t:[]},EYE={},worldAdd=g=>scene.add(g),v2Prop=()=>0,E=(w,e)=>{throw e};let flPeels=()=>0;
${ln('const FLX=')}
${['flPeel','flPeelIn','flPeelFind','flPeelIx','flGhostM','flGhostD','flPeelGhost','flPeelTick'].map(fn).join('\n')}
const flTs=t=>t.s||1;${ln('const eyTree1=')}
const LK={};${ln2('{const part=([o,i0,n,sn],s)=>')}
// three trees are air already when the needles come
const early=trees.filter(t=>!t.maple).slice(0,3);for(const t of early){const P=eyTree1(t);flPeelTick(P,true,.05)}
{const it=LKV.build();while(!it.next().done);for(const q of LKV.far)for(const _ of q[1]());console.log('leaves',LKV.done,LKV.o.length)}const L=scene.children.filter(o=>o.isMesh);
const near=(t,min)=>{let n=0;for(const o of L){const I=o.geometry.index.array,v=o.geometry.attributes.position.array;for(let i=0;i<I.length;i+=3){if(I[i]===I[i+1])continue;const a=I[i]*3;if(v[a+1]>min&&Math.hypot(v[a]-t.x,v[a+2]-t.z)<1.2*t.s)n++}}return n};
console.log('early, left at the trunk',early.map(t=>near(t,1)));for(const t of early){flPeelTick(t.flPl,false,9);flPeelTick(t.flPl,false,9)}console.log('early, back',early.map(t=>near(t,1)),early.map(t=>t.flPl.on));
{const P0=L.map(o=>o.geometry.index.array.slice()),same=()=>L.every((o,k)=>o.geometry.index.array.every((v,i)=>v===P0[k][i]));console.log('whole',same());
 const box=flPeel({id:'p:shop',x:trees[5].x,z:trees[5].z,hw:3,hd:3,y0:.4,y1:60});flPeelFind(box,1e9);console.log('a shop box over a tree: parts',box.parts.length,box.hid.length);const tk=flPeel({id:'talk:1',x:trees[5].x,z:trees[5].z,hw:.85,hd:.85,y0:1,y1:3});flPeelFind(tk,1e9);console.log('talk box: parts',tk.parts.length,'trees',[...(tk.trs||[])].map(t=>trees.indexOf(t)));
 let g=0;for(const t of trees){const P=eyTree1(t);flPeelTick(P,true,.05);if(!P.on||near(t,1.7))console.log('BAD',t.x,t.z,P.on,near(t,1.7));g=Math.max(g,P.g?P.g.children.length:0)}console.log('all air, ghosts of at most',g,'meshes; high left',L.reduce((a,o)=>a+vis(o,1.7),0));for(const t of trees)for(let i=0;i<4;i++)flPeelTick(t.flPl,false,9);console.log('whole again',same())}

const P0=L.map(o=>o.geometry.index.array.slice());let bad=0,far=0;
const hit=t=>{const R=[];for(const [o,i0,n,sn] of t.tri){const I=o.geometry.index.array,v=o.geometry.attributes.position.array;for(let i=i0;i<i0+n;i+=3)if(!sn||(v[I[i]*3+1]+v[I[i+1]*3+1]+v[I[i+2]*3+1])/3>.34*t.s)R.push([o,i])}return R};
for(const t of trees){const H=hit(t);if(H.length<300)bad++;for(const [o,i] of H){const I=o.geometry.index.array,v=o.geometry.attributes.position.array,a=I[i]*3;if(Math.hypot(v[a]-t.x,v[a+2]-t.z)>6*t.s)far++}}
const before=L.reduce((a,o)=>a+vis(o,1.7),0);const all=trees.map(hit);for(const H of all)for(const [o,i] of H){const I=o.geometry.index.array;I[i+1]=I[i+2]=I[i]}
console.log(JSON.stringify({trees:trees.length,maples:trees.filter(t=>t.maple).length,meshes:L.length,shadowPart:L.filter(o=>o.userData.pfs).length,high_before:before,high_left:L.reduce((a,o)=>a+vis(o,1.7),0),ground_left:L.reduce((a,o)=>a+vis(o,-9),0),ranges:trees.reduce((a,t)=>a+t.tri.length,0)/trees.length,bad,far}))`;
vm.runInThisContext('(()=>{'+code+'})()');
