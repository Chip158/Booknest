// WITHOUT ANY HELP: nothing marked as played, nothing wished. Other big ones are only looked at (never touched), mine is played by touch
const RUN=async(tag,o,max)=>{K.new(tag);await K.open(Object.assign({dir:DIR,dsf:1.2},o));await K.adv(2);await K.start();await K.ready();
 log('BEGIN',tag,o.date,o.hour,await K.ev("JSON.stringify([S.x24&&S.x24.d,S.x24&&S.x24.t,GRW.step(),GRW.due()])"));
 if(o.out){for(let r=0;r<6&&await K.ev('IN.on?1:0')==='1';r++){const D=JSON.parse(await K.ev("JSON.stringify(INX.door?[INX.door.wx-INX.door.nx*.7,INX.door.wz-INX.door.nz*.7]:0)"));let X=await K.find('Go outside');for(let i=0;i<40&&!Array.isArray(X);i++){const p=JSON.parse(await K.ev("JSON.stringify([YOU.x,YOU.z,camS.yaw])"));let dx=D[0]-p[0],dz=D[1]-p[1];const l=Math.hypot(dx,dz)||1,s=Math.sin(p[2]),c=Math.cos(p[2]);dx/=l;dz/=l;await K.stick((c*dx-s*dz)*.8,-(s*dx+c*dz)*.8,.6);X=await K.find('Go outside')}await K.up();if(Array.isArray(X)){await K.tapAt(X[0],X[1]);for(let i=0;i<14;i++){await K.adv(1);if(await K.ev('IN.on?1:0')==='0')break}}}log('outside',await K.ev("JSON.stringify([IN.on,YOU.x,YOU.z])"))}
 let t0=K.t,ok=0,lp='';while(K.t-t0<max){await K.adv(1.5);const q=JSON.parse(await K.ev("JSON.stringify({p:HAP.pick,w:HAP.why,P:HAP.DR.P&&HAP.DR.P.id,on:HAP.on||'',ft:GRW.FT.on,ph:GRW.FT.ph,ft_t:GRW.FT.t,g:GRW.on})"));
  const l=q.p+'|'+q.P+'|'+q.on;if(l!==lp){log(+(K.t-t0).toFixed(0)+'s','turn of',q.p||'nobody','offer',q.P||'-','running',q.on||'-');lp=l;await K.shot()}
  if(q.g){ok=2;break}if(q.ft&&q.ph==='show'&&q.ft_t>4){ok=1;break}}
 log(ok?'MINE CAME after':'mine did not come in',+(K.t-t0).toFixed(0),'s',await K.ev("JSON.stringify([HAP.why,HAP.DR.log.slice(-8),GRW.err,HAP.err])"));
 if(ok===1){await K.shot('btn');const r=JSON.parse(await K.ev("(()=>{const r=document.getElementById('grwF').getBoundingClientRect();return JSON.stringify([r.left+r.width/2,r.top+r.height/2])})()"));await K.tapAt(r[0],r[1]);await K.adv(.6)}
 if(ok)await TH({every:4});await K.adv(6);await K.shot('after');const sv=await K.ev("(()=>{save();return JSON.stringify(S)})()");
 log('END',tag,await K.ev("JSON.stringify([GRW.step(),GRW.due(),S.x24.g,S.x24.t,S.x24.d,GRW.err,HAP.err,renderer.info.programs.length])"));K.sheet(9,230);await K.close();return sv};
const F=n=>K.fs.readFileSync(K.D+'/'+n+'.json','utf8');
let s=await RUN('c6n',{date:'2026-12-29',hour:18.2,save:F('n26'),ls:K.lsOf('n26'),mind:1,out:1},700);K.fs.writeFileSync(K.D+'/c6_n.json',s);
