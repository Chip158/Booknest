// walk.js (in page): push YOU from a start in a direction for N steps with youStep, report where he ends (walls, rails, water stop him)
(()=>{const R=[];const go=(n,x,z,dx,dz,s)=>{YOU.x=x;YOU.z=z;window.__mocha.you(x,z);for(let i=0;i<s;i++)youStep(dx,dz,1,1/30,0);R.push(n+' '+[x,z].join(',')+' -> '+YOU.x.toFixed(2)+','+YOU.z.toFixed(2)+' y'+(YOU.y!=null?(+YOU.y).toFixed(2):''))};
go('prom-rail-west',-58.5,-40,-1,0,90);go('prom-rail-west2',-58.5,30,-1,0,90);go('dock-end-west',-70,46,-1,0,240);go('dock-side-north',-75,46,0,-1,120);go('dock-side-south',-75,46,0,1,120);
go('wheel-deck-west',-75,14,-1,0,200);go('wheel-deck-north',-85,14,0,-1,120);go('houseboat-pier',-62,-40.6,-1,0,200);go('needle-between-feet',14,-64,-1,0,200);go('needle-core',6,-64,1,0,60);
go('hill-stair-up',-12,-109.5,-1,0,300);go('terrace-west-wall',-40,-112,-1,0,200);go('lh-point-west',-62,-100,-1,0,250);go('troll-hand',112.5,-46,1,0,150);go('arcade-west',-70,-25,-1,0,250);
return R.join('\n')})()
