const D0='/tmp/claude-0/s/506499491324/scratchpad/v23/j5/test';K.tag='pl';await K.open({dir:D0,date:'2026-12-26',hour:13,save:K.s14(),dsf:1});await K.adv(2);await K.drag(90,300,300,420,.6);await K.start();await K.adv(20);
log(await K.ev("JSON.stringify(PLACES.map(p=>[p.id,p.x,p.z,p.door?(p.door.x!=null?[+p.door.x.toFixed(1),+p.door.z.toFixed(1)]:p.door):0,p.open]))"));await K.close();
