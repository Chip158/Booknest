module.exports=[
"JSON.stringify(planFor('wendell',Date.now()))",
"JSON.stringify(planFor('kip',Date.now()))+' | '+JSON.stringify(planFor('jot',Date.now()))",
"JSON.stringify(planFor('tamarack',Date.now()))+' | '+JSON.stringify(planFor('ambrose',Date.now()))",
"(()=>{const r=navRoute(byId.home.dx,byId.home.dz,byId.cafe.dx,byId.cafe.dz);return JSON.stringify({n:r.n,ok:r.ok,P:Array.from(r.P).slice(0,20).map(v=>+v.toFixed(1)),F:Array.from(r.F).slice(0,10),kind:r.kind})})()",
"(()=>{const t=performance.now();let n=0;for(const a of PLACES.slice(0,30))for(const b of PLACES.slice(30,34)){if(a.dx==null||b.dx==null)continue;navRoute(a.dx,a.dz,b.dx,b.dz);n++}return n+' routes '+(performance.now()-t).toFixed(0)+'ms'})()",
"JSON.stringify(CAST.filter(c=>c.obj).slice(0,40).map(c=>[c.id,+c.obj.position.x.toFixed(1),+c.obj.position.z.toFixed(1),c.obj.visible?1:0,c.obj.parent?c.obj.parent.name||c.obj.parent.type:'-']))",
"JSON.stringify(Object.keys(FOLKB.wendell))+' shoes='+JSON.stringify(FOLKB.wendell.shoes)+' kip:'+JSON.stringify(FOLKB.kip.shoes)+' jot:'+JSON.stringify(FOLKB.jot&&FOLKB.jot.shoes)",
"JSON.stringify(PLACES.slice(0,6).map(p=>[p.id,p.kind,p.dx,p.dz,p.x,p.z,!!p.interior]))",
];
