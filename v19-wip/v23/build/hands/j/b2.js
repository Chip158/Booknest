K.tag='b2';await opn(13.2,'2026-12-28',{you:{x:55.4,z:62.2,yaw:0}});K.files=[];log(await J(),await ev("JSON.stringify([SNW.ms,SNW.L.map(b=>[b.x,b.z])])"));
await K.put(55.4,62.2,3.14);await W(2500);await K.shot();
await K.go(0,1,1.3,1);await K.shot();for(let i=0;i<7;i++){await K.go([0,.3,.6,.6,.2,-.4,-.4][i],1,1.3,1);await K.shot()}log(await J());await K.up();await W(1800);await K.shot();log(await J(),await ev('JSON.stringify([renderer.info.programs.length,camS.dist,CTL.p])'));log(K.errs.slice(0,3));K.sheet(5,300);
