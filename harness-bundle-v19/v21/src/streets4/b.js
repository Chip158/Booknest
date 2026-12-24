{// v21 streets B: milk glass by day, the lamp heads' own brightness, the raccoon at night
const ST=V21.st;try{LWV.off.set('#EDE3CC');for(let i=0;i<LWV.N;i++)if(LWV.k[i]>=0&&LWV.k[i]<.5){const k=LWV.k[i];LWV.k[i]=-1;lampK(i,k)}}catch(e){}
V21.tick.push(dt=>{const m=LAMPS.hm2;if(m)m.color.setScalar(.9+.1*nightAmt);
 // the ducks are small: drawn only when the camera is within 48 units of the lake (5 draws less in every other view)
 const pk=byId.park,D=pk&&pk.ducks;if(D&&D.length){const c=camera.position,near=(c.x-pk.x)*(c.x-pk.x)+(c.z-pk.z)*(c.z-pk.z)<2304;if(D[0].visible!==near)for(const d of D)d.visible=near}
 // critic: the raccoon looks out of the Fog Street bin at night, ducks down, looks out again
 {const R=ST.rac;if(R){const c=camera.position,on=nightAmt>.6&&(c.x+19.5)*(c.x+19.5)+(c.z+44.7)*(c.z+44.7)<1600;if(R.visible!==on)R.visible=on;if(on){const k=Math.sin(T*.35);R.position.y=k>.2?0:k>-.1?-.15*(.2-k)/.3:-.15}}}
 // v21 streets2: the slush tracks and the road's edge at the west end of Main Street, only while snow lies on the road, the camera is near and no haze lies between (haze would tint the whole overlay)
 {const Q=ST.tracks;if(Q){const c=camera.position,on=SNOWG.value>.35&&c.x<8&&Math.abs(c.z)<45&&Math.max(Math.abs(c.x+53),Math.abs(c.x+29))<scene.fog.near+4;if(on&&ST.paintTracks)ST.paintTracks();if(Q.visible!==on)Q.visible=on}}
 // streets4: the shore's small things grow up between 75 and 58 units: no pop
 if(pk&&pk.lakeDet){const c=camera.position,o=pk.lakeDet,k=Math.min(1,(75-Math.hypot(c.x-pk.x,c.z-pk.z))/17),v=k>.01;if(o.visible!==v)o.visible=v;if(v&&o.scale.y!==k)o.scale.y=k}});
}
