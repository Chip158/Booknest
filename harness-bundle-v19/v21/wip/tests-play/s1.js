module.exports=[{js:"CAST.map(c=>c.id+':'+c.name+':'+c.species+':'+(c.home||'')).join(' | ')"},{js:"KEEPERS.map(k=>k.id+'>'+k.shop+' '+(k.hi||[]).slice(0,2).join('/')).join(' | ')"},
{js:"JSON.stringify({name:S.you.name,un:S.mem.userName,born:S.born||S.t0||S.start||null,keys:Object.keys(S).join(',')})"}];
