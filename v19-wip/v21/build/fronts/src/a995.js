// ---- no lamp post between a name and the street
for(const id in V21.front){const p=byId[id],q=toWorld(p,0,p.d/2+3.6),t=Math.abs(Math.sin(p.ry))>.5,a=t?3.4:4.1,b=t?4.1:3.4;V21.lampNo.push([q.x-a,q.x+a,q.z-b,q.z+b])}
FRO.film=()=>{try{const L=FILMS;const i=Math.floor(seeded(hstr(dkey(Date.now())+'cinema'))()*L.length);for(let k=0;k<L.length;k++){const t=L[(i+k)%L.length].title;if(!/willie|mickey/i.test(t))return t}return null}catch(e){return null}};
// what the windows throw on the pavement (two pools a shop)
FRO.pool={petstore:['#6FE0D8','#5FD0E8'],phones:['#BFD6FF','#BFD6FF'],arcade:['#FF6FB0','#4FD6E8'],nursery:['#C8E88A','#B8E88A'],cinema:['#FF9A6A','#FF9A6A'],library:['#F0D88A','#E0E08A'],studio:['#F4E8C8','#F4E8C8'],records:['#FF9A78','#FF8A70']};
