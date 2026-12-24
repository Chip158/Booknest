// ---- the rooms that never had a recipe
RS.phones={walls:null,build(p,R,A){rmWalls(p,'bead','#B4B2C6');rmFloor(p,R,'lilac',2.8);rsWainscot(R,p,['back','left','right'],true);rsCrown(R,p,['back','left','right'],INT.ivoryTrim)}};
RS.bikes={walls:null,build(p,R,A){rmWalls(p,'bead','#B9BCA4');rmFloor(p,R,'honey',4.2,'#B9AC98');rsWainscot(R,p,['back','left','right'],true);rsCrown(R,p,['back','left','right'],INT.walnut)}};
RS.station={walls:null,build(p,R,A){for(const [u,y,w,h] of [[-2.7,3.5,1.7,1.28],[-.4,3.7,1.7,1.28],[1.9,3.5,1.7,1.28]])rsFrame(R,p,'left',u,y,w,h,[]);rmWalls(p,'bead','#CFC8B2');rmFloor(p,R,'mosaic',2.6);rsWainscot(R,p,['back','left','right'],true);rsCrown(R,p,['back','left','right'],INT.ivoryTrim)}};
RS.cinema={walls:null,build(p,R,A){rsCrown(R,p,['left','right'],INT.oxblood)}};
