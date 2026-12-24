// ---- the gum stays on the wall when the market behind him steps aside; new pictures are compiled before the first look
{const P=byId.market.flPl,s=P&&P.skip;if(P)P.skip=o=>o.userData.gum||s&&s(o)}
PREWARM.add('gum',()=>{const g=new THREE.Group(),b=new THREE.BoxGeometry(.1,.1,.1),c=b.clone();b.setAttribute('color',new THREE.BufferAttribute(new Float32Array(b.attributes.position.count*3).fill(1),3));for(const m of [GUM.m,GUM.posM])g.add(new THREE.Mesh(b,m));for(const m of [GUM.cobM,GUM.cobD])g.add(new THREE.Mesh(c,m));return g});
// after dark the gum keeps a little more of its own colour (the lamps' warm circles are painted into it)
V21.night.push(k=>{GUM.m.userData.selfU.value=.25+.11*k});
// the open cobbles get wet (and carry the ground-snow flag in winter) exactly like all paving, at the same late moment, so they share its programs
GUM.cobM.userData.wetR=.35;if(SEASON_KEY==='winter')GUM.cobM.userData.gsnow=0;GUM.cobM.needsUpdate=true;
// the hide rule reaches out to the promenade as long as both edges of the picture still fall between the two walls of the mouth (the camera flies ten units behind him)
V21.tick.push(()=>{const c=camera.position,I=GUM.hide.in;let ok=0;if(c.x<-51.5&&c.x>-64&&c.z>-27&&c.z<-22&&!IN.on){const h=Math.atan(Math.tan(camera.fov*Math.PI/360)*camera.aspect),a=Math.atan2(camS.tz-c.z,camS.tx-c.x),d=-51-c.x,e=c.z+d*Math.tan(a-h),f=c.z+d*Math.tan(a+h);ok=Math.abs(a)<.6&&e>-26.9&&f<-22.1}I[0]=ok?-64:-54});
