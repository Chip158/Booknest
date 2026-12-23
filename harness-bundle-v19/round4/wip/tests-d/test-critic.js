// node test-critic.js [dir=/tmp/r4/d] : the critic's checks for the fixes made after the build (one browser), PASS/FAIL per line
const {mksim,open}=require('./simlib');const fs=require('fs');
const dir=process.argv[2]||'/tmp/r4/d';const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{const sim=mksim(dir,'/tmp/r4/d/runs/test-page');const o=await open({dir:sim,t0:new Date('2026-12-05T10:30:00-08:00').getTime(),save:fs.readFileSync('/tmp/r4/saves/save60.json','utf8')});const p=o.p;await p.waitForTimeout(6000);
  const r=await p.evaluate(()=>__ev(`(()=>{const R={};const now=Date.now(),D=864e5;WS.dc.k='';
    // 1. a left-out line: whatever touches S.diary[0] right after (cookie tail, gift shift) touches a stand-in, never an older page
    addEntry('Learned','Looked up stars. Did you know: some light is very old. I wrote it down.','',now-5e3);const keep=S.diary[0];
    const L='Played checkers by the fire with my oldest friend on the street.';addEntry('Wendell',L,'',now-4e3);S.diary[0].text+=' The first tray set off the smoke alarm.';
    addEntry('Wendell',L,'',now-3e3);S.diary[0].text+=' The first tray set off the smoke alarm.';wsPurge();
    R.stubTail=S.diary.filter(e=>/smoke alarm/.test(e.text)).length;R.keepOk=keep.text==='Looked up stars. Did you know: some light is very old. I wrote it down.'&&S.diary.includes(keep);R.noStub=!S.diary.some(e=>e._ws);
    // 2. the radio: one call a day in the diary
    const n0=S.diary.length;addEntry('Music','Called in to Drizzle FM and asked for Song A. They played it right away.','',now-2e3);addEntry('Music','Called in to Drizzle FM and asked for Song B. They played it right away.','',now-1e3);wsPurge();
    R.radio=S.diary.filter(e=>e.tag==='Music'&&/Drizzle FM/.test(e.text)&&wsDay(e.t)===wsDay(now)).length;
    // 3. no orphans: a line that is never left out keeps its first sentence; an ordinary one leaning on a cut first sentence is not written
    addEntry('Mail','Checked my mailbox and found a package from Mom and Dad! Inside: a scarf and 20 coins.','',now-36e5);addEntry('Mail','Checked my mailbox and found a package from Mom and Dad! Inside: a mug and 15 coins.','',now);R.mail=S.diary[0].text;
    addEntry('Outside','I stood on the pier for a long time watching the ropes. It was colder than it looked.','',now-36e5);const b=S.diary.length;addEntry('Outside','I stood on the pier for a long time watching the ropes. It made me think of nothing at all, happily.','',now);wsPurge();R.orphan=S.diary.length===b||!/^It made/.test(S.diary[0].text);
    // 4. the voice tails: none twice within 4 days, none on a thought
    S.heart.m='cheerful';const vt=[];for(let i=0;i<40;i++){const x=voice('Base line.','cheerful');if(x!=='Base line.')vt.push(x)}R.voice=vt.length;WS.nv=1;R.voiceThought=[0,1,2,3,4,5,6,7].every(()=>voice('A thought.','proud')==='A thought.');WS.nv=0;
    // 5. Wendell's scripted lines differ from evening to evening
    S.ws.wl=[];const ph=[];for(let i=0;i<4;i++)ph.push(wsWScene('hello? oh, mocha!',now+i*D));R.phone=new Set(ph).size;let ft=0;for(let i=0;i<60;i++)if(wsWScene('*wipes his feet*',now))ft++;R.feet=ft/60;
    // 6. stories rest on Christmas Eve and Day, and an ending without him is not written while he sleeps
    S.arc={id:'seat',i:0,t:new Date('2026-12-25T10:30:00-08:00').getTime()-6e4,d:0,v:0};R.xmas=wsArcCands(new Date('2026-12-25T11:00:00-08:00').getTime()).length;
    S.arc={id:'seat',i:1,t:now-3*D,d:0,v:now-3*D};const night=new Date('2026-12-06T03:00:00-08:00').getTime();wsArcTick(night);R.sleepLapse=!!S.arc;wsArcTick(new Date('2026-12-06T11:00:00-08:00').getTime());R.dayLapse=!S.arc;
    // 7. chat replies fit their news
    S.ws.cu=[];S.town.news.push([now-36e5,'econ','Town Hall gives Spoke & Sprocket a small grant (60 coins) to get through a slow stretch','',Math.pow(2,nBit('gus'))]);let g=null;for(let i=0;i<40&&!(g&&g.news);i++){S.ws.cu=[];g=wsChatLines('gus','bea',PALS.find(e=>e[0]==='gus'&&e[1]==='bea'),now)}R.grant=g&&g.lines;
    S.diary.unshift({t:now-36e5,tag:'Trip',text:'The ferry horn made me jump right out of my sheet. Almost.',place:''});WS.dc.k='';R.tail=wsThin('Bought a ferry ticket and floated aboard! The ferry horn made me jump right out of my sheet. Almost.',now,{head:1});S.diary.shift();WS.dc.k='';
    R.objStr=ACTS.filter(a=>(a.lines||[]).some(x=>String(x).includes('[object'))).length;
    return R})()`));
  console.log(JSON.stringify(r));
  ok(r.stubTail===1&&r.keepOk&&r.noStub,'a left-out line: a tail written onto S.diary[0] right after lands on a stand-in (1 tail = only the line really written), which is gone at once; the older page is untouched');
  ok(r.radio===1,'one Drizzle FM call a day in the diary ('+r.radio+')');
  ok(/^Checked my mailbox/.test(r.mail),'Mail keeps its first sentence ("'+r.mail+'")');ok(r.orphan,'no orphan sentence ("It made…") when its first sentence is cut');
  ok(r.voice<=2,'voice tails: '+r.voice+' in 40 calls on one day (cheerful has 2, none again within 4 days)');ok(r.voiceThought,'no voice tail on thoughts or story endings');
  ok(r.phone===4,'Wendell answers the phone in '+r.phone+' different ways on 4 evenings');ok(r.feet<.6,'"*wipes his feet*" said on '+Math.round(100*r.feet)+'% of evenings');
  ok(r.xmas===0,'no story beat on Christmas Day');ok(r.sleepLapse&&r.dayLapse,'an ending without him waits until he is awake');
  ok(r.grant&&!r.grant.some(x=>/counter needed someone steady/.test(x)),'a grant gets a fitting reply ('+(r.grant||[]).join(' / ')+')');
  ok(r.tail==='Bought a ferry ticket and floated aboard!','a short tail ("Almost.") goes with the sentence it belongs to ('+r.tail+')');
  ok(r.objStr===0,'every act line reads as text when old code copies it with String() (no "[object Object]")');
  console.log('errs',JSON.stringify(o.errs.slice(0,4)));ok(!o.errs.length,'no page errors');await o.close();process.exit(process.exitCode||0)})().catch(e=>{console.error(e);process.exit(1)});
