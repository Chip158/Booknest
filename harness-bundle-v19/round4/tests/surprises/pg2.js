module.exports=[
["(()=>{window._h=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return (h>>>0).toString(36)};window._p0=renderer.info.programs.map(p=>p.name+':'+_h(p.cacheKey));return 'ok'})()",30000],
["(()=>{const a=renderer.info.programs.map(p=>p.name+':'+_h(p.cacheKey));window._p1=a;wxF.fig={};wxF.q=[];const t=performance.now();for(const id of ['mocha','wendell','kip','guy','rosalind'])wxfPrep(id);const ms=performance.now()-t;return JSON.stringify({ms:+ms.toFixed(0),each:wxF.ms,err:wxF.err,n1:a.length})})()",3000],
["(()=>{const b=renderer.info.programs.map(p=>p.name+':'+_h(p.cacheKey));const s=new Set(_p1);return JSON.stringify({n2:b.length,new:b.filter(x=>!s.has(x)),boot:_p0.length,sinceBoot:b.filter(x=>!new Set(_p0).has(x))})})()"],
];
