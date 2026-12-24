// the Fogwell's lobby: B39 builds floor 1 as before (lift, stair door, clock, ferns, parcels); its bare floor, panels and few chairs stay out and LM.lobG comes in. Furniture is solid only while floor 1 is shown
{const P=byId.fogwell,f=fwBuild,solids=n=>{const Y=YOU.seat,fl=s=>s.tag==='foglobby';if(n!==1&&Y&&fl(Y.s))youStand();for(let i=SEATS.length;i--;)if(fl(SEATS[i])&&!SEATS[i].occ.some(Boolean))SEATS.splice(i,1);const s=n===1?LM.lobS:[];if((P.solX||[]).length!==s.length){P.solX=s;regrid(P)}};
 fwBuild=function(n){if(n!==1){solids(n);return f(n)}const b=fwB,c=catMerge;let F;try{fwB=function(){const o=b(),{box,pl,lit}=o;o.box=(w,h,d,k,x,y,z,r)=>{if(z>-6.3||w>9||w===1.42)box(w,h,d,k,x,y,z,r)};o.lit=(w,h,d,k,x,y,z,r)=>{if(z>0)lit(w,h,d,k,x,y,z,r)};o.flat=o.hero=()=>{};
   o.pl=(k,w,h,x,y,z,r)=>{if(k!=='mail')return pl(k,w,h,x,y,z,r);pl(k,3.4,1.9,4.2,1.2,-3.415,0);pl('chart',1.7,1.1,-5.5,2.5,-6.6,0);for(const q of [1,7.4*.85])pl('win',1.35,2.2,q,2.55,-6.6,0)};return o};
   catMerge=(L,o)=>c(L.filter(q=>/mns|fig|gfc/.test(q.code)),o);F=f(1)}finally{fwB=b;catMerge=c}
  F.add(LM.lobG);solids(1);for(const [x,z,r] of [[-8.6,-2.3,1],[-3.05,-3.25,-1],[-3.05,-1.35,-1]]){const w=toWorld(P,x,z);FGW.seats.push(seatAdd(P,w.x,w.z,r*Math.PI/2+P.ry,'the fire',{tag:'foglobby',y0:FWY[1],h:.58,b:0}))}return F};
 const d=fwDrop;fwDrop=function(){d.apply(this,arguments);solids(0)}}
