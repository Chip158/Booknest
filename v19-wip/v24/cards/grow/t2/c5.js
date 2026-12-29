// WITHOUT ANY HELP: nothing marked as played, nothing wished. Other big ones are only looked at (never touched), mine is played by touch
const RUN=async(tag,o,max)=>{K.new(tag);await K.open(Object.assign({dir:DIR,dsf:1.2},o));await K.adv(2);await K.start();await K.ready();
 log('BEGIN',tag,o.date,o.hour,await K.ev("JSON.stringify([S.x24&&S.x24.d,S.x24&&S.x24.t,GRW.step(),GRW.due()])"));
 let t0=K.t,ok=0,lp='';while(K.t-t0<max){await K.adv(1.5);const q=JSON.parse(await K.ev("JSON.stringify({p:HAP.pick,w:HAP.why,P:HAP.DR.P&&HAP.DR.P.id,on:HAP.on||'',ft:GRW.FT.on,ph:GRW.FT.ph,ft_t:GRW.FT.t,g:GRW.on})"));
  const l=q.p+'|'+q.P+'|'+q.on;if(l!==lp){log(+(K.t-t0).toFixed(0)+'s','turn of',q.p||'nobody','offer',q.P||'-','running',q.on||'-');lp=l;await K.shot()}
  if(q.g){ok=2;break}if(q.ft&&q.ph==='show'&&q.ft_t>4){ok=1;break}}
 log(ok?'MINE CAME after':'mine did not come in',+(K.t-t0).toFixed(0),'s',await K.ev("JSON.stringify([HAP.why,HAP.DR.log.slice(-8),GRW.err,HAP.err])"));
 if(ok===1){await K.shot('btn');const r=JSON.parse(await K.ev("(()=>{const r=document.getElementById('grwF').getBoundingClientRect();return JSON.stringify([r.left+r.width/2,r.top+r.height/2])})()"));await K.tapAt(r[0],r[1]);await K.adv(.6)}
 if(ok)await TH({every:4});if(await K.ev('GRW.F.on?1:0')==='1'){for(let i=0;i<5;i++){await K.stick([0,.6,-.4,.8,0][i],[1,.6,.8,.2,1][i],3);await K.shot()}await K.up();await K.tap('Take it home',3);for(let i=0;i<30;i++){await K.adv(1.4);if(i%3===0)await K.shot();if(await K.ev('GRW.on?0:1')==='1')break}}await K.adv(6);await K.shot('after');const sv=await K.ev("(()=>{save();return JSON.stringify(S)})()");
 log('END',tag,await K.ev("JSON.stringify([GRW.step(),GRW.due(),S.x24.g,S.x24.t,S.x24.d,GRW.err,HAP.err,renderer.info.programs.length])"));K.sheet(9,230);await K.close();return sv};
const F=n=>K.fs.readFileSync(K.D+'/'+n+'.json','utf8');
let s=F('c5_01-01');
for(const [d,h] of [['2027-01-02',12.4],['2027-01-03',18.3],['2027-01-04',18.3],['2027-01-05',18.3],['2027-01-06',18.3]]){s=await RUN('c5_'+d.slice(5),{date:d,hour:h,save:s,ls:K.lsOf('b28')},640);K.fs.writeFileSync(K.D+'/c5_'+d.slice(5)+'.json',s);if(JSON.parse(s).x24.g.i>=5)break}
