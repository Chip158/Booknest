// node fm.js DIR OUT date hour STEPS : a flight as a film, with a clock I stop (film.js), real touches on the stick
// STEPS ';': "go|name" tap by code · "s2.5|name|jx,jy" run 2.5 s with the thumb at jx,jy (up is minus) then picture · "f6x0.5|name" six pictures .5 s apart · "home" · "!code" (§ = ;)
const F=require('/tmp/claude-0/s/506499491324/scratchpad/v22/audit/feel/film.js');const E=process.env;
(async()=>{const [dir,out,date,hour,steps]=process.argv.slice(2);const t0=Date.now();const X=await F.start({dir,date,hour:+hour,save:F.save14(),dsf:+(E.DSF||1.5),w:+(E.PW||390),h:+(E.PH||844),wait:2000});const{p,ev}=X;
for(let i=0;i<150;i++){await ev("try{__LMP.arr=3;OTR.F.fd=dkey(Date.now())+'|2';__LMP.words('');1}catch(e){0}");if(await ev('LM.built&&OTR.F.g&&(typeof LKV==="undefined"||LKV.done)?1:0'))break;await p.waitForTimeout(700)}
await ev("try{for(const e of CAM.S.slice())CAM.pop(e.owner);document.body.classList.remove('krcine')}catch(e){}try{KR.metNow&&KR.metNow()}catch(e){}F6.on&&f6Close();F6.pend=0;setCamMode('walk');if(IN.on)try{inStart(null,'you',null,'out',{fade:false,keep:1})}catch(e){};TIER.noAdapt=1;tierSet('"+(E.TIER||'high')+"');1");
if(E.WX)await ev(`__mocha.weather('${E.WX}');WEATHER.over={clear:0,cloudy:.45,drizzle:.65,rain:.8,fog:.7,snow:.7}['${E.WX}'];WEATHER.t=9999;window.zzw=setInterval(()=>{WEATHER.kind='${E.WX}';WEATHER.t=9999},200);1`);
await X.put(+(E.X||-102.4),+(E.Z||63),+(E.YAW||-1.57));if(E.WITH)await ev("G.x=-101;G.z=62;mocha.visible=true;1");
await p.waitForTimeout(2500);if(E.PRE)console.log('pre',JSON.stringify(await ev(E.PRE)));await X.man(true);await X.step(20);
const st=()=>ev("(()=>{const F=OTR.F;return [F.ph,F.mo,'x',F.x.toFixed(0),'y',F.y.toFixed(1),'z',F.z.toFixed(0),'h',F.h.toFixed(2),'v',F.v.toFixed(1),'r',F.r.toFixed(2),GFX.calls+'/'+Math.round(GFX.tris/1000),'lens',__FAR.now+'','cl',(F.cl||1).toFixed(2),'cut',__FAR.cut.toFixed(2)].join(' ')})()");let n=0;
const shot=async nm=>{const f=out+'-'+String(n++).padStart(2,'0')+(nm||'')+'.jpg';await X.draw();await p.waitForTimeout(60);await p.screenshot({path:f,type:'jpeg',quality:90,timeout:120000});console.log(nm||'-',await st(),((Date.now()-t0)/1e3|0)+'s')};
for(const v of steps.split(';')){if(!v)continue;const [a,nm,jj]=v.split('|');
 if(a[0]==='!'){console.log(a.slice(0,50),JSON.stringify(await ev(a.slice(1).replace(/§/g,';'))));if(nm){await X.step(3);await shot(nm)}continue}
 if(jj!==undefined&&jj!==''){const [x,y]=jj.split(',').map(Number);if(!x&&!y)await X.up();else await X.stick(x*52,y*52)}
 if(a==='go'){if(E.WITH)await ev('G.x=-101.5;G.z=62;mocha.visible=true;1');await ev('OTR.F.go();1');console.log('mood',await ev('OTR.F.why+" "+G.mode+" "+(G.act&&G.act.fx)'))}else if(a==='home'){await ev("P21R.el.click();1")}
 else if(a[0]==='f'){const [k,s]=a.slice(1).split('x').map(Number);for(let i=0;i<k;i++){await X.step(Math.round(s*30));await shot(nm)}continue}
 else await X.step(Math.round(+a.slice(1)*30));if(nm)await shot(nm)}
await X.up().catch(()=>{});console.log('errs',X.errs.length,X.errs.slice(0,3).join(' | '),JSON.stringify(await ev("[LM.err||0,V21R.err,OTR.err||0,FL.err||0,renderer.info.programs.length,S.fly]")),((Date.now()-t0)/1e3|0)+'s');await X.close();process.exit(0)})().catch(e=>{console.log('FAIL',(e.stack||e.message).slice(0,500));process.exit(1)});
