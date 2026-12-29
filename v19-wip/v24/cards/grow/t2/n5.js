await GO('n5',{date:'2027-01-08',hour:12.4,dir:'/dev/shm/grow/a2/test'});await K.ev("if(HAP.au)HAP.au.on=0;WEATHER.kind='snow';WEATHER.t=1e7;WEATHER.over=.9;1");await AT(3,6,64);await K.ev("GRW.play(2);1");await TH({every:9,max:8});
log('search',await K.ev(`(()=>{const cv=document.createElement('canvas');cv.width=100;cv.height=200;const c=cv.getContext('2d',{willReadFrequently:true});const M=[];scene.traverseVisible(o=>{if((o.isMesh||o.isPoints||o.isSprite)&&o.visible)M.push(o)});
const P=(a,b)=>{const d=c.getImageData(a*100-1,b*200-1,3,3).data;let s=0;for(let i=0;i<d.length;i+=4)s+=d[i]+d[i+1]+d[i+2];return s/27};
const go=S=>{const L=S.map(o=>o.layers.mask);S.forEach(o=>o.layers.mask=0);fsRender(0);c.drawImage(renderer.domElement,0,0,100,200);S.forEach((o,i)=>o.layers.mask=L[i]);return +(P(.79,.735)-P(.79,.79)).toFixed(1)};
go([]);const F0=go([]),out=[['n',M.length,'full',F0]];const sv=sun.castShadow;sun.castShadow=false;out.push(['no sun shadow',go([])]);sun.castShadow=sv;go([]);
const nm=o=>{let p=o,n=[];while(p){n.push(p.name||p.type);p=p.parent}return n.join('<')};
for(const o of M){const x=go([o]);if(Math.abs(x-F0)>7)out.push([x,nm(o),o.material.type,o.material.color&&o.material.color.getHexString(),o.position.toArray().map(v=>+v.toFixed(2)),o.geometry.attributes.position.count,o.castShadow,o.renderOrder,o===GRW.X.sh_,o===GRW.X.s])}
for(const o of M.filter(o=>o.castShadow)){o.castShadow=false;const x=go([]);o.castShadow=true;if(Math.abs(x-F0)>7)out.push(['cast',x,nm(o),o.position.toArray().map(v=>+v.toFixed(2)),o.geometry.attributes.position.count,o===GRW.X.sh_])}
return JSON.stringify(out)})()`));await K.close();
