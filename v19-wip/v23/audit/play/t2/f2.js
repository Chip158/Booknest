const st=()=>ev(`[FSH.ph,FSH.err,FSH.fd&&+FSH.fd.toFixed(1),FSH.ten&&+FSH.ten.toFixed(2),FSH.sta&&+FSH.sta.toFixed(2),FSH.run,FSH.side,FSH.cur&&[FSH.cur.sp,FSH.cur.st,FSH.cur.size],FSH.F.map(q=>q.sp+q.size+q.st).join(' ')]`);
await go(-62,-12,1.57);await bring(2.2);await sim(1.2);log(await tags());log(await ev(`JSON.stringify(fishCast({}))`));await sim(1.6);await fgrab();log(await st());
// aim: pull back and let go
await T('touchStart',[{x:200,y:560,id:2}]);for(let i=1;i<=6;i++){await T('touchMove',[{x:200-i*2,y:560+i*22,id:2}]);await sim(.07)}await sim(.2);await fgrab();await T('touchEnd',[]);await sim(.3);await fgrab();await sim(.9);await fgrab();log(await st());
let n=0;for(let i=0;i<60;i++){await sim(.4);const s=JSON.parse(await st());if(s[0]!=='wait'){log('bite after',(i*.4).toFixed(1),JSON.stringify(s));break}if(i%6===3&&n<3){n++;await fgrab()}}
await fgrab();await T('touchStart',[{x:200,y:600,id:2}]);let hold=1;
for(let i=0;i<110;i++){await sim(.15);const s=JSON.parse(await ev('[FSH.ph,FSH.run,FSH.side,FSH.ten,FSH.fd,FSH.cur&&FSH.cur.sp,FSH.jmp||0]'));if(i%9===4||s[6]>.4&&s[6]<.75)await fgrab();if(s[0]!=='fight'){log('landed after',(i*.15).toFixed(1),JSON.stringify(s));break}
 if(s[1]&&hold){await T('touchEnd',[]);hold=0}else if(!s[1]&&!hold){await T('touchStart',[{x:200,y:600,id:2}]);hold=1}if(hold)await T('touchMove',[{x:200-s[2]*70,y:600,id:2}])}
if(hold)await T('touchEnd',[]);await sim(.5);await fgrab();await sim(1.6);await fgrab();await sim(1);await fgrab();log(await st());log(await tags());await tag('Back he');await sim(.5);await fgrab();await sim(1.6);await fgrab();fend('f2',8);await says();log(await st());
