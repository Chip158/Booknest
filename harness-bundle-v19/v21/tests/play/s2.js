module.exports=[{js:()=>{const o={};const t=(k,f)=>{try{o[k]=f()}catch(e){o[k]='ERR '+e.message}};t('LAMPS',()=>Object.keys(LAMPS));t('trees',()=>trees.length+' '+JSON.stringify(trees[0]).slice(0,200));t('leaves',()=>leaves.length);
t('cat0',()=>{const k=Object.keys(CAT.by)[5];return k+' '+JSON.stringify(CAT.by[k]).slice(0,300)});t('catPie',()=>Object.keys(CAT.by).filter(k=>/pie|bread|cookie|apple/i.test(CAT.by[k].name)).slice(0,6).map(k=>k+':'+CAT.by[k].name+':'+CAT.by[k].cat).join(','));
t('pk',()=>JSON.stringify(S.you.pk).slice(0,200));t('KB',()=>Object.keys(KB).slice(0,5));t('youGest',()=>typeof youGesture);t('B41',()=>Object.keys(B41).join(','));
t('FERRY',()=>JSON.stringify(FERRY));t('NEL',()=>JSON.stringify({yb:NEL.yb,yt:NEL.yt,cx:NEL.cx,cz:NEL.cz,deck:byId.needle.deckY}));t('wheel',()=>JSON.stringify({x:byId.wheel.x,z:byId.wheel.z,ry:byId.wheel.ry}));
t('IN',()=>JSON.stringify({on:IN.on,pid:IN.pid,ph:IN.ph}));t('SQUARE',()=>JSON.stringify(SQUARE).slice(0,300));t('CATJ',()=>typeof CATJ==='object'?Object.keys(CATJ).join(','):0);
t('places',()=>PLACES.map(p=>p.id+'@'+Math.round(p.x)+','+Math.round(p.z)).join(' '));return JSON.stringify(o)}}];
