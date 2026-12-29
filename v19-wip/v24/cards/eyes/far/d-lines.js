// ---- small lamps over the quiet streets: from lamp post to lamp post, zigzag, a slim pole where there is no post
const poles=(id,L,o)=>{o=o||{};L.forEach((p,i)=>{if(p[2])spot(id+'p'+i,p[0],p[1],0,()=>{const f=navFloor(p[0],p[1]);cyl('#2E4A40',0,f+2.6,0,.055,5.2,{n:6,e:0});lathe('#2E4A40',0,f,0,[[.17,0],[.15,.10],[.09,.16],[.075,.5]],8);sph('#D9A84A',0,f+5.28,0,.11,{n:7,m:4});if(SN)cap(0,f+5.34,0,.15,.15,.07);hard(0,0,.18)},60);const q=L[i+1];if(!q||q[3])return;spot(id+i,(p[0]+q[0])/2,(p[1]+q[1])/2,0,()=>{K.at(null);const a=[p[0],4.85,p[1]],b=[q[0],4.85,q[1]],D=Math.hypot(a[0]-b[0],a[2]-b[2]),n=Math.round(D/.72),P=[];for(let j=0;j<=n;j++){const t=j/n;P.push([a[0]+(b[0]-a[0])*t,4.85-Math.sin(t*PI)*(o.sag||.85),a[2]+(b[2]-a[2])*t])}bulbs(P,{c:o.c||['#D3AC88','#CDA17C','#D8B592'],k:1.65,big:1});for(const t of [.3,.7])pool(a[0]+(b[0]-a[0])*t,a[2]+(b[2]-a[2])*t,8.5,.30)},62)})};
poles('mapleW',[[-44,63.4],[-33,52.3,1],[-22,63.4],[-11.8,52.3,1],[0,63.4],[11,52.4,1],[22,63.4]]);
poles('mapleE',[[60.2,52.2,1],[74,63.8,1],[88,52.2,1],[101,63.8,1]]);
poles('cedar',[[60.4,-30],[71.8,-19,1],[60.4,-8]]);poles('cedar2',[[60.4,14],[71.8,25,1],[60.4,36],[71.8,47,1]]);
poles('needle',[[.8,17,1],[-10.7,28,1],[.8,39,1],[-10.6,50]]);poles('needle2',[[-10.6,-38],[.8,-28,1],[-10.3,-21.4,1]]);
poles('fogE',[[49,-53.8,1],[60,-42.4]]);
