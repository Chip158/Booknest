from pl import P
p=P();r=p.r
r("for(const w of [.5,-.5,.75,-.75,.25,-.25,1,-1]){","for(const w of [.85,-.85,.65,-.65,1.05,-1.05,.45,-.45]){")
r("""// nobody else puts his nose into the picture""","""/* with a neighbour: straight from the side, so that both faces are free and Mocha has room between them */const sideNb=()=>{const c=CAM.cur;if(M.tk!==4||!c||c.owner!=='talk'||c.yaw==null||IN.on)return;const p=par(),mx=(YOU.x+p.x)/2,mz=(YOU.z+p.z)/2,a=Math.atan2(p.x-YOU.x,p.z-YOU.z),D=Math.max(4.4,c.dist||5),gy=navFloor(mx,mz);let b=null,bs=99;for(const s of [1.571,-1.571])for(const o of [0,.22,-.22,.42,-.42]){const y=a+s+o;let v=Math.abs(o)*1.2+Math.abs(an(y-c.yaw))*.12;for(let f=.35;f<1.05;f+=.13)for(const u of [-.5,0,.5]){const X=mx+Math.sin(y)*D*f+Math.cos(y)*u*(1-f*.8),Z=mz+Math.cos(y)*D*f-Math.sin(y)*u*(1-f*.8);if(COL.hit(X,Z,.3)>.3)v+=.4}/* and he stands behind them: there must be a place */if(COL.hit(mx-Math.sin(y)*2.5,mz-Math.cos(y)*2.5,.4)>.1)v+=.5;const L=window.LNS;if(L&&L.map&&L.map.ok)v+=1.6*L.cost([mx+Math.sin(y)*D,gy+1.9,mz+Math.cos(y)*D],[[YOU.x,gy+1.3,YOU.z],[p.x,gy+1.4,p.z]],{who:0});if(v<bs){bs=v;b=y}}if(b!=null){c.yaw=b;c.lock=true;if(c.pitch>.2)c.pitch=.16}};
// nobody else puts his nose into the picture""")
r("""note('neighbour',id);setTimeout(fitCam,30);""","""note('neighbour',id);setTimeout(()=>{sideNb();fitCam()},30);""")
p.w()
