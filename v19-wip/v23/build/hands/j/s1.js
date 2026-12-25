K.tag='s1';await opn(14.2,'2027-01-09',{you:{x:55.4,z:62.2,yaw:0}});K.files=[];await K.put(55.4,62.0,3.14);await W(2500);log(await J(),await ev('WEATHER.kind'));await K.shot();

for(const [x,z] of [[55.6,66],[56,72],[57,78],[62,80]]){log(await K.walk(x,z,1.0,14));await K.shot()}log(await J());await K.up();await W(900);await K.shot('let');
// two steps away, stand still
log(await K.walk(65,76,.8,8));await W(1700);await K.shot('tag');await K.ui();log(await J());
log(K.errs.slice(0,3));K.sheet(4,300);
