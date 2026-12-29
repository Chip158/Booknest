const D0=typeof DD==='string'?DD:'/tmp/claude-0/s/506499491324/scratchpad/v23/j12/test';
for(const [TAG,DATE,HOUR,MIN,O] of L){K.tag=TAG;K.n=0;K.files=[];K.sn=0;K.did=O.did||{};K.si=(O.si||0);K.wt=0;K.tkn=0;K.fi=0;K.fy=0;K.kc=0;K.cnt=[];K.dn=0;K.keep=0;
log('=====',TAG,DATE,HOUR,O.save===null?'NEW':'s14');
await K.open(Object.assign({dir:D0,date:DATE,hour:HOUR,ls:K.lsOf(O.from),save:O.from?K.fs.readFileSync(K.D+'/'+O.from+'.json','utf8'):K.s14(),dsf:1.5},O));
await K.adv(1.5);await K.shot('win');await K.drag(90,300,300,420,.6);await K.adv(1);await K.shot('win2');await K.start();
if(O.save===null){await K.adv(1);await K.shot('new');}
for(let i=0;i<14;i++){await K.adv(2.5);await K.shot();if(+(await K.ev('__LMP.arr'))>1&&(await K.ev('BOOT.el?1:0'))==='0'&&i>5)break}
await K.look();K.sheet(10,200);
for(let m=0;m<MIN;m+=2){await K.live(2,Object.assign({every:7},O));await K.look();await K.asks();K.sheet(10,200)}
log(await K.ev('JSON.stringify({fl:FL.err||0,flw:FLW.err,yr:YR.err,story:FLW.story(),wish:__mocha.flow().wish})'));
if(O.to)await K.dump(O.to);await K.close()}
