{// v21 streets B: milk glass by day, the lamp heads' own brightness, the raccoon at night
const ST=V21.st;try{LWV.off.set('#EDE3CC');for(let i=0;i<LWV.N;i++)if(LWV.k[i]>=0&&LWV.k[i]<.5){const k=LWV.k[i];LWV.k[i]=-1;lampK(i,k)}}catch(e){}
V21.tick.push(dt=>{const m=LAMPS.hm2;if(m)m.color.setScalar(.9+.1*nightAmt);
 // the ducks are small: drawn only when the camera is within 48 units of the lake (5 draws less in every other view)
 const pk=byId.park,D=pk&&pk.ducks;if(D&&D.length){const c=camera.position,near=(c.x-pk.x)*(c.x-pk.x)+(c.z-pk.z)*(c.z-pk.z)<2304;if(D[0].visible!==near)for(const d of D)d.visible=near}
 if(pk&&pk.lakeDet){const c=camera.position,v=(c.x-pk.x)*(c.x-pk.x)+(c.z-pk.z)*(c.z-pk.z)<5625;if(pk.lakeDet.visible!==v)pk.lakeDet.visible=v}});
}
