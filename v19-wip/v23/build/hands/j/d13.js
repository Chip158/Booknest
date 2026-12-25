await boot({w:844,h:390,date:'2027-01-09',hour:15});await go(61.6,88,1.0);await sim(.6);await ev('SNW.L.slice().forEach(b=>{b.m.visible=false});SNW.L.length=0;SNW.mk(63.4,87.2,.4);1');await bring(2.6);await sim(.4);await thumb.down(110,300);await thumb.to(40,0);await sim(1.2);await fgrab();await thumb.up();await sim(1.6);log(await J1());await fgrab();
await go(61.6,88,1.0);await manAt(60,87.2);await bring(2.4);await sim(.5);log(await ev('SNW.open(mm)'));await sim(2.6);await fgrab();await face(0);await fgrab();
// somebody interrupts
await ev('window.KR0=KR.on;KR.on={k:"test",t:0,talk:1};1');await sim(.2);log('kr',await ev('[!!SNW.ed,mm.n,mm.d,document.body.className,CAM.S.map(e=>e.owner),S.you.snw&&S.you.snw.length]'));await ev('KR.on=null;1');await sim(1);await fgrab();
await go(-60.6,-12,1.57);await bring(2);await sim(.8);await ev('FSH.start({r:FSH.RODS[0],force:1})');await sim(2.4);await fgrab();await cast(0);await want('prch');await fight(0);await sim(2);await fgrab();await fend('d13-land',3);log(await st());await ev('FSH.end();1');
// saver
await ev("SET.saver=true;applyPower();1");await sim(2);await go(61.6,88,1.0);await ev('mm.d=0;mm.fr=1;SNW.open(mm)');await sim(2.4);await fgrab();await ev('SNW.close(1);1');
// the old camera
await ev("SET.saver=false;applyPower();SET.eye=false;1");await sim(1);await go(62,91,0);await ev('SNW.mk(62,88.6,.3);1');await sim(.5);await thumb.down(110,300);await thumb.to(0,-40);await sim(1.5);await fgrab();log(await J1());await thumb.up();await sim(1.5);log(await ev('[CAM.S.map(e=>e.owner),EYE.fl]'));await fend('d13b',2);
