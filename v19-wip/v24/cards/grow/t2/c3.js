const SV0='c_01-01',DD_=[['2027-01-02',12.4],['2027-01-03',18.3],['2027-01-04',19.1]];
// one save, five days, by the calendar and the thumb alone
let sv=K.fs.readFileSync(K.D+'/b28.json','utf8'),ls=K.lsOf('b28');const DAYS=(typeof DD_!=='undefined'?DD_:[['2026-12-29',18.6],['2026-12-30',12.3],['2027-01-01',14.2],['2027-01-02',12.4],['2027-01-03',18.3]]);
if(typeof SV0!=='undefined'){sv=K.fs.readFileSync(K.D+'/'+SV0+'.json','utf8');ls=K.lsOf(SV0)}
for(const [d,h] of DAYS){K.new('c1_'+d.slice(5));await K.open({dir:DIR,date:d,hour:h,save:sv,ls,dsf:1.2});await K.adv(2);await K.start();await K.ready();
 await K.ev("(()=>{const f=HAP.st();f.b.fight=f.b.fight||[HAP.sday()-1,1];HAP.wish('boat');return 1})()");const s0=await K.ev("JSON.stringify([GRW.step(),GRW.due()])");log('day',d,s0);
 let t0=K.t,ok=0;for(let i=0;i<70;i++){await K.adv(1.2);if(i%10===0)await K.shot();const q=JSON.parse(await K.ev("JSON.stringify([GRW.FT.on,GRW.FT.ph,GRW.FT.t,GRW.on])"));if(q[3]){ok=2;break}if(q[0]){if(q[1]==='go'&&q[2]>.6||q[1]==='show')await K.shot();if(q[1]==='show'&&q[2]>4){ok=1;break}}}
 log('came after',+(K.t-t0).toFixed(1),ok,await K.ev("JSON.stringify([HAP.pick,HAP.why,__mocha.door().log.slice(-6),GRW.err])"));
 if(ok===1){const r=JSON.parse(await K.ev("(()=>{const r=document.getElementById('grwF').getBoundingClientRect();return JSON.stringify([r.left+r.width/2,r.top+r.height/2])})()"));await K.shot('btn');await K.tapAt(r[0],r[1]);await K.adv(.6);}
 if(ok)await TH({every:2.2,fly:d==='2027-01-03'?0:0});if(await K.ev("GRW.F.on?1:0")==='1'){for(let i=0;i<5;i++){await K.stick([0,.6,-.4,.8,0][i],[1,.6,.8,.2,1][i],3);await K.shot()}await K.up();await K.tap('Take it home',3);for(let i=0;i<30;i++){await K.adv(1.4);if(i%2===0)await K.shot();if(await K.ev("GRW.on?0:1")==='1')break}}
 await K.adv(6);await K.shot('after');log(await K.ev("JSON.stringify([GRW.step(),GRW.due(),S.x24.g.i,S.x24.d&&S.x24.d.b,GRW.err,HAP.err,__mocha.door().log.slice(-5),renderer.info.programs.length,GRW.bms,GRW.oms])"));
 sv=await K.ev("(()=>{save();return JSON.stringify(S)})()");K.fs.writeFileSync(K.D+'/c_'+d.slice(5)+'.json',sv);log('bytes g',await K.ev("JSON.stringify(S.x24.g).length"));K.sheet(9,230);await K.close()}
