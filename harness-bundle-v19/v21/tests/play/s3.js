module.exports=[{js:()=>{const o={};const t=(k,f)=>{try{o[k]=f()}catch(e){o[k]='ERR '+e.message}};
t('pud',()=>JSON.stringify(B41.puddles).slice(0,300));t('pud2',()=>B41.pud&&Object.keys(B41.pud));t('sm',()=>B41.sm&&[B41.sm.type,B41.sm.count,B41.sm.isInstancedMesh]);
t('gullObj',()=>{const L=[];scene.traverse(q=>{if(/gull|bird|chime|bin|duck|crow/i.test(q.name||''))L.push(q.name)});return [...new Set(L)].slice(0,30).join(',')});
t('ducks',()=>byId.park.ducks&&byId.park.ducks.length);t('seats',()=>SEATS.length+' '+JSON.stringify(SEATS[0]).slice(0,150));t('doors',()=>DOORS.length+' '+JSON.stringify(Object.keys(DOORS[0])));
t('ferry',()=>JSON.stringify(ferry.rotation));t('sq',()=>JSON.stringify([byId.square.x,byId.square.z,byId.square.ry]));t('tapStop',()=>typeof tapStop);t('JOY',()=>JSON.stringify(JOY));
t('names',()=>{const L={};scene.children.forEach(q=>{L[q.name||q.type]=(L[q.name||q.type]||0)+1});return JSON.stringify(L).slice(0,800)});return JSON.stringify(o)}}];
