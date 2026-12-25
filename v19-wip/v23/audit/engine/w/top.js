// inclusive time by direct child of the top closure, over time
const fs=require('fs');const p=JSON.parse(fs.readFileSync(process.argv[2]));const N=new Map(p.nodes.map(x=>[x.id,x])),par=new Map();for(const x of p.nodes)for(const c of x.children||[])par.set(c,x.id);
const by=new Map();let t=p.startTime;const tl=[];
for(let i=0;i<p.samples.length;i++){t+=p.timeDeltas[i];let id=p.samples[i];const st=[];while(id!=null){const x=N.get(id);st.push((x.callFrame.functionName||'(anon)')+'@'+(x.callFrame.lineNumber+1));id=par.get(id)}st.reverse();const k=st.slice(1,4).join(' > ');by.set(k,(by.get(k)||0)+p.timeDeltas[i])}
console.log([...by].sort((a,b)=>b[1]-a[1]).slice(0,+process.argv[3]||45).map(([k,v])=>(v/1000).toFixed(0).padStart(6)+' '+k).join('\n'));
