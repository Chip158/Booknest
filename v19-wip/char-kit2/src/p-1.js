// p-1.js  townsfolk group 1: Wendell, Juniper, Gus, Rosalind, Basil, Bea, Pearl, Tabitha, Honey.
// A person = the colours of the species + a body build + clothes from the skin outwards + a few own things + the way he or she stands. Their own small things are built first, then one look table each.
const q1L=(sp,o)=>Object.assign({},WSP[sp].pal,{sp},o),q1M=(c,t,o)=>w1Mt(c,t||'felt',o);
// L.tint = [[x,y,rx,ry,colour,strength],...] soft colour on the face (eye shadow, a pale muzzle, berry juice), head units, both sides
for(const k of ['raccoon','otter','bear','rabbit','fox','beagle','possum','cat']){const S=WSP[k],P=S.paint;S.paint=function(c,x,y,z){P.call(S,c,x,y,z);const T=c.L.tint;if(T&&z>-.02)for(const t of T){const d=Math.exp(-Math.pow((Math.abs(x)-t[0])/t[2],2)-Math.pow((y-t[1])/t[3],2))*t[5],h=wkHex(t[4]);wkMix(5,h,d);wkMix(8,h,d)}}}
// density: draw something with fewer (or more) points. q1Lo(near,far,f)
const q1Lo=(k,q,f)=>{const n=WQN,z=WQK;WQN=n*k;WQK=z*(q||k);const r=f();WQN=n;WQK=z;return r};
// a garment of the wardrobe drawn with fewer points: ['q1q',{as:'shoes',q:.7,qf:1,...its own options, fo:{options that differ from far}}]
WG.q1q=(c,o)=>{if(!WHI&&o.fo)o=Object.assign({},o,o.fo);q1Lo(o.q||1,o.qf||1,()=>WG[o.as](c,wkDef(c,o.as,o)))};
// the kit's bib apron; from far a skirt of cloth, a bib and two straps
WG.q1apron=(c,o)=>{o=wkDef(c,'apron',o);if(WHI)return q1Lo(o.q||1,1,()=>WG.apron(c,o));const m=q1M(o.c,o.t),S=c.S,of=o.off+.02,yb=o.y0,yw=o.waist,yt=o.top,sp=o.wrap;wBone=c.C(.93);wkGrid(7,2,(u,v)=>{const y=wL(yb,yw,v);S.pt((u*2-1)*sp,y,of+(yw-y)*(o.flare||.1));WV[4]=.88+.12*v},m,{c:[0,(yb+yw)/2,0]});wBone=c.T;wkGrid(3,1,(u,v)=>S.pt((u*2-1)*o.bibW*(1-.26*v),wL(yw-.02,yt,v),of),m,{c:[0,yw,0]});
 const d=q1M(o.strap,'leather'),yN=c.B.neck[0]-.012;for(const s of WS)gStrip(c,[[s*.36,yt-.03],[s*1.0,yN-.03],[s*2.6,yN-.12],[s*3.4,yw]],.04,.01,of,d,{});c.apOff=y=>of};
// ---------- 5 Gus: fifties, loud, generous. Shoulders like a door, and a salmon he is proud of ----------
WAP.q1fish=WAP.fish.filter((_,i)=>i%3!==1||i>10&&i<20);
// ---------- 24 Tabitha: three thousand years, tidy. Linen under the cardigan ----------
// the calm eye of a cat: the kit's eye with a slit for a pupil (face sheet, x 384 to 511, y 896 to 1023)
WFX.push(g=>{g.save();g.beginPath();g.rect(384,896,128,128);g.clip();g.clearRect(384,896,128,128);g.drawImage(g.canvas,896,128,128,128,384,896,128,128);const G=g.createLinearGradient(0,936,0,992);G.addColorStop(0,'rgb(0,74,0)');G.addColorStop(.45,'rgb(0,150,0)');G.addColorStop(1,'rgb(0,240,0)');g.fillStyle=G;g.beginPath();g.ellipse(448,964,14.6,17,0,0,7);g.fill();g.fillStyle='#1a1216';g.beginPath();g.moveTo(448,939);g.bezierCurveTo(455,952,455,976,448,989);g.bezierCurveTo(441,976,441,952,448,939);g.fill();g.restore()});
// ---------- Wendell goes out: brown lace-up shoes, and socks that do not match. He changes while nobody is looking (the new mesh is built one a frame like everybody else's) ----------
{/* his table for outside, FOLKB.wendell.out, is written in p-z-town.js */const f=wkFrame,v=new THREE.Vector3();let t=0,on=0;
 wkFrame=function(dt){f(dt);if((t-=dt)>0)return;t=1.5;try{const g=CASTB.wendell&&CASTB.wendell.obj,u=g&&g.userData,q=u&&u.wk,want=W.inside?0:1;if(!q||want===on||q.bn===2)return;let vis=true;for(let p=g;p;p=p.parent)if(!p.visible)vis=false;if(q.bn&&vis&&g.getWorldPosition(v).distanceTo(camera.position)<38)return;
  const F=FOLKB.wendell,L=wkFit(want?F.out||F:F);/* the table that counts today (a later file may bring a new one, with its own .out) */q.L=L;q.P=L.P;q.c=wkCtx(L);q.B=L.B;L.B.grip=q.c.grip;u.look=L;wkPlan(u);q.bn=q.bf=0;if(!WKQ.includes(u))WKQ.push(u);on=want}catch(e){t=1e9}}}
